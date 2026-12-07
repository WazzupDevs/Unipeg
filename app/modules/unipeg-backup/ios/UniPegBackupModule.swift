import CommonCrypto
import CryptoKit
import ExpoModulesCore
import Foundation
import Security
import UIKit
import UniformTypeIdentifiers

public class UniPegBackupModule: Module {
  private var filePicker: BackupFilePicker?

  public func definition() -> ModuleDefinition {
    Name("UniPegBackup")

    Function("isAvailable") { true }

    AsyncFunction("seal") { (password: String, payload: String) in
      try BackupCipher.seal(password: password, payload: payload)
    }

    AsyncFunction("open") { (password: String, encoded: String) in
      try BackupCipher.open(password: password, encoded: encoded)
    }

    AsyncFunction("saveFile") { (name: String, encoded: String, promise: Promise) in
      guard name.hasPrefix("UniPeg-backup-"), name.hasSuffix(".txt"), !name.contains("/") else {
        promise.reject("ERR_BACKUP_EXPORT", "Invalid backup filename")
        return
      }
      let folder = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString)
      let file = folder.appendingPathComponent(name)
      do {
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: false)
        try Data(encoded.utf8).write(to: file, options: [.atomic, .completeFileProtection])
      } catch {
        try? FileManager.default.removeItem(at: folder)
        promise.reject("ERR_BACKUP_EXPORT", "Could not prepare the encrypted backup")
        return
      }

      DispatchQueue.main.async { [weak self] in
        let picker = UIDocumentPickerViewController(forExporting: [file], asCopy: true)
        guard self?.present(picker, finish: { destination in
          try? FileManager.default.removeItem(at: folder)
          promise.resolve(destination != nil)
        }) == true else {
          try? FileManager.default.removeItem(at: folder)
          promise.reject("ERR_BACKUP_EXPORT", "Could not open the file picker")
          return
        }
      }
    }

    AsyncFunction("pickFile") { (maxBytes: Int, promise: Promise) in
      guard (1...6_000_000).contains(maxBytes) else {
        promise.reject("ERR_BACKUP_IMPORT", "Invalid file size limit")
        return
      }
      let picker = UIDocumentPickerViewController(forOpeningContentTypes: [.plainText], asCopy: false)
      guard self.present(picker, finish: { source in
        guard let source else {
          promise.resolve(nil)
          return
        }
        DispatchQueue.global(qos: .userInitiated).async {
          do {
            promise.resolve(try readBackupFile(source, maxBytes: maxBytes))
          } catch BackupFileError.size {
            promise.reject("ERR_BACKUP_SIZE", "Backup file is too large")
          } catch {
            promise.reject("ERR_BACKUP_IMPORT", "Could not read the backup file")
          }
        }
      }) else {
        promise.reject("ERR_BACKUP_IMPORT", "Could not open the file picker")
        return
      }
    }.runOnQueue(.main)
  }

  private func present(_ picker: UIDocumentPickerViewController, finish: @escaping (URL?) -> Void) -> Bool {
    guard filePicker == nil, let presenter = appContext?.utilities?.currentViewController() else { return false }
    let delegate = BackupFilePicker { [weak self] url in
      self?.filePicker = nil
      finish(url)
    }
    filePicker = delegate
    picker.delegate = delegate
    picker.presentationController?.delegate = delegate
    presenter.present(picker, animated: true)
    return true
  }
}

private final class BackupFilePicker: NSObject, UIDocumentPickerDelegate, UIAdaptivePresentationControllerDelegate {
  private var finish: ((URL?) -> Void)?

  init(finish: @escaping (URL?) -> Void) {
    self.finish = finish
  }

  func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
    complete(urls.first)
  }

  func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) {
    complete(nil)
  }

  func presentationControllerDidDismiss(_ presentationController: UIPresentationController) {
    complete(nil)
  }

  private func complete(_ url: URL?) {
    let callback = finish
    finish = nil
    callback?(url)
  }
}

private enum BackupFileError: Error { case size, unreadable }

private func readBackupFile(_ source: URL, maxBytes: Int) throws -> String {
  let accessing = source.startAccessingSecurityScopedResource()
  defer { if accessing { source.stopAccessingSecurityScopedResource() } }

  var result: Result<String, Error>?
  var coordinationError: NSError?
  NSFileCoordinator().coordinate(readingItemAt: source, options: [], error: &coordinationError) { file in
    result = Result {
      let handle = try FileHandle(forReadingFrom: file)
      defer { try? handle.close() }
      var bytes = Data()
      while let chunk = try handle.read(upToCount: min(8192, maxBytes - bytes.count + 1)), !chunk.isEmpty {
        guard bytes.count + chunk.count <= maxBytes else { throw BackupFileError.size }
        bytes.append(chunk)
      }
      guard let text = String(data: bytes, encoding: .utf8) else { throw BackupFileError.unreadable }
      return text
    }
  }
  if let coordinationError { throw coordinationError }
  guard let result else { throw BackupFileError.unreadable }
  return try result.get()
}

private enum BackupCipher {
  static let aad = Data("unipeg-backup-v1\n".utf8)
  static let saltSize = 16
  static let overhead = saltSize + 12 + 16
  static let maxPayload = 4 * 1024 * 1024

  enum Failure: Error { case random, derivation, size, format }

  static func key(password: String, salt: Data) throws -> SymmetricKey {
    var derived = Data(count: 32)
    defer { derived.resetBytes(in: 0..<32) }
    let status = derived.withUnsafeMutableBytes { (output: UnsafeMutableRawBufferPointer) in
      salt.withUnsafeBytes { (input: UnsafeRawBufferPointer) in
        password.withCString { text in
          CCKeyDerivationPBKDF(
            CCPBKDFAlgorithm(kCCPBKDF2), text, password.utf8.count,
            input.baseAddress?.assumingMemoryBound(to: UInt8.self), saltSize,
            CCPseudoRandomAlgorithm(kCCPRFHmacAlgSHA256), 600_000,
            output.baseAddress?.assumingMemoryBound(to: UInt8.self), 32
          )
        }
      }
    }
    guard status == kCCSuccess else { throw Failure.derivation }
    return SymmetricKey(data: derived)
  }

  static func seal(password: String, payload: String) throws -> String {
    let plaintext = Data(payload.utf8)
    guard plaintext.count <= maxPayload else { throw Failure.size }
    var salt = Data(count: saltSize)
    let status = salt.withUnsafeMutableBytes { (output: UnsafeMutableRawBufferPointer) in
      SecRandomCopyBytes(kSecRandomDefault, saltSize, output.baseAddress!)
    }
    guard status == errSecSuccess else { throw Failure.random }
    let sealed = try AES.GCM.seal(plaintext, using: key(password: password, salt: salt), authenticating: aad)
    guard let combined = sealed.combined else { throw Failure.format }
    return (salt + combined).base64EncodedString()
  }

  static func open(password: String, encoded: String) throws -> String? {
    guard let sealed = Data(base64Encoded: encoded),
          sealed.count > overhead, sealed.count <= maxPayload + overhead else { return nil }
    let salt = Data(sealed.prefix(saltSize))
    let box = try AES.GCM.SealedBox(combined: Data(sealed.dropFirst(saltSize)))
    let derived = try key(password: password, salt: salt)
    do {
      let plaintext = try AES.GCM.open(box, using: derived, authenticating: aad)
      return String(data: plaintext, encoding: .utf8)
    } catch CryptoKitError.authenticationFailure {
      return nil
    }
  }
}
