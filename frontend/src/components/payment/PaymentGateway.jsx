import { toast } from 'react-hot-toast';
import axios from 'axios';

// Utility to load script dynamically
const loadRazorpayScript = () => {
    return new Promise((resolve) => {
        if (window.Razorpay) {
            resolve(true);
            return;
        }
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
};

/**
 * Utility to initialize Razorpay payment modal
 */
export const initializePayment = async ({
    booking,
    user,
    onSuccess,
    onDismiss
}) => {
    const res = await loadRazorpayScript();

    if (!res) {
        toast.error('Razorpay SDK failed to load. Are you online?');
        onDismiss && onDismiss();
        return;
    }

    try {
        // 1. Fetch Razorpay Key
        const keyRes = await axios.get('/api/payment/key');
        const razorpayKey = keyRes.data.key;

        if (!razorpayKey) {
            toast.error('Payment gateway configuration missing. Please try again later.');
            onDismiss && onDismiss();
            return;
        }

        // 2. Create Razorpay Order
        const orderRes = await axios.post('/api/payment/create-order', {
            bookingId: booking._id
        });

        const order = orderRes.data.order;

        // 3. Open Razorpay Modal
        const options = {
            key: razorpayKey,
            amount: order.amount,
            currency: order.currency,
            name: "Kumari Horizon",
            description: `Accommodation Booking`,
            image: "/logo.svg", // Use your logo path
            order_id: order.id,
            handler: async (response) => {
                try {
                    const verifyRes = await axios.post('/api/payment/verify', {
                        ...response,
                        bookingId: booking._id,
                    });
                    if (verifyRes.data.success) {
                        toast.success('Payment Successful! Booking Confirmed.');
                        onSuccess && onSuccess(booking._id);
                    }
                } catch (err) {
                    toast.error('Payment verification failed');
                }
            },
            modal: {
                ondismiss: function () {
                    onDismiss && onDismiss();
                }
            },
            prefill: {
                name: user?.name || 'Guest',
                email: user?.email || 'guest@example.com',
                contact: user?.phone || '9999999999',
            },
            theme: {
                color: "#F97316", // User requested orange color
            },
        };

        const rzp = new window.Razorpay(options);

        rzp.on('payment.failed', function (response) {
            toast.error(`Payment Failed: ${response.error.description}`);
            onDismiss && onDismiss();
        });

        rzp.open();

    } catch (err) {
        console.error(err);
        toast.error(err.response?.data?.error || err.response?.data?.message || 'Failed to initialize payment');
        onDismiss && onDismiss();
    }
};
