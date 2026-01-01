const axios = require('axios');
const { PAYMOB_API_KEY, PAYMOB_INTEGRATION_ID, PAYMOB_IFRAME_ID, PAYMOB_BASE_URL } = require('../config/paymob');

/**
 * خدمة التعامل مع بوابة الدفع Paymob
 */

// الحصول على توكن المصادقة من Paymob
const getAuthToken = async () => {
  try {
    const response = await axios.post(`${PAYMOB_BASE_URL}/auth/tokens`, {
      api_key: PAYMOB_API_KEY
    });
    return response.data.token;
  } catch (error) {
    console.error('Error getting Paymob auth token:', error);
    throw new Error('فشل الحصول على توكن المصادقة من Paymob');
  }
};

// إنشاء طلب دفع جديد
const createPaymentOrder = async (amount, orderId) => {
  try {
    const token = await getAuthToken();

    // تحويل المبلغ للقيمة بالسنت (مضروب في 100)
    const amountCents = amount * 100;

    const response = await axios.post(`${PAYMOB_BASE_URL}/ecommerce/orders`, {
      auth_token: token,
      delivery_needed: false,
      amount_cents: amountCents,
      currency: 'EGP',
      items: [],
      shipping_data: {
        apartment: 'NA',
        email: 'customer@example.com',
        floor: 'NA',
        first_name: 'GTA',
        street: 'NA',
        building: 'NA',
        phone_number: 'NA',
        postal_code: 'NA',
        extra_description: 'GTA Online Store Order',
        city: 'NA',
        country: 'EG',
        last_name: 'Store',
        state: 'NA'
      }
    });

    return {
      orderId: response.data.id,
      authToken: token
    };
  } catch (error) {
    console.error('Error creating Paymob order:', error);
    throw new Error('فشل إنشاء طلب الدفع');
  }
};

// الحصول على مفتاح الدفع
const getPaymentKey = async (amount, orderId, authToken) => {
  try {
    // تحويل المبلغ للقيمة بالسنت (مضروب في 100)
    const amountCents = amount * 100;

    const response = await axios.post(`${PAYMOB_BASE_URL}/acceptance/payment_keys`, {
      auth_token: authToken,
      amount_cents: amountCents,
      expiration: 3600, // ساعة واحدة صلاحية المفتاح
      order_id: orderId,
      billing_data: {
        apartment: 'NA',
        email: 'customer@example.com',
        floor: 'NA',
        first_name: 'GTA',
        street: 'NA',
        building: 'NA',
        phone_number: 'NA',
        postal_code: 'NA',
        extra_description: 'GTA Online Store Order',
        city: 'NA',
        country: 'EG',
        last_name: 'Store',
        state: 'NA'
      },
      currency: 'EGP',
      integration_id: PAYMOB_INTEGRATION_ID
    });

    return response.data.token;
  } catch (error) {
    console.error('Error getting Paymob payment key:', error);
    throw new Error('فشل الحصول على مفتاح الدفع');
  }
};

// إنشاء رابط الدفع
const createPaymentLink = async (amount, orderId) => {
  try {
    // إنشاء طلب دفع
    const { orderId: paymobOrderId, authToken } = await createPaymentOrder(amount, orderId);

    // الحصول على مفتاح الدفع
    const paymentKey = await getPaymentKey(amount, paymobOrderId, authToken);

    // إنشاء رابط الدفع
    const paymentLink = `https://accept.paymob.com/api/acceptance/iframes/${PAYMOB_IFRAME_ID}?payment_token=${paymentKey}`;

    return {
      paymentLink,
      paymobOrderId
    };
  } catch (error) {
    console.error('Error creating payment link:', error);
    throw new Error('فشل إنشاء رابط الدفع');
  }
};

// التحقق من حالة الدفع عبر Webhook
const verifyPayment = async (transactionId) => {
  try {
    const token = await getAuthToken();

    const response = await axios.get(`${PAYMOB_BASE_URL}/acceptance/transactions/${transactionId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    return response.data;
  } catch (error) {
    console.error('Error verifying payment:', error);
    throw new Error('فشل التحقق من حالة الدفع');
  }
};

module.exports = {
  createPaymentLink,
  verifyPayment
};
