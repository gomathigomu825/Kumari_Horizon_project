import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, CheckCircle2, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import { toast } from 'react-hot-toast';
import AuthLayout from '../components/auth/AuthLayout';
import AuthInput from '../components/auth/AuthInput';
import PasswordStrengthMeter from '../components/auth/PasswordStrengthMeter';
import useAuthValidation from '../hooks/useAuthValidation';
import usePasswordStrength from '../hooks/usePasswordStrength';

const ResetPassword = () => {
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  
  const navigate = useNavigate();
  const { errors, validatePassword, setErrors, clearError } = useAuthValidation();
  const { strength, feedback, color } = usePasswordStrength(formData.password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const passErr = validatePassword(formData.password);
    if (passErr) {
      setErrors({ password: passErr });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrors({ confirmPassword: "Passwords don't match" });
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulating API call
      // await axios.post(`/api/auth/reset-password/${token}`, { password: formData.password });
      
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('Password reset successful! Please login.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to reset password');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!token) {
    return (
      <AuthLayout title="Invalid Link" subtitle="This password reset link is invalid or has expired.">
        <div className="text-center py-6">
           <Link to="/forgot-password" size={20} className="btn-primary w-full">Request new link</Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout 
      title="Secure your account" 
      subtitle="Set a new strong password to regain access to Kumari Horizon."
    >
      <div className="flex justify-center mb-8">
        <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center">
          <ShieldCheck size={32} />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthInput
          name="password"
          label="New Password"
          type="password"
          icon={Lock}
          placeholder="Enter new password"
          value={formData.password}
          onChange={(e) => {
            setFormData({...formData, password: e.target.value});
            if (errors.password) clearError('password');
          }}
          error={errors.password}
          required
        />

        <PasswordStrengthMeter strength={strength} feedback={feedback} color={color} />

        <AuthInput
          name="confirmPassword"
          label="Confirm New Password"
          type="password"
          icon={CheckCircle2}
          placeholder="Repeat new password"
          value={formData.confirmPassword}
          onChange={(e) => {
            setFormData({...formData, confirmPassword: e.target.value});
            if (errors.confirmPassword) clearError('confirmPassword');
          }}
          error={errors.confirmPassword}
          required
        />

        <motion.button
          whileHover={{ scale: 1.01, translateY: -2 }}
          whileTap={{ scale: 0.98 }}
          disabled={isSubmitting || strength < 3}
          type="submit"
          className="w-full bg-primary text-white font-black py-4 rounded-2xl shadow-xl shadow-primary/25 hover:shadow-primary/40 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group h-[60px] mt-8"
        >
          {isSubmitting ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <>
              Update Password
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </>
          )}
        </motion.button>
      </form>
    </AuthLayout>
  );
};

export default ResetPassword;
