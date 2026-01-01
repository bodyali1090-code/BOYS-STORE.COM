const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');
const { createPaymentLink, verifyPayment } = require('./services/paymobService');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB max file size
  },
  fileFilter: function (req, file, cb) {
    // Accept images only
    if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {
      return cb(new Error('Only image files are allowed!'), false);
    }
    cb(null, true);
  }
});

// In-memory database for demo purposes
const orders = [];

// API Routes

// Create a new order
app.post('/api/orders', (req, res) => {
  const { paymentMethod, gameVersion } = req.body;

  if (!paymentMethod || !gameVersion) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const order = {
    id: uuidv4(),
    orderNumber: `GT${Math.floor(Math.random() * 10000) + 1000}`,
    paymentMethod,
    gameVersion,
    paymentStatus: paymentMethod === 'visa' ? 'completed' : 'pending',
    proofUploaded: false,
    email: '',
    password: '',
    createdAt: new Date().toISOString()
  };

  orders.push(order);

  res.status(201).json({
    success: true,
    order
  });
});

// Create Paymob payment link
app.post('/api/payments/paymob', async (req, res) => {
  try {
    const { orderId, gameVersion } = req.body;

    if (!orderId || !gameVersion) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // تحديد السعر حسب نسخة اللعبة
    let amount;
    switch (gameVersion) {
      case 'PS4':
        amount = 150;
        break;
      case 'PS5':
        amount = 200;
        break;
      case 'PS5 Enhanced':
        amount = 250;
        break;
      default:
        amount = 150;
    }

    // إنشاء رابط الدفع عبر Paymob
    const { paymentLink, paymobOrderId } = await createPaymentLink(amount, orderId);

    // تحديث الطلب بمعرّف Paymob
    const order = orders.find(o => o.id === orderId);
    if (order) {
      order.paymobOrderId = paymobOrderId;
      order.paymentStatus = 'pending';
    }

    res.status(200).json({
      success: true,
      paymentLink
    });
  } catch (error) {
    console.error('Error creating Paymob payment:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'فشل إنشاء رابط الدفع'
    });
  }
});

// Paymob Webhook endpoint
app.post('/api/payments/webhook', async (req, res) => {
  try {
    const { obj, type } = req.body;

    // التحقق من أن الرد من Paymob
    if (type === 'TRANSACTION') {
      const { order, success, id: transactionId } = obj;

      // البحث عن الطلب المحلي باستخدام معرّف Paymob
      const localOrder = orders.find(o => o.paymobOrderId === order.id);

      if (localOrder) {
        // تحديث حالة الدفع
        localOrder.paymentStatus = success ? 'SUCCESS' : 'FAILED';
        localOrder.transactionId = transactionId;

        // التحقق من الدفع عبر API للتأكد
        if (success) {
          try {
            const paymentData = await verifyPayment(transactionId);
            // التأكد من أن المبلغ مطابق
            const expectedAmount = localOrder.gameVersion === 'PS4' ? 150 : 
                                 localOrder.gameVersion === 'PS5' ? 200 : 250;

            if (paymentData.amount_cents / 100 !== expectedAmount) {
              localOrder.paymentStatus = 'FAILED';
            }
          } catch (error) {
            console.error('Error verifying payment:', error);
            localOrder.paymentStatus = 'FAILED';
          }
        }
      }
    }

    // إرجاع استجابة نجاح لـ Paymob
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
});

// Process Visa payment (deprecated, replaced with Paymob)
app.post('/api/payments/visa', (req, res) => {
  const { orderId, cardDetails } = req.body;

  if (!orderId || !cardDetails) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Simulate payment processing
  setTimeout(() => {
    const order = orders.find(o => o.id === orderId);
    if (order) {
      order.paymentStatus = 'completed';
      res.status(200).json({
        success: true,
        message: 'Payment processed successfully'
      });
    } else {
      res.status(404).json({ error: 'Order not found' });
    }
  }, 2000);
});

// Upload payment proof
app.post('/api/payments/proof', upload.single('proof'), (req, res) => {
  const { orderId } = req.body;

  if (!orderId || !req.file) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.proofUploaded = true;
    order.proofPath = req.file.path;

    // Simulate manual verification
    setTimeout(() => {
      order.paymentStatus = 'completed';
    }, 5000);

    res.status(200).json({
      success: true,
      message: 'Payment proof uploaded successfully'
    });
  } else {
    res.status(404).json({ error: 'Order not found' });
  }
});

// Update order details
app.put('/api/orders/:id', (req, res) => {
  const { id } = req.params;
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const order = orders.find(o => o.id === id);
  if (order) {
    order.email = email;
    order.password = password;

    res.status(200).json({
      success: true,
      order
    });
  } else {
    res.status(404).json({ error: 'Order not found' });
  }
});

// Get order details
app.get('/api/orders/:id', (req, res) => {
  const { id } = req.params;

  const order = orders.find(o => o.id === id);
  if (order) {
    // Don't return password in response
    const { password, ...orderWithoutPassword } = order;

    res.status(200).json({
      success: true,
      order: orderWithoutPassword
    });
  } else {
    res.status(404).json({ error: 'Order not found' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});