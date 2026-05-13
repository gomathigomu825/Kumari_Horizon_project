require('dotenv').config();
const express = require('express');
const http = require('http');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const hpp = require('hpp');
const connectDB = require('./config/database');
const errorHandler = require('./middleware/errorHandler');
const { initSocket } = require('./config/socket');
const apiLimiter = require('./middleware/rateLimit');

// Route files
const auth = require('./routes/auth');
const accommodations = require('./routes/accommodations');
const hotels = require('./routes/hotels');
const places = require('./routes/places');
const bookings = require('./routes/bookings');
const paymentRoutes = require('./routes/payment');
const emergency = require('./routes/emergency');
const tripPlanner = require('./routes/tripPlanner');
const chatbot = require('./routes/chatbot');
const reviews = require('./routes/reviews');
const reports = require('./routes/reports');
const admin = require('./routes/admin');
const chatbotRoutes = require('./routes/chatbot');

// Connect to database
connectDB();

const app = express();
const server = http.createServer(app);

// Initialize Socket.io
initSocket(server);

// Body parser (Increased limit for base64 image uploads)
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Security Middleware
app.use(helmet()); // Set security headers
app.use(cors({
  origin: [process.env.FRONTEND_URL, 'http://localhost:3000', 'http://localhost:5173'].filter(Boolean),
  credentials: true
}));
app.use(mongoSanitize()); // Sanitize data
app.use(xss()); // Prevent XSS attacks
app.use(hpp()); // Prevent HTTP Parameter Pollution
app.use(compression()); // Compress responses

// Rate limiting
app.use('/api/', apiLimiter);

// Mount routers
app.use('/api/auth', auth);
app.use('/api/accommodations', accommodations);
app.use('/api/bookings', bookings);
app.use('/api/payment', paymentRoutes);
app.use('/api/emergency', emergency);
app.use('/api/trip-planner', tripPlanner);
app.use('/api/reviews', reviews);
app.use('/api/reports', reports);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/chatbot', chatbot);
app.use('/api/hotels', hotels);
app.use('/api/places', places);
app.use('/api/admin', admin);

// Static folder (for uploads if any)
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// Root route
app.get('/', (req, res) => {
  res.json({
    name: 'Kumari Horizon API',
    version: '1.0.0',
    status: 'Operational'
  });
});

// Get Razorpay Key - Robust endpoint for frontend
app.get('/api/payment/get-key', (req, res) => {
  const keyId = process.env.RAZORPAY_KEY_ID;
  if (!keyId) {
    return res.status(500).json({ success: false, error: 'Razorpay key not configured' });
  }
  res.json({ success: true, key: keyId, status: 'ok' });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Backend is running' });
});

// Error handler middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n❌ Port ${PORT} is already in use.`);
    console.error(`   Run this to free it: netstat -ano | findstr :${PORT}`);
    console.error(`   Then: taskkill /PID <PID> /F\n`);
    process.exit(1);
  }
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`);
  // Close server & exit process
  // server.close(() => process.exit(1));
});
