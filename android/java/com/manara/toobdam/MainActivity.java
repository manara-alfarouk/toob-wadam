package com.manara.toobdam;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.os.SystemClock;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;

import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Locale;

/**
 * شاشة واحدة بس: بندي الـ WebView ملفات اللعبة اللي جوه التطبيق.
 * مفيش نت مطلوب، ومفيش أي حاجة بتتبعت بره.
 *
 * المايك: بنستخدم SpeechRecognizer بتاع الأندرويد (اللي في التليفون نفسه)
 * عشان نحوّل كلام اللاعب لنص، واللعبة هي اللي تختار الرد من جُمل مكتوبة.
 * مفيش سيرفر بتاعنا، ومفيش إنترنت في صلاحيات التطبيق.
 */
public class MainActivity extends Activity {

    private WebView web;
    private SpeechRecognizer recognizer;
    private boolean listening = false;
    private long lastLevelSent = 0;

    private static final int REQ_AUDIO = 77;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(true);

        web.setBackgroundColor(Color.parseColor("#140d06"));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);

        if (Build.VERSION.SDK_INT >= 21) {
            getWindow().setStatusBarColor(Color.parseColor("#140d06"));
            getWindow().setNavigationBarColor(Color.parseColor("#140d06"));
        }

        // بنحفظ أحسن رقم في إعدادات التطبيق نفسه، مش في المتصفح
        web.addJavascriptInterface(new Store(this), "AndroidStore");
        // المايك: اللعبة بتنادي AndroidMic.start() / stop()
        web.addJavascriptInterface(new Mic(), "AndroidMic");

        web.loadUrl("file:///android_asset/index.html");
        setContentView(web);
    }

    /** بينادي دالة في اللعبة من غير ما نوقف أي حاجة. */
    private void callJs(final String code) {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (web != null) web.evaluateJavascript(code, null);
            }
        });
    }

    /** بيتكلم مع اللعبة من جوه الـ JavaScript عشان يحفظ أحسن رقم. */
    public static class Store {
        private final SharedPreferences sp;

        Store(Context c) {
            sp = c.getSharedPreferences("sayyad", Context.MODE_PRIVATE);
        }

        @JavascriptInterface
        public int getBest() {
            return sp.getInt("best", 0);
        }

        @JavascriptInterface
        public void setBest(int value) {
            sp.edit().putInt("best", value).apply();
        }
    }

    /* ============================================================
       المايك
       ============================================================ */

    public class Mic {

        /** هل التليفون فيه خدمة تحويل كلام لنص؟ */
        @JavascriptInterface
        public boolean available() {
            try {
                return SpeechRecognizer.isRecognitionAvailable(MainActivity.this);
            } catch (Exception e) {
                return false;
            }
        }

        @JavascriptInterface
        public void start() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    startListening();
                }
            });
        }

        @JavascriptInterface
        public void stop() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    stopListening();
                }
            });
        }
    }

    private void startListening() {
        if (!SpeechRecognizer.isRecognitionAvailable(this)) {
            callJs("window.MicBridge&&MicBridge.onError(9)");
            return;
        }
        // الإذن (أندرويد ٦ وأعلى): بنطلبه أول مرة بس
        if (Build.VERSION.SDK_INT >= 23
                && checkSelfPermission(android.Manifest.permission.RECORD_AUDIO)
                != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{android.Manifest.permission.RECORD_AUDIO}, REQ_AUDIO);
            return;
        }
        beginListen();
    }

    private void beginListen() {
        try {
            if (recognizer == null) {
                recognizer = SpeechRecognizer.createSpeechRecognizer(this);
                recognizer.setRecognitionListener(listener);
            }
            Intent it = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
            it.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
            it.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "ar-EG");
            it.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, "ar-EG");
            it.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5);
            // لو التليفون فيه موديل عربي على الجهاز نفسه، نستخدمه (أدق وأسرع ومحتاجش نت)
            it.putExtra(RecognizerIntent.EXTRA_PREFER_OFFLINE, true);
            it.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
            // بيسيب فرصة إنه يسمع الجملة للآخر قبل ما يقفل
            it.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 1500L);
            it.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_POSSIBLY_COMPLETE_SILENCE_LENGTH_MILLIS, 1200L);
            it.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_MINIMUM_LENGTH_MILLIS, 700L);
            listening = true;
            recognizer.startListening(it);
        } catch (Exception e) {
            listening = false;
            callJs("window.MicBridge&&MicBridge.onError(9)");
        }
    }

    private void stopListening() {
        if (recognizer != null && listening) {
            try {
                recognizer.stopListening();
            } catch (Exception e) {
                // مش مشكلة: النتيجة ممكن تيجي، وممكن لأ
            }
        }
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] results) {
        if (code == REQ_AUDIO) {
            boolean granted = results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED;
            if (granted) {
                beginListen();
            } else {
                callJs("window.MicBridge&&MicBridge.onError(8)");
            }
        }
    }

    private final RecognitionListener listener = new RecognitionListener() {

        @Override
        public void onReadyForSpeech(Bundle params) {
            callJs("window.MicBridge&&MicBridge.onStart()");
        }

        @Override
        public void onBeginningOfSpeech() {
        }

        /** مستوى الصوت الحقيقي — منه بيتحرك الشريط في اللعبة */
        @Override
        public void onRmsChanged(float rmsdB) {
            long now = SystemClock.uptimeMillis();
            if (now - lastLevelSent < 60) return;   // مش أكتر من ~١٦ مرة في الثانية
            lastLevelSent = now;
            double v = (rmsdB + 2.0) / 12.0;
            if (v < 0) v = 0;
            if (v > 1) v = 1;
            callJs("window.MicBridge&&MicBridge.onLevel(" + String.format(Locale.US, "%.2f", v) + ")");
        }

        @Override
        public void onBufferReceived(byte[] buffer) {
        }

        @Override
        public void onEndOfSpeech() {
            callJs("window.MicBridge&&MicBridge.onEnd()");
        }

        @Override
        public void onError(int error) {
            listening = false;
            callJs("window.MicBridge&&MicBridge.onError(" + error + ")");
        }

        @Override
        public void onResults(Bundle results) {
            listening = false;
            ArrayList<String> list = results == null ? null
                    : results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
            // بنبعت كل النتايج، واللعبة بتختار أحسنها بنفسها
            StringBuilder arr = new StringBuilder("[");
            if (list != null) {
                for (int i = 0; i < list.size(); i++) {
                    if (i > 0) arr.append(',');
                    arr.append(JSONObject.quote(list.get(i)));
                }
            }
            arr.append(']');
            callJs("window.MicBridge&&MicBridge.onResult(" + arr + ")");
        }

        @Override
        public void onPartialResults(Bundle partial) {
            ArrayList<String> list = partial == null ? null
                    : partial.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
            if (list != null && !list.isEmpty()) {
                callJs("window.MicBridge&&MicBridge.onPartial(" + JSONObject.quote(list.get(0)) + ")");
            }
        }

        @Override
        public void onEvent(int eventType, Bundle params) {
        }
    };

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) {
            web.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onPause() {
        super.onPause();
        stopListening();
        if (web != null) web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }

    @Override
    protected void onDestroy() {
        if (recognizer != null) {
            try {
                recognizer.destroy();
            } catch (Exception e) {
            }
            recognizer = null;
        }
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
