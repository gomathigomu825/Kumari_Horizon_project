const express = require('express');
const {
  verifyPayment,
  paymentWebhook,
} = require('../controllers/paymentController');

const router = express.Router();

const { protect } = require('../middleware/auth');

router.post('/verify', protect, verifyPayment);
router.post('/webhook', paymentWebhook);

module.exports = router;
