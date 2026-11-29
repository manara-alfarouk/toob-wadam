# بناء APK جديد لطوب ودَم

محتاج على الكمبيوتر: JDK 17 + Android command line tools (platforms;android-34 و build-tools;34.0.0).

```bash
export KEYSTORE_PASS='...'          # كلمة سر المفتاح، مش مكتوبة في أي ملف هنا
./build.sh /path/to/android-sdk /path/to/jdk
```

أو بدل المتغير، حط كلمة السر في `android/keystore/keystore.properties` (مش متتبَّع في git):

```
storePassword=...
```

الملف بيطلع في `build/`. السكربت بياخد ملفات اللعبة من فولدر `../game`
(index.html + style.css + game.js + vendor/ + voice/).

## مفتاح التوقيع

مفتاح التوقيع (`toob-release.jks`) **مش في المستودع ده**، لأنه مستودع عام.
المفتاح محفوظ في مستودع خاص اسمه `toob-wadam-keys` (alias: `toob`).
حطّه في `android/keystore/toob-release.jks` قبل البناء.

**قاعدة ثابتة: كلمة سر المفتاح عمرها ما تتكتب في أي ملف في المستودع ده** — لا في
السكربت ولا في الوثائق ولا في الكوميتات.

لو ضاع المفتاح، أي تحديث جديد مش هيتثبت فوق القديم على تليفونه، وهيحتاج يمسح التطبيق الأول.
