import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, User, Settings, ShieldAlert, 
  MapPin, LogOut, ChevronRight, Star, Clock 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';
import MyBookings from '../components/dashboard/MyBookings';
import Loader from '../components/common/Loader';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { bookings, loading, fetchMyBookings } = useBooking();
  const [activeTab, setActiveTab] = useState('bookings');

  useEffect(() => {
    fetchMyBookings();
    window.scrollTo(0, 0);
  }, []);

  const tabs = [
    { id: 'bookings', name: 'My Bookings', icon: Calendar },
    { id: 'profile', name: 'Profile Settings', icon: User },
    // { id: 'admin', name: 'Admin Hub', icon: ShieldAlert, show: user?.role === 'admin' },
  ];

  if (loading) return <Loader />;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-32 pb-20 bg-slate-50 dark:bg-slate-950 px-6"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:row gap-12">
        {/* Sidebar */}
        <aside className="w-full lg:w-80 space-y-8">
          <div className="glass p-8 rounded-[3rem] text-center space-y-4">
            <div className="relative group mx-auto w-24 h-24">
              <img src={user?.avatar} alt={user?.name} className="w-full h-full rounded-3xl object-cover shadow-xl border-4 border-white" />
              <div className="absolute inset-0 bg-primary/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">{user?.name}</h2>
              <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">{user?.role} Account</p>
            </div>
          </div>

          <nav className="glass p-4 rounded-[2.5rem] space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all font-bold text-sm ${
                  activeTab === tab.id 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <tab.icon size={18} />
                  <span>{tab.name}</span>
                </div>
                <ChevronRight size={16} className={activeTab === tab.id ? 'opacity-100' : 'opacity-0'} />
              </button>
            ))}
            <button 
              onClick={logout}
              className="w-full flex items-center gap-3 p-4 rounded-2xl text-secondary hover:bg-secondary/5 transition-all font-bold text-sm mt-4 border-t border-slate-100 dark:border-slate-800"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 space-y-10">
          <div className="space-y-4">
            <h1 className="text-5xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">
              Account <span className="text-primary">Dashboard</span>
            </h1>
            <p className="text-slate-500 font-medium">Manage your verified trips and profile information.</p>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'bookings' && (
              <motion.div
                key="bookings"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <MyBookings bookings={bookings} />
              </motion.div>
            )}

            {activeTab === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass p-12 rounded-[3.5rem] space-y-8"
              >
                <h3 className="text-2xl font-black uppercase tracking-tighter text-slate-800 dark:text-white">Profile Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-2">
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Full Name</p>
                     <p className="font-bold text-slate-700 dark:text-slate-200">{user?.name}</p>
                   </div>
                   <div className="space-y-2">
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email Address</p>
                     <p className="font-bold text-slate-700 dark:text-slate-200">{user?.email}</p>
                   </div>
                   <div className="space-y-2">
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone Number</p>
                     <p className="font-bold text-slate-700 dark:text-slate-200">+91 {user?.phone || 'Not Set'}</p>
                   </div>
                </div>
                <button className="btn-primary py-4 px-10 rounded-2xl inline-flex">Edit Profile</button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </motion.div>
  );
};

export default Dashboard;
