import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const AuthInput = ({ 
  icon: Icon, 
  type = 'text', 
  label, 
  value, 
  onChange, 
  error, 
  required, 
  autoComplete,
  placeholder,
  name,
  disabled
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="relative mb-4 w-full">
      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 ml-1">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      
      <div className="relative group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
          <Icon size={20} />
        </div>
        
        <input
          name={name}
          type={inputType}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          placeholder={placeholder}
          disabled={disabled}
          className={twMerge(
            clsx(
              "w-full bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border-2 border-slate-200/50 dark:border-slate-700/50 rounded-2xl py-3.5 pl-12 pr-12 transition-all outline-none",
              "focus:border-primary focus:ring-4 focus:ring-primary/10",
              error ? "border-red-400 focus:border-red-500 focus:ring-red-100 dark:focus:ring-red-900/20" : "hover:border-slate-300 dark:hover:border-slate-600",
              disabled && "opacity-50 cursor-not-allowed"
            )
          )}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}

        {error && !isPassword && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500">
            <AlertCircle size={20} />
          </div>
        )}
      </div>

      {error && (
        <motion.p 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-red-500 text-xs mt-1.5 ml-2 font-medium"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
};

export default AuthInput;
