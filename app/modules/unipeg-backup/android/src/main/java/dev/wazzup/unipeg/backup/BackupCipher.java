package dev.wazzup.unipeg.backup;

import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.SecureRandom;
import java.util.Arrays;
import java.util.Base64;
import javax.crypto.AEADBadTagException;
import javax.crypto.Cipher;
import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.PBEKeySpec;
import javax.crypto.spec.SecretKeySpec;

public final class BackupCipher {
  private static final byte[] AAD = "unipeg-backup-v1\n".getBytes(StandardCharsets.US_ASCII);
  private static final int SALT_SIZE = 16;
  private static final int NONCE_SIZE = 12;
  private static final int TAG_SIZE = 16;
  private static final int MAX_PAYLOAD = 4 * 1024 * 1024;
  private static final SecureRandom RANDOM = new SecureRandom();

  private BackupCipher() {}

  private static Cipher cipher(int mode, String password, byte[] salt, byte[] nonce)
      throws GeneralSecurityException {
    PBEKeySpec spec = new PBEKeySpec(password.toCharArray(), salt, 600_000, 256);
    byte[] key = null;
    try {
      key = SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256").generateSecret(spec).getEncoded();
      Cipher aes = Cipher.getInstance("AES/GCM/NoPadding");
      aes.init(mode, new SecretKeySpec(key, "AES"), new GCMParameterSpec(TAG_SIZE * 8, nonce));
      aes.updateAAD(AAD);
      return aes;
    } finally {
      spec.clearPassword();
      if (key != null) Arrays.fill(key, (byte) 0);
    }
  }

  public static String seal(String password, String payload) throws GeneralSecurityException {
    byte[] plaintext = payload.getBytes(StandardCharsets.UTF_8);
    try {
      if (plaintext.length > MAX_PAYLOAD) throw new IllegalArgumentException("Backup is too large");
      byte[] salt = new byte[SALT_SIZE];
      byte[] nonce = new byte[NONCE_SIZE];
      RANDOM.nextBytes(salt);
      RANDOM.nextBytes(nonce);
      byte[] ciphertext = cipher(Cipher.ENCRYPT_MODE, password, salt, nonce).doFinal(plaintext);
      byte[] sealed = ByteBuffer.allocate(SALT_SIZE + NONCE_SIZE + ciphertext.length)
        .put(salt).put(nonce).put(ciphertext).array();
      return Base64.getEncoder().encodeToString(sealed);
    } finally {
      Arrays.fill(plaintext, (byte) 0);
    }
  }

  public static String open(String password, String encoded) throws GeneralSecurityException {
    byte[] sealed = Base64.getDecoder().decode(encoded);
    int overhead = SALT_SIZE + NONCE_SIZE + TAG_SIZE;
    if (sealed.length <= overhead || sealed.length > MAX_PAYLOAD + overhead) return null;
    ByteBuffer input = ByteBuffer.wrap(sealed);
    byte[] salt = new byte[SALT_SIZE];
    byte[] nonce = new byte[NONCE_SIZE];
    input.get(salt).get(nonce);
    byte[] ciphertext = new byte[input.remaining()];
    input.get(ciphertext);
    try {
      byte[] plaintext = cipher(Cipher.DECRYPT_MODE, password, salt, nonce).doFinal(ciphertext);
      try {
        return new String(plaintext, StandardCharsets.UTF_8);
      } finally {
        Arrays.fill(plaintext, (byte) 0);
      }
    } catch (AEADBadTagException error) {
      return null;
    }
  }
}
