#!/usr/bin/env bash
set -euo pipefail

project="$(cd "$(dirname "$0")/.." && pwd)"
apk="${1:-$project/android/app/build/outputs/apk/release/app-release.apk}"
sdk_root="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-}}"
if [[ -z "$sdk_root" ]]; then
  echo "Set ANDROID_HOME or ANDROID_SDK_ROOT to the installed Android SDK." >&2
  exit 1
fi
tools="$sdk_root/build-tools/36.0.0"
if [[ ! -s "$apk" ]]; then
  echo "APK not found: $apk" >&2
  exit 1
fi

signature="$("$tools/apksigner" verify --verbose --print-certs "$apk")"
printf '%s\n' "$signature"
if [[ -n "${UNIPEG_EXPECTED_SIGNER_SHA256:-}" ]]; then
  grep -Fx "Signer #1 certificate SHA-256 digest: $UNIPEG_EXPECTED_SIGNER_SHA256" <<< "$signature"
fi
"$tools/zipalign" -c -P 16 4 "$apk"

expected_package="$(node -p 'const {expo} = require(process.argv[1]); "package: name=\x27" + expo.android.package + "\x27 versionCode=\x27" + expo.android.versionCode + "\x27 versionName=\x27" + expo.version + "\x27"' "$project/app.json")"
badging="$("$tools/aapt" dump badging "$apk")"
grep -F "$expected_package" <<< "$badging"
grep -Fx "sdkVersion:'24'" <<< "$badging"
grep -Fx "targetSdkVersion:'36'" <<< "$badging"
grep -E "^native-code: 'arm64-v8a' *$" <<< "$badging"
grep -F 'launchable-activity:' <<< "$badging"
permissions="$("$tools/aapt" dump permissions "$apk")"
if grep -Eq 'android\.permission\.(INTERNET|ACCESS_NETWORK_STATE|SYSTEM_ALERT_WINDOW|READ_EXTERNAL_STORAGE|WRITE_EXTERNAL_STORAGE|VIBRATE)' <<< "$permissions"; then
  echo "Unexpected Android permissions" >&2
  exit 1
fi
manifest="$("$tools/aapt" dump xmltree "$apk" AndroidManifest.xml)"
grep -E 'android:allowBackup.*=\(type 0x12\)0x0$' <<< "$manifest"

python3 - "$apk" <<'PY'
import hashlib
import struct
import sys
import zipfile
from pathlib import Path

apk = Path(sys.argv[1])
with zipfile.ZipFile(apk) as package:
    names = set(package.namelist())
    expected = {
        'assets/index.android.bundle',
        'lib/arm64-v8a/libhermesvm.so',
        'lib/arm64-v8a/libreactnative.so',
        'lib/arm64-v8a/libexpo-sqlite.so',
    }
    missing = expected - names
    if missing:
        raise SystemExit(f'Missing runtime files: {sorted(missing)}')

    libraries = sorted(path for path in names if path.startswith('lib/') and path.endswith('.so'))
    for path in libraries:
        native = package.read(path)
        if not native.startswith(b'\x7fELF\x02\x01'):
            raise SystemExit(f'Expected a 64-bit little-endian ELF: {path}')
        table = struct.unpack_from('<Q', native, 32)[0]
        stride, count = struct.unpack_from('<HH', native, 54)
        segments = [struct.unpack_from('<IIQQQQQQ', native, table + i * stride) for i in range(count)]
        alignments = [segment[-1] for segment in segments if segment[0] == 1]
        if not alignments or min(alignments) < 16_384:
            raise SystemExit(f'ELF load alignment below 16 KB: {path}')
    print(f'Embedded bundle: {package.getinfo("assets/index.android.bundle").file_size} bytes')
    print(f'16 KB aligned native binaries: {len(libraries)}')
with apk.open('rb') as file:
    print(f'SHA-256: {hashlib.file_digest(file, "sha256").hexdigest()}')
print(f'Size: {apk.stat().st_size} bytes')
PY
