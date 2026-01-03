# دليل نشر PWA - تطبيق مكتب المحاماة

## مقدمة عن PWA

**PWA (Progressive Web App)** هو تطبيق ويب يجمع بين أفضل ميزات تطبيقات الويب والتطبيقات الأصلية. يمكن تثبيته على الهاتف والويب ويعمل بدون إنترنت.

---

## ✨ ميزات PWA

| الميزة | الوصف |
|-------|-------|
| **قابل للتثبيت** | يمكن تثبيته على الهاتف والويب مثل التطبيق الأصلي |
| **عمل بدون إنترنت** | يعمل بشكل كامل بدون اتصال إنترنت |
| **تحديثات تلقائية** | يتحدث نفسه تلقائياً عند توفر نسخة جديدة |
| **أداء عالي** | تخزين مؤقت ذكي وتحميل سريع |
| **آمن** | يعمل فقط على HTTPS |
| **قابل للمشاركة** | يمكن مشاركة الرابط مباشرة |

---

## 📋 المتطلبات

### للتطوير:
- Node.js 16+
- npm أو yarn
- متصفح حديث (Chrome, Firefox, Safari, Edge)

### للنشر:
- خادم ويب يدعم HTTPS
- نطاق خاص (مثل: lawyer-office.com)
- شهادة SSL/TLS

---

## 🚀 خطوات البناء والنشر

### الخطوة 1: التحضير المحلي

```bash
# الانتقال إلى مجلس المشروع
cd /home/ubuntu/lawyer-office-app

# تثبيت الحزم
npm install

# بناء المشروع للإنتاج
npm run build
```

### الخطوة 2: اختبار محلي

```bash
# تشغيل خادم الاختبار
npm run preview

# أو استخدام خادم محلي بسيط
npx http-server dist -p 8080 -c-1 --gzip
```

**ملاحظة:** للاختبار الكامل للـ PWA، يجب استخدام HTTPS حتى محلياً. يمكن استخدام:

```bash
# استخدام ngrok لـ HTTPS محلي
npx ngrok http 8080
```

### الخطوة 3: التحقق من PWA

افتح المتصفح وتوجه إلى `http://localhost:8080` ثم:

1. افتح أدوات المطور (F12)
2. انتقل إلى تبويب **Application** أو **Lighthouse**
3. تحقق من:
   - ✅ Service Worker مسجل
   - ✅ Manifest موجود
   - ✅ أيقونات محملة
   - ✅ HTTPS (في الإنتاج)

### الخطوة 4: النشر على خادم الويب

#### أ. اختيار مزود الاستضافة

**خيارات موصى بها:**

| المزود | المميزات | السعر |
|--------|---------|-------|
| **Netlify** | نشر سهل، HTTPS مجاني، CDN عالمي | مجاني/مدفوع |
| **Vercel** | أداء عالي، نشر تلقائي من Git | مجاني/مدفوع |
| **Firebase Hosting** | موثوق، HTTPS مجاني، CDN | مجاني/مدفوع |
| **AWS S3 + CloudFront** | قابل للتوسع، HTTPS مجاني | رخيص |
| **DigitalOcean** | VPS بسيط، تحكم كامل | $5+/شهر |

#### ب. النشر على Netlify (الأسهل)

```bash
# تثبيت Netlify CLI
npm install -g netlify-cli

# تسجيل الدخول
netlify login

# نشر المشروع
netlify deploy --prod --dir=dist
```

#### ج. النشر على Vercel

```bash
# تثبيت Vercel CLI
npm install -g vercel

# نشر المشروع
vercel --prod
```

#### د. النشر على خادم خاص (Apache/Nginx)

**1. تحضير الملفات:**

```bash
# بناء المشروع
npm run build

# نسخ الملفات إلى الخادم
scp -r dist/* user@your-domain.com:/var/www/html/
```

**2. إعدادات Nginx:**

```nginx
server {
    listen 443 ssl http2;
    server_name your-domain.com;

    # SSL certificates
    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

    # Security headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css text/javascript application/json application/javascript;

    # Cache headers
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Service worker and manifest
    location ~* \.(json|webmanifest|js)$ {
        expires 1h;
        add_header Cache-Control "public, must-revalidate";
    }

    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
        expires 1h;
        add_header Cache-Control "public, must-revalidate";
    }

    root /var/www/html;
    index index.html;
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}
```

**3. إعدادات Apache (.htaccess):**

ملف `.htaccess` موجود بالفعل في `client/public/.htaccess`

---

## 🔐 الأمان والـ HTTPS

### الحصول على شهادة SSL/TLS مجانية

