package dev.wazzup.unipeg.backup

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.provider.DocumentsContract
import expo.modules.kotlin.activityresult.AppContextActivityResultContract
import expo.modules.kotlin.activityresult.AppContextActivityResultLauncher
import expo.modules.kotlin.exception.CodedException
import expo.modules.kotlin.functions.Coroutine
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import java.io.ByteArrayOutputStream
import java.io.Serializable
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

class UniPegBackupModule : Module() {
  private lateinit var filePicker: AppContextActivityResultLauncher<BackupPickerOptions, Uri?>

  override fun definition() = ModuleDefinition {
    Name("UniPegBackup")

    RegisterActivityContracts {
      filePicker = registerForActivityResult(BackupFileContract())
    }

    Function("isAvailable") { Build.VERSION.SDK_INT >= Build.VERSION_CODES.O }

    AsyncFunction("seal") { password: String, payload: String ->
      check(Build.VERSION.SDK_INT >= Build.VERSION_CODES.O)
      BackupCipher.seal(password, payload)
    }

    AsyncFunction("open") { password: String, encoded: String ->
      check(Build.VERSION.SDK_INT >= Build.VERSION_CODES.O)
      BackupCipher.open(password, encoded)
    }

    AsyncFunction("saveFile") Coroutine { name: String, content: String ->
      val resolver = checkNotNull(appContext.reactContext).contentResolver
      val destination = filePicker.launch(BackupPickerOptions(name))
      if (destination == null) {
        false
      } else {
        withContext(Dispatchers.IO) {
          try {
            checkNotNull(resolver.openOutputStream(destination, "wt")).use {
              it.write(content.toByteArray(Charsets.US_ASCII))
            }
          } catch (error: Exception) {
            runCatching { DocumentsContract.deleteDocument(resolver, destination) }
            throw error
          }
        }
        true
      }
    }

    AsyncFunction("pickFile") Coroutine { maxBytes: Int ->
      require(maxBytes in 1..6_000_000)
      val resolver = checkNotNull(appContext.reactContext).contentResolver
      val source = filePicker.launch(BackupPickerOptions(null))
      if (source == null) {
        null
      } else {
        withContext(Dispatchers.IO) {
          checkNotNull(resolver.openInputStream(source)).use { input ->
            val content = ByteArrayOutputStream()
            val buffer = ByteArray(8192)
            while (true) {
              val count = input.read(buffer, 0, minOf(buffer.size, maxBytes - content.size() + 1))
              if (count < 0) break
              if (content.size() + count > maxBytes) throw CodedException("ERR_BACKUP_SIZE", "Backup file is too large", null)
              content.write(buffer, 0, count)
            }
            content.toString("UTF-8")
          }
        }
      }
    }
  }
}

private data class BackupPickerOptions(val name: String?) : Serializable

private class BackupFileContract : AppContextActivityResultContract<BackupPickerOptions, Uri?> {
  override fun createIntent(context: Context, input: BackupPickerOptions): Intent =
    Intent(if (input.name == null) Intent.ACTION_OPEN_DOCUMENT else Intent.ACTION_CREATE_DOCUMENT).apply {
      addCategory(Intent.CATEGORY_OPENABLE)
      type = "text/plain"
      input.name?.let { putExtra(Intent.EXTRA_TITLE, it) }
    }

  override fun parseResult(input: BackupPickerOptions, resultCode: Int, intent: Intent?): Uri? =
    if (resultCode == Activity.RESULT_OK) intent?.data else null
}
