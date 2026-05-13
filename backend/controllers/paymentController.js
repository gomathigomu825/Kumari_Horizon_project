const crypto = require('crypto');
const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');
const Booking = require('../models/Booking');
const Order = require('../models/Order');
const razorpay = require('../config/razorpay');

// @desc    Create Razorpay Order
// @route   POST /api/payment/create-order
// @access  Private
exports.createOrder = asyncHandler(async (req, res, next) => {
  console.log('=== RAZORPAY INITIALIZATION ===');
  console.log('RAZORPAY_KEY_ID exists?', !!process.env.RAZORPAY_KEY_ID);
  console.log('RAZORPAY_KEY_ID length:', process.env.RAZORPAY_KEY_ID?.length);
  console.log('RAZORPAY_KEY_ID starts with rzp_test?', process.env.RAZORPAY_KEY_ID?.startsWith('rzp_test'));
  console.log('RAZORPAY_KEY_SECRET exists?', !!process.env.RAZORPAY_KEY_SECRET);
  
  const { bookingId } = req.body;

  const booking = await Booking.findById(bookingId);
  if (!booking) {
    console.error('Booking not found for ID:', bookingId);
    return next(new ErrorResponse('Booking not found', 404));
  }

  console.log('Booking found! Total Price:', booking.totalPrice);
  console.log('Amount in paise:', Math.round(booking.totalPrice * 100));

  const options = {
    amount: Math.round(booking.totalPrice * 100), // amount in smallest currency unit (paise)
    currency: 'INR',
    receipt: booking._id.toString(),
  };

  try {
    const order = await razorpay.orders.create(options);
    
    // Update booking with razorpayOrderId
    booking.razorpayOrderId = order.id;
    await booking.save();

    // Create Order in DB
    await Order.create({
      razorpayOrderId: order.id,
      amount: booking.totalPrice,
      currency: 'INR',
      status: 'created',
      bookingId: booking._id,
      userId: req.user.id,
    });

    res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    console.error('❌ Order creation failed:', error);
    
    let errorMessage = 'Payment initialization failed.';
    if (error.statusCode === 401) {
      errorMessage = 'Razorpay authentication failed. Please check your API keys.';
    } else if (error.statusCode === 400) {
      errorMessage = 'Invalid request to Razorpay. Please check amount.';
    } else if (error.error?.description) {
      errorMessage = error.error.description;
    }
    
    return next(new ErrorResponse(errorMessage, 500));
  }
});

const whatsappService = require('../services/whatsappService');

// @desc    Verify Razorpay payment signature
// @route   POST /api/payment/verify
// @access  Private
exports.verifyPayment = asyncHandler(async (req, res, next) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    bookingId
  } = req.body;

  let isAuthentic = false;

  console.log('===== VERIFY PAYMENT DEBUG =====');
  console.log('Body:', req.body);
  console.log('razorpay_order_id:', razorpay_order_id);
  console.log('razorpay_payment_id:', razorpay_payment_id);
  console.log('razorpay_signature:', razorpay_signature);

  // Support strict verification
  if (!process.env.RAZORPAY_KEY_SECRET) {
    console.error('Missing RAZORPAY_KEY_SECRET in backend!');
    return next(new ErrorResponse('Payment verification failed - missing server configuration', 500));
  }

  const body = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET.trim())
    .update(body.toString())
    .digest('hex');
    
  console.log('Expected Signature:', expectedSignature);
  console.log('Received Signature:', razorpay_signature);
  
  isAuthentic = expectedSignature === razorpay_signature;

  if (isAuthentic) {
    console.log('Signature is AUTHENTIC!');
    // 1. Find the booking
    const booking = await Booking.findById(bookingId).populate('user', 'name phone');
    if (!booking) {
      return next(new ErrorResponse('Booking not found', 404));
    }

    if (booking.status === 'confirmed' || booking.paymentStatus === 'paid') {
      return res.status(200).json({
        success: true,
        message: 'Payment already verified previously',
      });
    }

    // 2. Update booking status
    booking.status = 'confirmed';
    booking.paymentStatus = 'paid';
    booking.razorpayPaymentId = razorpay_payment_id;
    await booking.save();

    // 3. Update or Create order record
    const existingOrder = await Order.findOne({ razorpayOrderId: razorpay_order_id });
    if (existingOrder) {
      existingOrder.status = 'paid';
      existingOrder.paymentId = razorpay_payment_id;
      existingOrder.signature = razorpay_signature;
      await existingOrder.save();
    } else {
      await Order.create({
        bookingId: booking._id,
        userId: req.user.id,
        amount: booking.totalPrice,
        razorpayOrderId: razorpay_order_id,
        paymentId: razorpay_payment_id,
        signature: razorpay_signature,
        status: 'paid',
      });
    }

    // 4. Send WhatsApp Notification
    if (booking.whatsappConfirmation) {
      whatsappService.sendWhatsAppConfirmation({
        bookingId: booking._id.toString(),
        guestName: booking.user?.name || 'Guest',
        phone: req.body.phone || '+910000000000', // Assuming phone is passed or available on user
        hotelName: booking.itemName,
        checkIn: new Date(booking.checkIn).toLocaleDateString(),
        checkOut: new Date(booking.checkOut).toLocaleDateString(),
        paymentStatus: 'PAID',
        mapLink: 'https://maps.google.com/?q=' + encodeURIComponent(booking.itemLocation),
        hotelContact: 'See booking details'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Payment verified and booking confirmed',
    });
  } else {
    return next(new ErrorResponse('Payment verification failed', 400));
  }
});

// @desc    Razorpay Webhook handler (for async payment confirmations)
// @route   POST /api/payment/webhook
// @access  Public
exports.paymentWebhook = asyncHandler(async (req, res, next) => {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

  const crypto = require('crypto');
  const shasum = crypto.createHmac('sha256', secret);
  shasum.update(JSON.stringify(req.body));
  const digest = shasum.digest('hex');

  if (digest === req.headers['x-razorpay-signature']) {
    console.log('Webhook signature is valid');
    
    const event = req.body.event;
    
    if (event === 'payment.captured') {
        const paymentPayload = req.body.payload.payment.entity;
        const orderId = paymentPayload.order_id;
        
        // Find booking by order id
        const booking = await Booking.findOne({ razorpayOrderId: orderId });
        
        if (booking && booking.status !== 'confirmed') {
            booking.status = 'confirmed';
            booking.paymentStatus = 'paid';
            booking.razorpayPaymentId = paymentPayload.id;
            await booking.save();
            
            // Update or Create order record
            const existingOrder = await Order.findOne({ razorpayOrderId: orderId });
            if (existingOrder) {
                existingOrder.status = 'paid';
                existingOrder.paymentId = paymentPayload.id;
                await existingOrder.save();
            } else {
                await Order.create({
                    bookingId: booking._id,
                    userId: booking.user,
                    amount: booking.totalPrice,
                    razorpayOrderId: orderId,
                    paymentId: paymentPayload.id,
                    status: 'paid',
                });
            }
        }
    }

    res.status(200).json({ success: true });
  } else {
    res.status(400).json({ success: false });
  }
});

// @desc    Get Razorpay Key ID for frontend
// @route   GET /api/payment/key
// @access  Public
exports.getRazorpayKey = asyncHandler(async (req, res, next) => {
  res.status(200).json({
    success: true,
    key: process.env.RAZORPAY_KEY_ID ? process.env.RAZORPAY_KEY_ID.trim() : null,
  });
});
