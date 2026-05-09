const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  accommodationId: {
    type: mongoose.Schema.ObjectId,
    ref: 'Accommodation',
    required: true,
  },
  checkIn: {
    type: Date,
    required: [true, 'Please add check-in date'],
  },
  checkOut: {
    type: Date,
    required: [true, 'Please add check-out date'],
  },
  guests: {
    type: Number,
    required: [true, 'Please specify guest count'],
    default: 1,
  },
  totalPrice: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending',
  },
  paymentStatus: {
    type: String,
    enum: ['unpaid', 'paid', 'refunded'],
    default: 'unpaid',
  },
  razorpayOrderId: String,
  razorpayPaymentId: String,
}, {
  timestamps: true,
});

module.exports = mongoose.model('Booking', bookingSchema);
