import React from 'react';

const AuthDivider = () => {
  return (
    <div className="relative my-8">
      <div className="absolute inset-0 flex items-center">
        <span className="w-full border-t border-slate-200 dark:border-slate-700"></span>
      </div>
      <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold">
        <span className="bg-white/10 dark:bg-slate-900/10 backdrop-blur-xl px-4 text-slate-400">Or continue with</span>
      </div>
    </div>
  );
};

export default AuthDivider;