```bash
# استخدام Let's Encrypt مع Certbot
sudo apt-get install certbot python3-certbot-nginx

# الحصول على شهادة
sudo certbot certonly --nginx -d your-domain.com

# التجديد التلقائي
sudo systemctl enable certbot.timer
```

---

## 📱 تثبيت التطبيق

### على الهاتف (Android):

1. افتح التطبيق في Chrome
2. انقر على القائمة (⋮) في الأعلى
3. اختر **"تثبيت التطبيق"** أو **"إضافة إلى الشاشة الرئيسية"**
4. اضغط **"تثبيت"**

### على الهاتف (iOS):

1. افتح التطبيق في Safari
2. انقر على زر المشاركة (↗️)
3. اختر **"إضافة إلى الشاشة الرئيسية"**
4. اضغط **"إضافة"**

### على الويب (Desktop):

1. افتح التطبيق في المتصفح
2. ابحث عن أيقونة التثبيت في شريط العنوان
3. انقر عليها واختر **"تثبيت"**

---

## 🔄 تحديث التطبيق

### تحديث يدوي:

```bash
# تحديث الكود
git pull origin main

# بناء النسخة الجديدة
npm run build

# نشر النسخة الجديدة
netlify deploy --prod --dir=dist
```

### تحديث تلقائي:

التطبيق يتحقق من التحديثات تلقائياً كل دقيقة. عند توفر نسخة جديدة:

1. يتم تحميل النسخة الجديدة في الخلفية
2. يظهر إشعار للمستخدم
3. يمكن للمستخدم إعادة التحميل لتطبيق النسخة الجديدة

---

## 📊 مراقبة الأداء

### استخدام Lighthouse:

1. افتح أدوات المطور (F12)
2. انتقل إلى تبويب **Lighthouse**
3. اختر **PWA** و**Performance**
4. انقر **Analyze page load**

**الأهداف:**
- Performance: > 90
- Accessibility: > 90
- Best Practices: > 90
- PWA: > 90

### استخدام WebPageTest:

زيارة [webpagetest.org](https://www.webpagetest.org/) واختبر الأداء من مواقع مختلفة.

---

## 🐛 استكشاف الأخطاء

### مشكلة: Service Worker لا يسجل

**الحل:**
```javascript
// تحقق من وجود HTTPS
// تحقق من وجود manifest.json
// تحقق من السجلات في وحدة التحكم
console.log('Service Worker Status:', navigator.serviceWorker.controller);
```

### مشكلة: التطبيق لا يعمل بدون إنترنت

**الحل:**
1. تحقق من أن Service Worker مسجل
2. تحقق من ملف `service-worker.js`
3. امسح الـ cache وأعد التحميل

### مشكلة: الأيقونات لا تظهر

**الحل:**
1. تحقق من وجود الأيقونات في `client/public/icons/`
2. تحقق من مسارات الأيقونات في `manifest.json`
3. امسح الـ cache

---

## 📈 الإحصائيات والتحليلات

### إضافة Google Analytics:

```javascript
// في ملف main.tsx
import { useEffect } from 'react';

export function useAnalytics() {
  useEffect(() => {
    // تتبع الصفحات
    window.gtag?.('config', 'GA_MEASUREMENT_ID', {
      'page_path': window.location.pathname,
    });
  }, []);
}
```

---

## 📞 الدعم والمساعدة

### الموارد المفيدة:

- [MDN - Progressive Web Apps](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [Web.dev - PWA](https://web.dev/progressive-web-apps/)
- [PWA Checklist](https://web.dev/pwa-checklist/)
- [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)

### الأسئلة الشائعة:

**س: هل PWA آمن؟**
ج: نعم، PWA يعمل فقط على HTTPS ويتمتع بنفس مستوى الأمان مثل تطبيقات الويب العادية.

**س: هل يمكن الوصول إلى ملفات الجهاز؟**
ج: لا، PWA محدود في الوصول للملفات لأسباب أمنية.

**س: هل يعمل على جميع المتصفحات؟**
ج: معظم المتصفحات الحديثة تدعم PWA، لكن بعض الميزات قد تختلف.

---

## ✅ قائمة التحقق النهائية

قبل النشر، تأكد من:

- [ ] بناء المشروع بنجاح: `npm run build`
- [ ] اختبار محلي: `npm run preview`
- [ ] Service Worker مسجل
- [ ] Manifest صحيح
- [ ] أيقونات موجودة
- [ ] HTTPS مفعل
- [ ] Headers صحيحة
- [ ] Cache strategy صحيحة
- [ ] Offline page يعمل
- [ ] Lighthouse score > 90

---

**آخر تحديث:** 2025-12-31
**الإصدار:** 1.0.0
**الحالة:** جاهز للنشر ✅
