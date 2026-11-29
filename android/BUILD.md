# بناء APK جديد لطوب ودَم

محتاج على الكمبيوتر: JDK 17 + Android command line tools (platforms;android-34 و build-tools;34.0.0).

## البناء

```bash
BT=$SDK/build-tools/34.0.0
AJ=$SDK/platforms/android-34/android.jar
# assets = محتوى فولدر ../game (index.html + style.css + game.js + vendor/ + voice/)
rm -rf assets && cp -r ../game assets
aapt2 compile --dir res -o res.zip
aapt2 link -o app-unsigned.apk -I $AJ --manifest AndroidManifest.xml res.zip -A assets \
  --java gen --min-sdk-version 21 --target-sdk-version 34 --version-code 2 --version-name 1.1
javac -encoding UTF-8 -source 8 -target 8 -bootclasspath $AJ -classpath $AJ -d classes \
  gen/com/manara/toobdam/R.java java/com/manara/toobdam/MainActivity.java
d8 --lib $AJ --min-api 21 --output dex $(find classes -name '*.class')
(cd dex && zip -X ../app-unsigned.apk classes.dex)
zipalign -f -p 4 app-unsigned.apk app-aligned.apk
apksigner sign --ks keystore/toob-release.jks --ks-key-alias toob --out toob-wadam-1.1.apk app-aligned.apk
```

## مفتاح التوقيع

مفتاح التوقيع (`toob-release.jks`) **مش في المستودع ده**، لأنه مستودع عام.
المفتاح محفوظ في مستودع خاص اسمه `toob-wadam-keys` (alias: `toob`).

لو ضاع، أي تحديث جديد مش هيتثبت فوق القديم على تليفونه، وهيحتاج يمسح التطبيق الأول.
