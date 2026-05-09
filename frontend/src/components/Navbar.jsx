import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoriteContext';
import { Palmtree, User, LogOut, Menu, X, Heart, Map } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { favorites } = useFavorites();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    closeMenu();
  };

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl">
      <div className="glass-morphism rounded-3xl px-6 py-4 flex justify-between items-center shadow-2xl border border-white/20 dark:border-slate-800/50">
        <Link to="/" className="flex items-center space-x-2" onClick={closeMenu}>
          <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Palmtree className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-black tracking-tighter text-slate-800 dark:text-white uppercase">
            Kumari <span className="text-primary italic">Horizon</span>
          </span>
        </Link>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-10">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/places" className="nav-link">Explore</Link>
          <Link to="/accommodations" className="nav-link">Stays</Link>
          {user && (
            <Link to="/dashboard" className="nav-link">Dashboard</Link>
          )}
        </div>

        <div className="flex items-center space-x-4">
          {/* Favorites Count (Desktop) */}
          <Link to="/favorites" className="relative group p-2 text-slate-500 hover:text-red-500 transition-colors hidden sm:block">
            <Heart size={22} className="group-hover:fill-red-500 transition-all" />
            {favorites.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900">
                {favorites.length}
              </span>
            )}
          </Link>

          {/* User Profile/Auth Button */}
          <div className="hidden sm:flex items-center space-x-4 pl-4 border-l border-slate-200 dark:border-slate-800">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="text-right hidden lg:block">
                  <p className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-widest">{user.name}</p>
                  <p className="text-[10px] font-bold text-slate-400">Explorer Status</p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-accent transition-all"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link 
                to="/login" 
                className="btn-primary py-2.5 px-6 rounded-2xl text-xs font-black uppercase tracking-widest"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={toggleMenu}
            className="md:hidden p-2 text-slate-600 dark:text-slate-300 hover:text-primary transition"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`md:hidden absolute top-full left-0 w-full mt-4 glass-morphism rounded-3xl border border-white/20 dark:border-slate-800/50 transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-screen opacity-100 py-8 shadow-2xl' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="flex flex-col space-y-6 px-8">
          <Link to="/" className="mobile-nav-link" onClick={closeMenu}>Home</Link>
          <Link to="/places" className="mobile-nav-link" onClick={closeMenu}>Explore Places</Link>
          <Link to="/accommodations" className="mobile-nav-link" onClick={closeMenu}>Book Stays</Link>
          {user && <Link to="/dashboard" className="mobile-nav-link" onClick={closeMenu}>Profile Dashboard</Link>}
          <Link to="/favorites" className="mobile-nav-link flex items-center justify-between" onClick={closeMenu}>
            My Wishlist
            <span className="bg-red-500 text-white text-[10px] px-2 py-1 rounded-full">{favorites.length}</span>
          </Link>
          
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
            {user ? (
              <button 
                onClick={handleLogout}
                className="w-full flex items-center justify-center space-x-2 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-black uppercase tracking-widest text-xs"
              >
                <LogOut size={16} />
                <span>Sign Out</span>
              </button>
            ) : (
              <Link 
                to="/login" 
                className="w-full text-center py-4 rounded-2xl bg-primary text-white font-black uppercase tracking-widest text-xs"
                onClick={closeMenu}
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
