import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass } from 'lucide-react';
import '../../styles/authAnimations.css';

const AuthLayout = ({ children, title, subtitle, showLogo = true }) => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden auth-bg-gradient animate-gradient">
      {/* Animated background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[100px] animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-[480px] z-10"
      >
        <div className="glass-morphism rounded-[2.5rem] shadow-2xl p-8 md:p-12 border border-white/20">
          {showLogo && (
            <div className="flex justify-center mb-8">
              <motion.div 
                whileHover={{ rotate: 45 }}
                className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/30"
              >
                <Compass size={32} />
              </motion.div>
            </div>
          )}
          
          <div className="text-center mb-10">
            <h1 className="text-4xl font-black text-slate-800 dark:text-white mb-3 font-display tracking-tight">
              {title}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              {subtitle}
            </p>
          </div>

          {children}
        </div>
        
        <p className="mt-8 text-center text-white/60 text-sm font-medium">
          &copy; {new Date().getFullYear()} Kumari Horizon. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
};

export default AuthLayout;
