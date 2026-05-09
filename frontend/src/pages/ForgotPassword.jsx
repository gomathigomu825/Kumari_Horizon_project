import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowLeft, Send, CheckCircle2, Loader2, RefreshCcw } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import AuthInput from '../components/auth/AuthInput';
import useAuthValidation from '../hooks/useAuthValidation';
import axios from 'axios';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const { errors, validateEmail, setErrors, clearError } = useAuthValidation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const emailError = validateEmail(email);
    if (emailError) {
      setErrors({ email: emailError });
      return;
    }

    setIsSubmitting(true);
    try {
      // In a real app:
      // await axios.post('/api/auth/forgot-password', { email });
      
      // Simulating API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsSubmitted(true);
    } catch (err) {
      setErrors({ email: err.response?.data?.error || 'Something went wrong. Try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout 
      title="Lost your way?" 
      subtitle="Don't worry, it happens to the best travelers. We'll help you get back on track."
      showLogo={false}
    >
      <div className="flex justify-center mb-8">
        <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center animate-bounce-slow">
          <RefreshCcw size={32} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.div
            key="forgot-form"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <AuthInput
                name="email"
                label="Registered Email"
                type="email"
                icon={Mail}
                placeholder="yours@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) clearError('email');
                }}
                error={errors.email}
                required
              />

              <motion.button
                whileHover={{ scale: 1.01, translateY: -2 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
                type="submit"
                className="w-full bg-accent text-white font-black py-4 rounded-2xl shadow-xl shadow-accent/25 hover:shadow-accent/40 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group h-[60px]"
              >
                {isSubmitting ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <>
                    Send Reset Link
                    <Send className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success-message"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-6"
          >
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center">
                <CheckCircle2 size={48} />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-3">Check your inbox!</h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
              We've sent a password reset link to <br/>
              <span className="font-bold text-slate-800 dark:text-slate-200">{email}</span>
            </p>
            <button 
              onClick={() => setIsSubmitted(false)}
              className="text-accent font-bold hover:underline underline-offset-4"
            >
              Didn't receive it? Try again
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-10 pt-6 border-t border-slate-100 dark:border-slate-800">
        <Link 
          to="/login" 
          className="flex items-center justify-center gap-2 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors font-bold text-sm"
        >
          <ArrowLeft size={16} />
          Back to Login
        </Link>
      </div>
    </AuthLayout>
  );
};

export default ForgotPassword;
