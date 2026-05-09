import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const Modal = ({ isOpen, onClose, title, children, size = "max-w-lg" }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={`relative flex flex-col max-h-[90vh] w-full ${size} bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800`}
          >
            <div className={`shrink-0 ${title ? "p-8 pb-6" : "p-0"}`}>
              {title && (
                <div className="flex justify-between items-center mb-6 p-8 pb-0">
                  <h3 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">{title}</h3>
                  <button 
                    onClick={onClose}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>
              )}
              {!title && (
                <button 
                  onClick={onClose}
                  className="absolute top-6 right-6 z-[200] p-3 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-all shadow-xl"
                >
                  <X size={24} />
                </button>
              )}
            </div>
            <div className="overflow-y-auto p-0 flex-1">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
