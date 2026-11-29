# بناء APK جديد لـ«الدم والفراعنة»

المستودع ده اسمه القديم `toob-wadam`، واسم الحزمة لسه `com.manara.toobdam` — الاتنين
متغيروش عشان التحديثات تفضل تتثبت فوق النسخة اللي على التليفون.

محتاج: JDK 17 + Android command line tools (platforms;android-34 و build-tools;34.0.0).

## المفتاح وكلمة السر

`keystore/toob-release.jks` هو مفتاح التوقيع. **لو ضاع أو اتغير، أي تحديث مش هيتثبت
فوق النسخة اللي على التليفون** — لازم يمسح التطبيق وينزّله من الأول.

المفتاح **مش في المستودع ده** لأنه مستودع عام. هاته من المستودع الخاص
`toob-wadam-keys` وحطه في `android/keystore/toob-release.jks`.

كلمة السر **عمرها ما تتكتب في أي ملف في المستودع ده**. بتتقرا من:
- متغير بيئة `KEYSTORE_PASS`، أو
- ملف `android/keystore/keystore.properties` (مش متتبَّع في git)، سطر واحد: `storePassword=...`

## البناء

```bash
export KEYSTORE_PASS='...'     # أو حط keystore.properties جنب المفتاح
./build.sh /path/to/android-sdk /path/to/jdk
```

`build.sh` بيجمّع `../game` في `assets/` (index.html + style.css + game.js + vendor/ + voice/ + fonts/)،
وبعدها aapt2 / javac / d8 / zipalign / apksigner. كلمة السر بتمر على البيئة
(`--ks-pass env:KEYSTORE_PASS`)، مش على سطر الأوامر.
