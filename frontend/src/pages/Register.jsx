import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Lock, CheckCircle2, ArrowRight, Loader2, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/auth/AuthLayout';
import AuthInput from '../components/auth/AuthInput';
import AuthDivider from '../components/auth/AuthDivider';
import SocialLoginButtons from '../components/auth/SocialLoginButtons';
import PasswordStrengthMeter from '../components/auth/PasswordStrengthMeter';
import useAuthValidation from '../hooks/useAuthValidation';
import usePasswordStrength from '../hooks/usePasswordStrength';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    termsAccepted: false,
    newsletter: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { register } = useAuth();
  const { 
    errors, 
    validateEmail, 
    validatePassword, 
    validateName, 
    validatePhone, 
    setErrors, 
    clearError,
    isValidating
  } = useAuthValidation();
  
  const { strength, feedback, color } = usePasswordStrength(formData.password);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) clearError(name);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Complex validation
    const newErrors = {};
    const nameErr = validateName(formData.name);
    const emailErr = validateEmail(formData.email);
    const phoneErr = validatePhone(formData.phone);
    const passErr = validatePassword(formData.password);
    
    if (nameErr) newErrors.name = nameErr;
    if (emailErr) newErrors.email = emailErr;
    if (phoneErr) newErrors.phone = phoneErr;
    if (passErr) newErrors.password = passErr;
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords don't match";
    }
    if (!formData.termsAccepted) {
      newErrors.terms = "You must accept terms";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await register({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        newsletterOptIn: formData.newsletter
      });
      navigate('/dashboard');
    } catch (err) {
      console.error('Registration failed:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = formData.name && formData.email && formData.phone && 
                      formData.password && formData.confirmPassword && 
                      formData.termsAccepted && strength >= 3 && 
                      !Object.keys(errors).length;

  return (
    <AuthLayout 
      title="Join the Horizon" 
      subtitle="Experience the southern tip with personalized travel support."
    >
      <form onSubmit={handleSubmit} className="space-y-1">
        <AuthInput
          name="name"
          label="Full Name"
          icon={User}
          placeholder="e.g. John Doe"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          required
        />

        <AuthInput
          name="email"
          label="Email Address"
          type="email"
          icon={Mail}
          placeholder="yourname@example.com"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          required
        />

        <div className="relative">
          <AuthInput
            name="phone"
            label="Phone Number"
            type="tel"
            icon={Phone}
            placeholder="99887 76655"
            value={formData.phone}
            onChange={handleChange}
            error={errors.phone}
            required
          />
          <div className="absolute left-[44px] top-[43px] flex items-center group cursor-pointer z-20">
             <span className="text-slate-400 font-bold text-sm">+91</span>
             <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 mx-2" />
          </div>
          {/* Shift text to make room for country code */}
          <style>{`input[name="phone"] { padding-left: 100px; }`}</style>
        </div>

        <AuthInput
          name="password"
          label="Password"
          type="password"
          icon={Lock}
          placeholder="Choose a strong password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          required
        />

        <PasswordStrengthMeter strength={strength} feedback={feedback} color={color} />

        <AuthInput
          name="confirmPassword"
          label="Confirm Password"
          type="password"
          icon={CheckCircle2}
          placeholder="Repeat password"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          required
        />

        {/* T&C Checkbox */}
        <div className="mt-4 px-1 space-y-3">
          <label className="flex items-start gap-3 cursor-pointer group">
            <div className="relative flex items-center mt-0.5">
              <input 
                type="checkbox" 
                name="termsAccepted"
                checked={formData.termsAccepted}
                onChange={handleChange}
                className="peer sr-only"
              />
              <div className="w-5 h-5 border-2 border-slate-300 dark:border-slate-700 rounded-md transition-all peer-checked:bg-secondary peer-checked:border-secondary group-hover:border-secondary/50" />
              <svg className="absolute w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 left-[3px] pointer-events-none transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <span className="text-[13px] font-medium text-slate-500 dark:text-slate-400 select-none">
              I agree to the <Link to="/terms" className="text-secondary font-bold hover:underline">Terms of Service</Link> and <Link to="/privacy" className="text-secondary font-bold hover:underline">Privacy Policy</Link>.
            </span>
          </label>

          <label className="flex items-start gap-3 cursor-pointer group">
            <div className="relative flex items-center mt-0.5">
              <input 
                type="checkbox" 
                name="newsletter"
                checked={formData.newsletter}
                onChange={handleChange}
                className="peer sr-only"
              />
              <div className="w-5 h-5 border-2 border-slate-300 dark:border-slate-700 rounded-md transition-all peer-checked:bg-primary peer-checked:border-primary group-hover:border-primary/50" />
              <svg className="absolute w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 left-[3px] pointer-events-none transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <span className="text-[13px] font-medium text-slate-500 dark:text-slate-400 select-none">
              Send me travel inspiration and exclusive Kumari Horizon deals.
            </span>
          </label>
        </div>

        {errors.terms && (
          <p className="text-red-500 text-[10px] uppercase tracking-widest font-black mt-2 ml-1 animate-pulse">{errors.terms}</p>
        )}

        <motion.button
          whileHover={isFormValid ? { scale: 1.01, translateY: -2 } : {}}
          whileTap={isFormValid ? { scale: 0.98 } : {}}
          disabled={isSubmitting || !isFormValid}
          type="submit"
          className="w-full bg-secondary text-white font-black py-4 rounded-2xl shadow-xl shadow-secondary/25 hover:shadow-secondary/40 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group h-[60px] mt-8"
        >
          {isSubmitting ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <>
              Explore Tomorrow
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </>
          )}
        </motion.button>
      </form>

      <AuthDivider />
      <SocialLoginButtons />

      <p className="mt-10 text-center text-sm font-bold text-slate-500">
        Already have an account?{' '}
        <Link 
          to="/login" 
          className="text-secondary hover:underline underline-offset-4"
        >
          Sign In
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Register;
