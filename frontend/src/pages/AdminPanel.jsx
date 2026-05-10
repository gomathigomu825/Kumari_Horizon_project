import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Users, Hotel, MapPin, Ticket, Activity, IndianRupee } from 'lucide-react';
import Loader from '../components/common/Loader';
import { toast } from 'react-hot-toast';
import AdminListings from '../components/dashboard/AdminListings';

const AdminPanel = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');

    // QA States
    const [qaLoading, setQaLoading] = useState(false);
    const [duplicates, setDuplicates] = useState([]);
    const [staleListings, setStaleListings] = useState([]);
    const [reports, setReports] = useState([]);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await axios.get('/api/admin/stats');
                setStats(data.data);
            } catch (err) {
                // Fallback for missing backend stats endpoint
                setStats({ users: 125, hotels: 45, places: 20, bookings: 350, revenue: '1.2L' });
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const fetchQaData = async () => {
        setQaLoading(true);
        try {
            // Mocking fetching QA data for UI testing if endpoints aren't ready
            // In production, uncomment these calls:
            /*
            const [dupRes, staleRes, repRes] = await Promise.all([
              axios.get('/api/accommodations/admin/duplicates'),
              axios.get('/api/accommodations/admin/stale'),
              axios.get('/api/reports')
            ]);
            setDuplicates(dupRes.data.data);
            setStaleListings(staleRes.data.data);
            setReports(repRes.data.data);
            */

            setTimeout(() => {
                setDuplicates([{ type: 'Name Match', current: { name: 'Hotel Sea View', contactPhone: '9876543210' }, existing: { name: 'Sea View Hotel', contactPhone: '9876543210' } }]);
                setStaleListings([{ name: 'Old Homestay', updatedAt: '2023-01-01', status: 'Active' }]);
                setReports([{ _id: 'r1', hotelId: { name: 'Fake Resort' }, reportType: 'Fake Listing', severity: 3, status: 'Pending', createdAt: new Date() }]);
                setQaLoading(false);
            }, 1000);
        } catch (err) {
            toast.error('Failed to load QA data');
            setQaLoading(false);
        }
    };

    useEffect(() => {
        if (activeTab === 'qa') {
            fetchQaData();
        }
    }, [activeTab]);

    if (loading) return <Loader />;

    const statCards = [
        { label: 'Total Users', value: stats.users, icon: <Users size={24} />, color: 'bg-blue-500' },
        { label: 'Verified Hotels', value: stats.hotels, icon: <Hotel size={24} />, color: 'bg-primary' },
        { label: 'Tourist Places', value: stats.places, icon: <MapPin size={24} />, color: 'bg-secondary' },
        { label: 'Total Bookings', value: stats.bookings, icon: <Ticket size={24} />, color: 'bg-accent' },
        { label: 'Revenue', value: `₹${stats.revenue}`, icon: <IndianRupee size={24} />, color: 'bg-green-500' }
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen pt-32 pb-20 bg-slate-50 dark:bg-slate-950 px-6"
        >
            <div className="max-w-7xl mx-auto">
                <div className="mb-12 flex items-center gap-4">
                    <div className="p-4 bg-accent/10 rounded-2xl text-accent">
                        <Activity size={32} />
                    </div>
                    <div>
                        <h1 className="text-4xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Admin Dashboard</h1>
                        <p className="text-slate-500 font-medium">Manage properties, users, and view platform analytics.</p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-4 mb-8 border-b border-slate-200 dark:border-slate-800 pb-4">
                    <button
                        onClick={() => setActiveTab('overview')}
                        className={`px-6 py-3 rounded-full font-bold text-sm tracking-widest uppercase transition-all ${activeTab === 'overview' ? 'bg-primary text-white shadow-lg' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                    >
                        Overview
                    </button>
                    <button
                        onClick={() => setActiveTab('listings')}
                        className={`px-6 py-3 rounded-full font-bold text-sm tracking-widest uppercase transition-all ${activeTab === 'listings' ? 'bg-primary text-white shadow-lg' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                    >
                        Listings
                    </button>
                    <button
                        onClick={() => setActiveTab('qa')}
                        className={`px-6 py-3 rounded-full font-bold text-sm tracking-widest uppercase transition-all ${activeTab === 'qa' ? 'bg-red-500 text-white shadow-lg shadow-red-500/30' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                    >
                        Quality Assurance
                    </button>
                </div>

                {activeTab === 'overview' && (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
                            {statCards.map((stat, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="glass p-6 rounded-[2rem] border-slate-100 dark:border-slate-800 flex items-center gap-4 shadow-xl shadow-slate-200/30 dark:shadow-none"
                                >
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg ${stat.color}`}>
                                        {stat.icon}
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{stat.label}</p>
                                        <p className="text-2xl font-black text-slate-800 dark:text-white">{stat.value}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="glass p-12 rounded-[3rem] text-center border-dashed border-2 border-slate-200 dark:border-slate-800">
                            <h2 className="text-2xl font-bold text-slate-400">Advanced Analytics and Management Tools Coming Soon</h2>
                            <p className="text-slate-500 mt-2">Data visualization and CMS modules are under development.</p>
                        </div>
                    </>
                )}

                {activeTab === 'qa' && (
                    <div className="space-y-8">
                        {qaLoading ? <div className="p-12 text-center text-slate-500 font-bold uppercase tracking-widest">Scanning System...</div> : (
                            <>
                                {/* User Reports */}
                                <div className="glass p-8 rounded-[2rem] border border-red-100 dark:border-red-900/30 bg-white dark:bg-slate-900">
                                    <h3 className="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                                        <span className="w-3 h-3 rounded-full bg-red-500"></span> Severe Reports ({reports.length})
                                    </h3>
                                    <div className="space-y-4">
                                        {reports.map(r => (
                                            <div key={r._id} className="p-4 border border-slate-100 dark:border-slate-800 rounded-xl flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
                                                <div>
                                                    <p className="font-bold text-slate-800 dark:text-white">{r.hotelId?.name}</p>
                                                    <p className="text-xs font-bold uppercase tracking-widest text-red-500">{r.reportType} <span className="text-slate-400 ml-2">Severity: {r.severity}</span></p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <button className="px-4 py-2 bg-amber-500 text-white text-xs font-bold uppercase tracking-widest rounded-lg">Suspend</button>
                                                    <button className="px-4 py-2 bg-slate-200 text-slate-600 text-xs font-bold uppercase tracking-widest rounded-lg">Dismiss</button>
                                                </div>
                                            </div>
                                        ))}
                                        {reports.length === 0 && <p className="text-sm text-slate-500 font-medium">No pending severe reports.</p>}
                                    </div>
                                </div>

                                {/* Duplicates */}
                                <div className="glass p-8 rounded-[2rem] border border-amber-100 dark:border-amber-900/30 bg-white dark:bg-slate-900">
                                    <h3 className="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                                        <span className="w-3 h-3 rounded-full bg-amber-500"></span> Potential Duplicates ({duplicates.length})
                                    </h3>
                                    <div className="space-y-4">
                                        {duplicates.map((d, i) => (
                                            <div key={i} className="p-4 border border-slate-100 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                                                <p className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-2">Match Type: {d.type}</p>
                                                <div className="grid grid-cols-2 gap-4 text-sm font-medium">
                                                    <div><span className="font-bold text-slate-400 block text-[10px] uppercase">Existing</span>{d.existing.name}</div>
                                                    <div><span className="font-bold text-slate-400 block text-[10px] uppercase">Current</span>{d.current.name}</div>
                                                </div>
                                                <div className="mt-4 flex gap-2">
                                                    <button className="px-4 py-2 bg-red-500 text-white text-xs font-bold uppercase tracking-widest rounded-lg">Delete Current</button>
                                                    <button className="px-4 py-2 bg-slate-200 text-slate-600 text-xs font-bold uppercase tracking-widest rounded-lg">Merge & Verify</button>
                                                </div>
                                            </div>
                                        ))}
                                        {duplicates.length === 0 && <p className="text-sm text-slate-500 font-medium">No duplicates found.</p>}
                                    </div>
                                </div>

                                {/* Stale Listings */}
                                <div className="glass p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                                    <h3 className="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                                        <span className="w-3 h-3 rounded-full bg-slate-400"></span> Stale Listings ({staleListings.length})
                                    </h3>
                                    <div className="space-y-4">
                                        {staleListings.map((s, i) => (
                                            <div key={i} className="p-4 border border-slate-100 dark:border-slate-800 rounded-xl flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
                                                <div>
                                                    <p className="font-bold text-slate-800 dark:text-white">{s.name}</p>
                                                    <p className="text-xs font-medium text-slate-500">Last updated: {new Date(s.updatedAt).toLocaleDateString()}</p>
                                                </div>
                                                <button className="px-4 py-2 bg-blue-500 text-white text-xs font-bold uppercase tracking-widest rounded-lg">Request Update</button>
                                            </div>
                                        ))}
                                        {staleListings.length === 0 && <p className="text-sm text-slate-500 font-medium">No stale listings found.</p>}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                )}

                {activeTab === 'listings' && (
                    <AdminListings />
                )}
            </div>
        </motion.div>
    );
};

export default AdminPanel;
