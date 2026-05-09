import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, User, LogOut, Compass, Map, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Stays', path: '/accommodations' },
    { name: 'Places', path: '/places' },
    { name: 'Trip Planner', path: '/planner' },
    { name: 'Culture', path: '/culture' },
    { name: 'Emergency', path: '/emergency' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
      scrolled ? 'glass py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary group-hover:bg-secondary transition-colors rounded-xl flex items-center justify-center text-white shadow-lg">
            <Compass size={24} />
          </div>
          <span className="text-2xl font-black tracking-tighter text-slate-800 dark:text-white">
            Kumari <span className="text-secondary">Horizon</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link text-sm uppercase tracking-widest font-bold ${
                location.pathname === link.path ? 'text-primary' : ''
              }`}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div layoutId="navUnderline" className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary" />
              )}
            </Link>
          ))}
          
          <button onClick={toggleTheme} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/dashboard" className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1.5 px-4 rounded-full hover:shadow-md transition">
                <User size={18} className="text-primary" />
                <span className="text-sm font-bold">{user.name.split(' ')[0]}</span>
              </Link>
              <button onClick={logout} className="text-slate-400 hover:text-secondary transition-colors">
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn-primary py-2 px-6 shadow-blue-200">
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full w-full glass p-6 md:hidden flex flex-col gap-4 shadow-2xl"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-lg font-bold p-2 text-slate-700 dark:text-slate-200"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="border-t border-slate-200 dark:border-slate-700 pt-4 flex justify-between items-center">
              <button onClick={toggleTheme} className="flex items-center gap-2 font-bold uppercase text-xs tracking-widest">
                {darkMode ? <><Sun size={18} /> Light Mode</> : <><Moon size={18} /> Dark Mode</>}
              </button>
              {user ? (
                <button onClick={logout} className="text-secondary font-bold uppercase text-xs tracking-widest">Logout</button>
              ) : (
                <Link to="/login" className="btn-primary py-2 px-6">Sign In</Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
