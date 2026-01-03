# البدء السريع - PWA

## ما هو PWA؟

**PWA (Progressive Web App)** تطبيق ويب تقدمي يعمل كتطبيق أصلي على الهاتف والويب، مع إمكانية العمل بدون إنترنت.

---

## 🚀 البدء السريع

### 1. بناء المشروع

```bash
cd /home/ubuntu/lawyer-office-app
npm install
npm run build
```

### 2. اختبار محلي

```bash
npm run preview
```

ثم افتح `http://localhost:4173` في المتصفح.

### 3. التحقق من PWA

- افتح أدوات المطور (F12)
- انتقل إلى **Application** → **Service Workers**
- تحقق من أن Service Worker مسجل ✓

### 4. النشر

**الخيار الأسهل - Netlify:**

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=dist
```

**أو Vercel:**

```bash
npm install -g vercel
vercel --prod
```

---

## 📱 تثبيت على الهاتف

### Android (Chrome):
1. افتح التطبيق
2. اضغط ⋮ (القائمة)
3. اختر "تثبيت التطبيق"
4. اضغط "تثبيت"

### iOS (Safari):
1. افتح التطبيق
2. اضغط ↗️ (مشاركة)
3. اختر "إضافة إلى الشاشة الرئيسية"
4. اضغط "إضافة"

---

## ✨ الميزات الرئيسية

✅ **عمل بدون إنترنت** - يعمل بشكل كامل بدون اتصال
✅ **قابل للتثبيت** - يبدو مثل التطبيق الأصلي
✅ **تحديثات تلقائية** - يتحدث نفسه تلقائياً
✅ **أداء عالي** - تحميل سريع وسلس
✅ **آمن** - يعمل على HTTPS فقط

---

## 📁 الملفات المهمة

| الملف | الوصف |
|------|-------|
| `manifest.json` | معلومات التطبيق والأيقونات |
| `service-worker.js` | معالج التخزين المؤقت والعمل بدون إنترنت |
| `offline.html` | صفحة العرض عند عدم الاتصال |
| `.htaccess` | إعدادات الخادم والـ cache |

---

## 🔧 الإعدادات المهمة

### manifest.json
- اسم التطبيق
- الأيقونات
- الألوان
- الاختصارات

### service-worker.js
- استراتيجية التخزين المؤقت
- معالجة الأخطاء
- المزامنة في الخلفية

---

## 📊 التحقق من الأداء

استخدم Lighthouse في أدوات المطور:

```
Performance:      > 90
Accessibility:    > 90
Best Practices:   > 90
PWA:              > 90
```

---

## 🆘 استكشاف الأخطاء

**Service Worker لا يسجل؟**
- تحقق من HTTPS
- امسح الـ cache
- أعد تحميل الصفحة

**التطبيق لا يعمل بدون إنترنت؟**
- تحقق من أن Service Worker مسجل
- تحقق من ملف `service-worker.js`
- امسح الـ cache

---

## 📞 المزيد من المعلومات

- `PWA_DEPLOYMENT_GUIDE.md` - دليل النشر الكامل
- [web.dev/pwa](https://web.dev/progressive-web-apps/)
- [MDN PWA](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)

---

**جاهز للنشر! 🎉**
