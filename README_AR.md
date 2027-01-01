# SatFinder Pro — تطبيق متوافق مع جميع الهواتف (Android & iOS)

تم بناء التطبيق كـ **تطبيق ويب تقدمي (PWA)** خفيف ومستقل بدون أي اعتماديات خارجية، مما يجعله يعمل بسلاسة على **Android وiPhone وiPad وأجهزة الحاسوب**، ويدعم التثبيت على الشاشة الرئيسية والعمل **بدون إنترنت (Offline)**.

## محتويات المشروع

| الملف | الوظيفة |
| --- | --- |
| `index.html` | الواجهة العربية الكاملة (`RTL`) ودعم مناطق الحماية (`safe-area-inset`) للهواتف ذات الشاشة الكاملة |
| `styles.css` | تصميم متجاوب مع شريط تنقل سفلي للهواتف، وضع ليلي، ووضع نهاري عالي التباين للشمس |
| `app.js` | الحسابات الفلكية (`Azimuth / Elevation / LNB Skew`)، تصحيح الانحراف المغناطيسي، البوصلة، الكاميرا `AR`، نغمة الصفير، الاهتزاز، `Wake Lock`، وربط `Enigma2` و`Bluetooth` |
| `manifest.json` | إعدادات تثبيت التطبيق على Android وiOS |
| `sw.js` | Service Worker لحفظ التطبيق وتشغيله بدون إنترنت |
| `icons/` | أيقونات `192x192` و`512x512` وأيقونة `apple-touch-icon.png` لآيفون |

## كيفية تشغيله وتثبيته على هاتفك (مهم جداً: HTTPS)

متصفحات الهواتف الحديثة تشترط رابطاً آمناً (**HTTPS**) لتشغيل **GPS والبوصلة والكاميرا والعمل بدون إنترنت**:

1. ارفع محتويات مجلد `satfinder-pwa` مجاناً على أي استضافة ثابتة:
   - **GitHub Pages** أو **Cloudflare Pages** أو **Netlify Drop** (اسحب المجلد وأفلته للحصول على رابط `https://...` فوراً).
2. افتح الرابط على هاتفك:
   - **Android (Chrome / Edge / Samsung Internet):** اضغط على زر **«تثبيت»** الذي سيظهر في التطبيق (أو من قائمة المتصفح: *إضافة إلى الشاشة الرئيسية*).
   - **iPhone / iPad (Safari):** اضغط على أيقونة **المشاركة (Share)** ← **«إضافة إلى الشاشة الرئيسية» (Add to Home Screen)**.
3. بعد الفتح الأول، يتم تخزين التطبيق تلقائياً على الهاتف ويعمل **بدون إنترنت** أعلى الأسطح!

## ملاحظة حول ربط أجهزة الرسيفر

- **Enigma2 / OpenWebif (Dreambox / Vu+ / Zgemma):** يدعم التطبيق الاتصال المباشر عبر `http://<IP>:80/web/signal`.
  - *ملاحظة أمنية في المتصفحات:* إذا كان التطبيق مفتوحاً عبر `https://` فلن يسمح المتصفح بطلب `http://` محلي؛ في هذه الحالة يمكنك فتحه محلياً عبر `http://localhost` أو تغليفه بـ **Capacitor** كملف `APK`.
- **أجهزة SatFinder Bluetooth:** مدعومة عبر `Web Bluetooth` على متصفح **Chrome في Android** (غير مدعومة حالياً في Safari على iOS).
- **أجهزة StarSat / Geant / Iris (GX / Sunplus):** تحتاج بروتوكول TCP مخصص داخل تطبيق أصلي (`APK / IPA`).

## تحويل المشروع إلى ملف APK (اختياري)

يمكنك تحويل نفس هذا المجلد مباشرة إلى تطبيق أندرويد أصلي (`APK`) باستخدام [Capacitor](https://capacitorjs.com/):

```bash
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init "SatFinder Pro" "com.satfinder.pro" --web-dir .
npx cap add android
npx cap open android
```
