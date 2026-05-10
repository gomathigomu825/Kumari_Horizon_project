import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Search, Edit2, Trash2, Save, X, Eye, EyeOff, MapPin, CheckCircle2, AlertTriangle, Filter, Star, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminListings = () => {
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    // Edit State
    const [editingStay, setEditingStay] = useState(null);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        fetchListings();
    }, []);

    const fetchListings = async () => {
        setLoading(true);
        try {
            // Using existing API endpoint. No limit to fetch all for the grid.
            const { data } = await axios.get('/api/accommodations?limit=1000');
            setListings(data.data);
        } catch (error) {
            toast.error('Failed to load listings');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleArchive = async (id) => {
        if (!window.confirm("Are you sure you want to archive this listing? It will be hidden from users.")) return;
        try {
            await axios.put(`/api/accommodations/${id}`, { status: 'Suspended' });
            toast.success('Listing archived');
            fetchListings();
        } catch (error) {
            toast.error('Failed to archive listing');
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            // Clean up coordinates
            const lat = parseFloat(editingStay.location.coordinates[1] || editingStay.location.coordinates.lat);
            const lng = parseFloat(editingStay.location.coordinates[0] || editingStay.location.coordinates.lng);

            const updatedData = {
                ...editingStay,
                location: {
                    ...editingStay.location,
                    type: 'Point',
                    coordinates: [lng, lat]
                }
            };

            await axios.put(`/api/accommodations/${editingStay._id}`, updatedData);
            toast.success('Listing updated successfully');
            setEditingStay(null);
            fetchListings();
        } catch (error) {
            toast.error('Failed to update listing');
            console.error(error);
        } finally {
            setIsSaving(false);
        }
    };

    const filteredListings = listings.filter(stay => {
        const matchesSearch = stay.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (stay.location?.address || '').toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'All' || stay.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="space-y-6">
            {/* Top Bar: Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                <div className="relative w-full md:w-96">
                    <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search listings by name or address..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary outline-none font-medium text-sm text-slate-700 dark:text-slate-300"
                    />
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <Filter size={18} className="text-slate-400" />
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="bg-slate-50 dark:bg-slate-800 border-none py-3 px-4 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-300 outline-none w-full md:w-48 cursor-pointer focus:ring-2 focus:ring-primary"
                    >
                        <option value="All">All Statuses</option>
                        <option value="Active">Active</option>
                        <option value="Temporarily Closed">Temporarily Closed</option>
                        <option value="Suspended">Suspended (Archived)</option>
                        <option value="Under Review">Under Review</option>
                    </select>
                </div>
            </div>

            {/* Data Grid */}
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase font-black tracking-widest text-slate-400">
                                <th className="p-4 pl-6">Property</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Contact</th>
                                <th className="p-4">Metrics</th>
                                <th className="p-4 text-right pr-6">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="p-10 text-center text-slate-400 font-bold">
                                        <div className="animate-pulse space-y-4">
                                            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/4 mx-auto"></div>
                                            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2 mx-auto"></div>
                                        </div>
                                    </td>
                                </tr>
                            ) : filteredListings.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="p-10 text-center">
                                        <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                                            <Search size={24} />
                                        </div>
                                        <p className="font-bold text-slate-600 dark:text-slate-400">No listings found</p>
                                    </td>
                                </tr>
                            ) : (
                                filteredListings.map(stay => (
                                    <tr key={stay._id} className="border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                                        <td className="p-4 pl-6">
                                            <div className="flex items-center gap-4">
                                                <img
                                                    src={stay.images?.[0] || 'https://via.placeholder.com/150'}
                                                    alt={stay.name}
                                                    className="w-12 h-12 rounded-xl object-cover shadow-sm"
                                                />
                                                <div>
                                                    <p className="font-black text-slate-800 dark:text-white flex items-center gap-2">
                                                        {stay.name}
                                                        {stay.urgencyMetrics?.bestSeller && <Star size={12} className="text-yellow-500 fill-yellow-500" />}
                                                    </p>
                                                    <p className="text-xs font-medium text-slate-500 line-clamp-1 max-w-[200px]">{stay.location?.address}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${stay.status === 'Active' ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400' :
                                                    stay.status === 'Suspended' ? 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300' :
                                                        'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400'
                                                }`}>
                                                {stay.status}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{stay.contactInfo?.phone || 'N/A'}</p>
                                            {stay.verification?.verifiedToday && (
                                                <span className="flex items-center gap-1 text-[10px] font-bold text-green-500 mt-1">
                                                    <CheckCircle2 size={12} /> Verified
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-4">
                                            <p className="text-xs font-bold text-slate-600 dark:text-slate-400">₹{stay.pricePerNight} / night</p>
                                            <p className="text-[10px] text-slate-400 mt-1">Updated: {new Date(stay.updatedAt).toLocaleDateString()}</p>
                                        </td>
                                        <td className="p-4 pr-6 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => setEditingStay({ ...stay })}
                                                    className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                                                    title="Edit"
                                                >
                                                    <Edit2 size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleArchive(stay._id)}
                                                    className="p-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                                                    title={stay.status === 'Suspended' ? "Already Archived" : "Archive"}
                                                    disabled={stay.status === 'Suspended'}
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Edit Modal */}
            <AnimatePresence>
                {editingStay && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-3xl shadow-2xl relative my-8"
                        >
                            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-900 z-10 rounded-t-3xl">
                                <h3 className="text-2xl font-black uppercase tracking-tighter text-slate-800 dark:text-white flex items-center gap-2">
                                    <Edit2 className="text-primary" /> Edit Listing
                                </h3>
                                <button
                                    onClick={() => setEditingStay(null)}
                                    className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <form onSubmit={handleSave} className="p-6 space-y-8">

                                {/* Basic Info */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs uppercase font-black text-slate-400 tracking-widest">Property Name</label>
                                        <input
                                            type="text"
                                            value={editingStay.name}
                                            onChange={(e) => setEditingStay({ ...editingStay, name: e.target.value })}
                                            className="w-full p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl font-bold text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-primary outline-none"
                                            required
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-xs uppercase font-black text-slate-400 tracking-widest">Status</label>
                                            <select
                                                value={editingStay.status}
                                                onChange={(e) => setEditingStay({ ...editingStay, status: e.target.value })}
                                                className="w-full p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl font-bold text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-primary outline-none cursor-pointer"
                                            >
                                                <option value="Active">Active</option>
                                                <option value="Limited Availability">Limited Availability</option>
                                                <option value="Temporarily Closed">Temporarily Closed</option>
                                                <option value="Under Renovation">Under Renovation</option>
                                                <option value="Suspended">Suspended (Archived)</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs uppercase font-black text-slate-400 tracking-widest">Price / Night (₹)</label>
                                            <input
                                                type="number"
                                                value={editingStay.pricePerNight}
                                                onChange={(e) => setEditingStay({ ...editingStay, pricePerNight: e.target.value })}
                                                className="w-full p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl font-bold text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-primary outline-none"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Contact & Location */}
                                <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl space-y-6 border border-slate-100 dark:border-slate-800">
                                    <h4 className="text-sm font-black uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
                                        <MapPin size={16} /> Contact & Location
                                    </h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase font-bold text-slate-400">Phone Number</label>
                                            <input
                                                type="text"
                                                value={editingStay.contactInfo?.phone || ''}
                                                onChange={(e) => setEditingStay({
                                                    ...editingStay,
                                                    contactInfo: { ...editingStay.contactInfo, phone: e.target.value, whatsapp: e.target.value }
                                                })}
                                                className="w-full p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-sm focus:ring-2 focus:ring-primary outline-none"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase font-bold text-slate-400">Full Address</label>
                                            <input
                                                type="text"
                                                value={editingStay.location?.address || ''}
                                                onChange={(e) => setEditingStay({
                                                    ...editingStay,
                                                    location: { ...editingStay.location, address: e.target.value }
                                                })}
                                                className="w-full p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-sm focus:ring-2 focus:ring-primary outline-none"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase font-bold text-slate-400">Latitude</label>
                                            <input
                                                type="number"
                                                step="any"
                                                value={editingStay.location?.coordinates?.[1] || editingStay.location?.coordinates?.lat || ''}
                                                onChange={(e) => {
                                                    const newCoords = [...(editingStay.location?.coordinates || [0, 0])];
                                                    newCoords[1] = e.target.value; // MongoDB stores [lng, lat]
                                                    setEditingStay({
                                                        ...editingStay,
                                                        location: { ...editingStay.location, coordinates: newCoords }
                                                    });
                                                }}
                                                className="w-full p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-sm focus:ring-2 focus:ring-primary outline-none"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] uppercase font-bold text-slate-400">Longitude</label>
                                            <input
                                                type="number"
                                                step="any"
                                                value={editingStay.location?.coordinates?.[0] || editingStay.location?.coordinates?.lng || ''}
                                                onChange={(e) => {
                                                    const newCoords = [...(editingStay.location?.coordinates || [0, 0])];
                                                    newCoords[0] = e.target.value; // MongoDB stores [lng, lat]
                                                    setEditingStay({
                                                        ...editingStay,
                                                        location: { ...editingStay.location, coordinates: newCoords }
                                                    });
                                                }}
                                                className="w-full p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-medium text-sm focus:ring-2 focus:ring-primary outline-none"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Media & Details */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs uppercase font-black text-slate-400 tracking-widest flex items-center gap-2">
                                            <ImageIcon size={14} /> Main Image URL
                                        </label>
                                        <input
                                            type="text"
                                            value={editingStay.images?.[0] || ''}
                                            onChange={(e) => {
                                                const newImages = [...(editingStay.images || [])];
                                                newImages[0] = e.target.value;
                                                setEditingStay({ ...editingStay, images: newImages });
                                            }}
                                            className="w-full p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl font-medium text-sm text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-primary outline-none"
                                        />
                                        {editingStay.images?.[0] && (
                                            <div className="mt-2 w-full h-32 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
                                                <img src={editingStay.images[0]} alt="Preview" className="w-full h-full object-cover" />
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs uppercase font-black text-slate-400 tracking-widest">Description</label>
                                        <textarea
                                            value={editingStay.description || ''}
                                            onChange={(e) => setEditingStay({ ...editingStay, description: e.target.value })}
                                            rows="6"
                                            className="w-full p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl font-medium text-sm text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-primary outline-none resize-none"
                                        />
                                    </div>
                                </div>

                                {/* Toggles */}
                                <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                                    <label className="flex items-center gap-3 cursor-pointer bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                                        <div className="relative">
                                            <input
                                                type="checkbox"
                                                className="sr-only"
                                                checked={editingStay.verification?.verifiedToday || false}
                                                onChange={(e) => setEditingStay({
                                                    ...editingStay,
                                                    verification: { ...editingStay.verification, verifiedToday: e.target.checked }
                                                })}
                                            />
                                            <div className={`block w-10 h-6 rounded-full transition-colors ${editingStay.verification?.verifiedToday ? 'bg-green-500' : 'bg-slate-300 dark:bg-slate-600'}`}></div>
                                            <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${editingStay.verification?.verifiedToday ? 'translate-x-4' : ''}`}></div>
                                        </div>
                                        <span className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                                            <CheckCircle2 size={16} className="text-green-500" /> Verified Status
                                        </span>
                                    </label>

                                    <label className="flex items-center gap-3 cursor-pointer bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                                        <div className="relative">
                                            <input
                                                type="checkbox"
                                                className="sr-only"
                                                checked={editingStay.urgencyMetrics?.bestSeller || false}
                                                onChange={(e) => setEditingStay({
                                                    ...editingStay,
                                                    urgencyMetrics: { ...editingStay.urgencyMetrics, bestSeller: e.target.checked }
                                                })}
                                            />
                                            <div className={`block w-10 h-6 rounded-full transition-colors ${editingStay.urgencyMetrics?.bestSeller ? 'bg-yellow-500' : 'bg-slate-300 dark:bg-slate-600'}`}></div>
                                            <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${editingStay.urgencyMetrics?.bestSeller ? 'translate-x-4' : ''}`}></div>
                                        </div>
                                        <span className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                                            <Star size={16} className="text-yellow-500 fill-yellow-500" /> Featured Listing
                                        </span>
                                    </label>
                                </div>

                                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-4 sticky bottom-0 bg-white dark:bg-slate-900 pb-2">
                                    <button
                                        type="button"
                                        onClick={() => setEditingStay(null)}
                                        className="px-6 py-3 font-bold uppercase tracking-widest text-sm text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={isSaving}
                                        className="px-8 py-3 bg-primary hover:bg-primary-dark text-white font-black uppercase tracking-widest text-sm rounded-xl transition-colors shadow-lg flex items-center gap-2 disabled:opacity-50"
                                    >
                                        {isSaving ? 'Saving...' : <><Save size={18} /> Save Changes</>}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminListings;
