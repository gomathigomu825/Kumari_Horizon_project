import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Loader2, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/auth/AuthLayout';
import AuthInput from '../components/auth/AuthInput';
import AuthDivider from '../components/auth/AuthDivider';
import SocialLoginButtons from '../components/auth/SocialLoginButtons';
import useAuthValidation from '../hooks/useAuthValidation';

const Login = () => {
  const [formData, setFormData] = useState({ 
    email: '', 
    password: '',
    rememberMe: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { login, error: authError } = useAuth();
  const { errors, validateEmail, setErrors, clearError } = useAuthValidation();
  const navigate = useNavigate();

  // Load remembered email
  useEffect(() => {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
      setFormData(prev => ({ ...prev, email: rememberedEmail, rememberMe: true }));
    }
  }, []);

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
    
    // Validate
    const emailError = validateEmail(formData.email);
    if (emailError) {
      setErrors({ email: emailError });
      return;
    }

    setIsSubmitting(true);
    try {
      if (formData.rememberMe) {
        localStorage.setItem('rememberedEmail', formData.email);
      } else {
        localStorage.removeItem('rememberedEmail');
      }

      await login({ email: formData.email, password: formData.password });
      navigate('/dashboard');
    } catch (err) {
      console.error('Login error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout 
      title="Welcome Back" 
      subtitle="Sign in to your Kumari Horizon account to explore the Southern Tip."
    >
      <form onSubmit={handleSubmit} className="space-y-2">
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

        <AuthInput
          name="password"
          label="Password"
          type="password"
          icon={Lock}
          placeholder="••••••••"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          required
          autoComplete="current-password"
        />

        <div className="flex items-center justify-between px-1 mb-6">
          <label className="flex items-center gap-2 cursor-pointer group">
            <div className="relative flex items-center">
              <input 
                type="checkbox" 
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="peer sr-only"
              />
              <div className="w-5 h-5 border-2 border-slate-300 dark:border-slate-700 rounded-md transition-all peer-checked:bg-primary peer-checked:border-primary group-hover:border-primary/50" />
              <svg className="absolute w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 left-[3px] pointer-events-none transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <span className="text-sm font-semibold text-slate-600 dark:text-slate-400 select-none">Remember Me</span>
          </label>
          
          <Link 
            to="/forgot-password" 
            className="text-sm font-bold text-primary hover:text-primary-dark transition-colors"
          >
            Forgot Password?
          </Link>
        </div>

        <motion.button
          whileHover={{ scale: 1.01, translateY: -2 }}
          whileTap={{ scale: 0.98 }}
          disabled={isSubmitting}
          type="submit"
          className="w-full bg-primary text-white font-black py-4 rounded-2xl shadow-xl shadow-primary/25 hover:shadow-primary/40 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group h-[60px]"
        >
          {isSubmitting ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <>
              Sign In
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </>
          )}
        </motion.button>
      </form>

      {/* Demo Credentials Hint */}
      <div className="mt-6 p-4 bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-2xl flex gap-3 items-start animate-pulse-slow">
        <Info className="text-primary flex-shrink-0 mt-0.5" size={18} />
        <div>
          <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Testing Demo</p>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Use <span className="font-bold text-slate-800 dark:text-slate-200">demo@kumari.com</span> / <span className="font-bold text-slate-800 dark:text-slate-200">password123</span>
          </p>
        </div>
      </div>

      <AuthDivider />
      <SocialLoginButtons />

      <p className="mt-10 text-center text-sm font-bold text-slate-500">
        Don't have an account?{' '}
        <Link 
          to="/register" 
          className="text-primary hover:underline underline-offset-4"
        >
          Sign up for free
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
