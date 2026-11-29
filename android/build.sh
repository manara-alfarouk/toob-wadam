#!/usr/bin/env bash
# بناء APK لـ«الدم والفراعنة» (المستودع: toob-wadam، الحزمة: com.manara.toobdam)
# الاستخدام:  ./build.sh /path/to/android-sdk /path/to/jdk
#
# كلمة سر المفتاح بتتقرا من KEYSTORE_PASS أو من android/keystore/keystore.properties
# (ملف مش متتَّبع). عمرها ما تتكتب في أي ملف في المستودع.
set -e

SDK="${1:?محتاج مسار الأندرويد SDK}"
JDK="${2:?محتاج مسار الـJDK}"
BT="$SDK/build-tools/34.0.0"
AJ="$SDK/platforms/android-34/android.jar"
HERE="$(cd "$(dirname "$0")" && pwd)"
GAME="$HERE/../game"
KS="$HERE/keystore/toob-release.jks"
KS_PROPS="$HERE/keystore/keystore.properties"
export JAVA_HOME="$JDK"
export PATH="$JDK/bin:$BT:$PATH"

if [ ! -f "$KS" ]; then
  echo "مفيش مفتاح في $KS — هاته من المستودع الخاص toob-wadam-keys."
  exit 1
fi
if [ -z "${KEYSTORE_PASS:-}" ] && [ -f "$KS_PROPS" ]; then
  KEYSTORE_PASS="$(sed -n 's/^storePassword=//p' "$KS_PROPS" | head -1)"
fi
if [ -z "${KEYSTORE_PASS:-}" ]; then
  echo "محتاج كلمة سر المفتاح: صدّرها في KEYSTORE_PASS أو حطها في android/keystore/keystore.properties"
  exit 1
fi
export KEYSTORE_PASS

cd "$HERE"
rm -rf assets classes dex gen build res.zip app-unsigned.apk app-aligned.apk
mkdir -p assets classes dex gen build

cp -r "$GAME"/index.html "$GAME"/style.css "$GAME"/game.js "$GAME"/vendor "$GAME"/voice "$GAME"/fonts assets/

"$BT/aapt2" compile --dir res -o res.zip
"$BT/aapt2" link -o build/app-unsigned.apk -I "$AJ" \
  --manifest AndroidManifest.xml res.zip -A assets --java gen \
  --min-sdk-version 21 --target-sdk-version 34 --version-code 12 --version-name 2.1

javac -encoding UTF-8 -source 8 -target 8 -bootclasspath "$AJ" -classpath "$AJ" -d classes \
  gen/com/manara/toobdam/R.java java/com/manara/toobdam/MainActivity.java
"$BT/d8" --lib "$AJ" --min-api 21 --output dex $(find classes -name '*.class')

(cd dex && zip -q -X ../build/app-unsigned.apk classes.dex)
"$BT/zipalign" -f -p 4 build/app-unsigned.apk build/app-aligned.apk

"$BT/apksigner" sign --ks "$KS" --ks-pass env:KEYSTORE_PASS --key-pass env:KEYSTORE_PASS \
  --ks-key-alias toob --out build/aldam-walfaraena-1.8.apk build/app-aligned.apk
"$BT/apksigner" verify --print-certs build/aldam-walfaraena-1.8.apk | head -5
ls -l build/aldam-walfaraena-1.8.apk
