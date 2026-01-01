// إعدادات Paymob API
const PAYMOB_API_KEY = process.env.PAYMOB_API_KEY || 'YOUR_PAYMOB_API_KEY';
const PAYMOB_INTEGRATION_ID = process.env.PAYMOB_INTEGRATION_ID || 'YOUR_PAYMOB_INTEGRATION_ID';
const PAYMOB_IFRAME_ID = process.env.PAYMOB_IFRAME_ID || 'YOUR_PAYMOB_IFRAME_ID';
const PAYMOB_BASE_URL = 'https://accept.paymob.com/api';

// في بيئة التطوير، استخدم القيم التجريبية
const isDevelopment = process.env.NODE_ENV === 'development';

module.exports = {
  PAYMOB_API_KEY,
  PAYMOB_INTEGRATION_ID,
  PAYMOB_IFRAME_ID,
  PAYMOB_BASE_URL,
  isDevelopment
};
