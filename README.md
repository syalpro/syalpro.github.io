# سيال برو — واجهة نظام إدارة التوزيع

تطبيق ويب ثابت (HTML + JavaScript بدون بناء). الخادم على Google Apps Script وقاعدة البيانات Google Sheets.

## الملفات

| الملف | الغرض |
|---|---|
| `index.html` | الصفحة والتنسيقات |
| `js/boot.js` | يُحمَّل أولاً: منع iframe، رابط الخادم، معالج الأخطاء |
| `js/app.js` | منطق التطبيق كاملاً |
| `vendor/qrcode.js` | مكتبة رمز QR (qrcode-generator 1.4.4، ترخيص MIT) |
| `_headers` | ترويسات الأمان على Cloudflare Pages |
| `manifest.webmanifest` والأيقونات | تثبيت التطبيق على الجوال (PWA) |

## النشر على Cloudflare Pages

1. **Workers & Pages** ← **Create** ← **Pages** ← **Connect to Git** ← اختر هذا المستودع.
2. الإعدادات:
   - **Production branch:** `main`
   - **Framework preset:** None
   - **Build command:** اتركه فارغاً
   - **Build output directory:** `/`
3. **Save and Deploy**.

كل فرع آخر يحصل تلقائياً على رابط تجربة (Preview) خاص به.

## قواعد مهمة

- لا تضع أي كلمة مرور أو مفتاح أو بيانات عملاء في هذا المستودع.
- لا تضف `<script>` داخلياً أو `onclick="..."` في HTML: سياسة CSP تمنعها. ضع الكود في `js/`.
- أي نطاق خارجي جديد يتصل به التطبيق يجب إضافته في `_headers` وفي وسم CSP داخل `index.html`.
