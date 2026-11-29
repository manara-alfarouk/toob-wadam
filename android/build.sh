#!/usr/bin/env bash
# بناء APK لطوب ودَم.
# الاستخدام:  ./build.sh /path/to/android-sdk /path/to/jdk
set -e

SDK="${1:?محتاج مسار الأندرويد SDK}"
JDK="${2:?محتاج مسار الـJDK}"
BT="$SDK/build-tools/34.0.0"
AJ="$SDK/platforms/android-34/android.jar"
HERE="$(cd "$(dirname "$0")" && pwd)"
GAME="$HERE/../game"          # ملفات اللعبة (html/css/js/voice)
export JAVA_HOME="$JDK"
export PATH="$JDK/bin:$BT:$PATH"

cd "$HERE"
rm -rf assets classes dex gen build res.zip app-unsigned.apk app-aligned.apk
mkdir -p assets classes dex gen build

# ١) ملفات اللعبة جوه assets
cp -r "$GAME"/index.html "$GAME"/style.css "$GAME"/game.js "$GAME"/vendor "$GAME"/voice assets/

# ٢) الموارد والـmanifest
"$BT/aapt2" compile --dir res -o res.zip
"$BT/aapt2" link -o build/app-unsigned.apk -I "$AJ" \
  --manifest AndroidManifest.xml res.zip -A assets --java gen \
  --min-sdk-version 21 --target-sdk-version 34 --version-code 3 --version-name 1.2

# ٣) الجافا
javac -encoding UTF-8 -source 8 -target 8 -bootclasspath "$AJ" -classpath "$AJ" -d classes \
  gen/com/manara/toobdam/R.java java/com/manara/toobdam/MainActivity.java
"$BT/d8" --lib "$AJ" --min-api 21 --output dex $(find classes -name '*.class')

# ٤) الكود جوه الـAPK
(cd dex && zip -q -X ../build/app-unsigned.apk classes.dex)
"$BT/zipalign" -f -p 4 build/app-unsigned.apk build/app-aligned.apk

# ٥) التوقيع — هيسألك كلمة السر بتاعة المفتاح
"$BT/apksigner" sign --ks keystore/toob-release.jks --ks-key-alias toob \
  --out build/toob-wadam-1.2.apk build/app-aligned.apk
"$BT/apksigner" verify --print-certs build/toob-wadam-1.2.apk | head -5
ls -l build/toob-wadam-1.2.apk
