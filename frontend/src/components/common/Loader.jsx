import React from 'react';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';

const Loader = ({ fullScreen = true }) => {
  return (
    <div className={`flex flex-col items-center justify-center ${fullScreen ? 'h-screen w-full fixed inset-0 z-[200] bg-white dark:bg-slate-950' : 'h-64'}`}>
      <motion.div
        animate={{ 
          rotate: 360,
          scale: [1, 1.2, 1],
        }}
        transition={{ 
          rotate: { repeat: Infinity, duration: 2, ease: "linear" },
          scale: { repeat: Infinity, duration: 2 }
        }}
        className="text-primary mb-6"
      >
        <Compass size={64} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-[0.2em] text-xs"
      >
        Kumari Horizon
      </motion.div>
    </div>
  );
};

export default Loader;
