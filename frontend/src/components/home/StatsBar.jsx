import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Map, Home, Users, HeartHandshake } from 'lucide-react';

const AnimatedCounter = ({ from, to, duration = 2 }) => {
  const [count, setCount] = useState(from);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        setCount(Math.floor(progress * (to - from) + from));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          setCount(to);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
};

const StatsBar = () => {
  const stats = [
    { icon: Map, value: 50, suffix: '+', label: 'Places to Explore', color: 'text-primary' },
    { icon: Home, value: 100, suffix: '+', label: 'Tribal Homestays', color: 'text-secondary' },
    { icon: Users, value: 10000, suffix: '+', label: 'Happy Travelers', color: 'text-accent' },
    { icon: HeartHandshake, value: 24, suffix: '/7', label: 'Emergency Support', color: 'text-rose-500' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-30">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="glass p-8 md:p-12 rounded-[2rem] shadow-2xl backdrop-blur-xl border border-white/40 dark:border-slate-800/60 bg-white/70 dark:bg-slate-900/70"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-slate-200 dark:divide-slate-800">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
              className="flex flex-col items-center text-center px-4 group"
            >
              <div className={`p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 mb-4 group-hover:-translate-y-2 transition-transform duration-300 ${stat.color}`}>
                <stat.icon size={32} />
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-slate-800 dark:text-white flex items-center justify-center font-playfair">
                <AnimatedCounter from={0} to={stat.value} />
                <span className={stat.color}>{stat.suffix}</span>
              </h3>
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-2">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default StatsBar;
