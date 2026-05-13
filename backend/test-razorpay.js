require('dotenv').config();
const Razorpay = require('razorpay');

console.log('🔧 TESTING RAZORPAY CONNECTION');
console.log('================================');
console.log('Key ID:', process.env.RAZORPAY_KEY_ID);
console.log('Key Secret length:', process.env.RAZORPAY_KEY_SECRET?.length);
console.log('');

if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
  console.error('❌ ERROR: Keys missing in .env file');
  process.exit(1);
}

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID.trim(),
  key_secret: process.env.RAZORPAY_KEY_SECRET.trim()
});

async function test() {
  try {
    console.log('📝 Creating test order of ₹100...');
    const order = await razorpay.orders.create({
      amount: 10000,
      currency: 'INR',
      receipt: 'test_' + Date.now()
    });
    console.log('✅ SUCCESS! Order created:', order.id);
    console.log('✅ Your Razorpay keys are WORKING!');
  } catch (error) {
    console.error('❌ FAILED!');
    console.error('Error code:', error.statusCode);
    console.error('Error message:', error.error?.description || error.message);
    console.error('');
    console.log('🔧 TROUBLESHOOTING:');
    console.log('1. Make sure Test Mode is ON in Razorpay dashboard');
    console.log('2. Key ID should start with "rzp_test_"');
    console.log('3. Key Secret should be 32 characters');
    console.log('4. Restart backend after updating .env');
  }
}

test();
