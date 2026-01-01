# إعداد Paymob للدفع بالفيزا

## المتطلبات

1. حساب على Paymob (https://accept.paymob.com/)
2. مفاتيح API من Paymob
3. إعداد Webhook لتلقي إشعارات الدفع

## خطوات الإعداد

### 1. الحصول على مفاتيح API من Paymob

1. قم بتسجيل الدخول إلى حساب Paymob
2. اذهب إلى Settings -> Account Info -> API Keys
3. انسخ الـ API Key

### 2. إعداد Integration ID

1. اذهب إلى Developers -> Payment Integrations
2. قم بإنشاء Integration جديد من نوع "Card"
3. انسخ الـ Integration ID

### 3. إعداد IFrame ID

1. اذهب إلى Developers -> Iframes
2. قم بإنشاء IFrame جديد
3. انسخ الـ IFrame ID

### 4. إعداد Webhook

1. اذهب إلى Developers -> Webhooks
2. أضف URL للـ Webhook: `https://yourdomain.com/api/payments/webhook`
3. حدد الحدث: "TRANSACTION"

### 5. تحديث متغيرات البيئة

في ملف `server/.env`، قم بتحديث القيم التالية:

```
PAYMOB_API_KEY=YOUR_PAYMOB_API_KEY
PAYMOB_INTEGRATION_ID=YOUR_PAYMOB_INTEGRATION_ID
PAYMOB_IFRAME_ID=YOUR_PAYMOB_IFRAME_ID
```

## اختبار الدفع

1. استخدم بيانات اختبار من Paymob:
   - رقم البطاقة: 5123456789012346
   - تاريخ الانتهاء: 12/25
   - CVV: 123
   - الاسم: Test User

## ملاحظات هامة

- تأكد من أن الـ Webhook URL متاح من الإنترنت (لا يعمل مع localhost)
- في بيئة التطوير، يمكنك استخدام أدوات مثل ngrok لجعل الـ Webhook متاحًا
- تأكد من تحديث حالة الطلب بناءً على استجابة Webhook وليس فقط عند عودة المستخدم من صفحة الدفع
