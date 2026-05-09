import React from 'react';
import { motion } from 'framer-motion';

const PasswordStrengthMeter = ({ strength, feedback, color }) => {
  return (
    <div className="mt-2 mb-4 px-1">
      <div className="flex justify-between items-center mb-2">
        <span className="text-[10px] uppercase tracking-widest font-black text-slate-400">Password Strength</span>
        <span className={`text-[10px] font-bold uppercase tracking-tight ${feedback.includes('Strong') ? 'text-green-500' : feedback.includes('Medium') ? 'text-yellow-500' : 'text-red-500'}`}>
          {feedback || 'Required'}
        </span>
      </div>
      <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex gap-1">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: i < strength ? 1 : 0 }}
            className={`h-full flex-1 rounded-full ${i < strength ? color : 'bg-transparent'} transition-colors duration-500`}
            style={{ originX: 0 }}
          />
        ))}
      </div>
    </div>
  );
};

export default PasswordStrengthMeter;
