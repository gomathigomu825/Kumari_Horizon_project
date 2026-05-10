import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Users, Map, Sunrise, Train, Tent, RefreshCw, Car } from 'lucide-react';

const FilterChips = ({ filters, setFilters }) => {

    const toggleTag = (tag) => {
        setFilters(prev => ({
            ...prev,
            [tag]: !prev[tag]
        }));
    };

    const handlePriceChange = (e) => {
        setFilters(prev => ({ ...prev, maxPrice: parseInt(e.target.value) }));
    };

    const clearFilters = () => {
        setFilters({
            maxPrice: 15000,
            isLuxury: false,
            isFamilyFriendly: false,
            isNearBeach: false,
            hasSeaView: false,
            isNearTemple: false,
            isNearStation: false,
            hasSunriseView: false,
            hasParking: false,
            hasFreeParking: false
        });
    };

    const chips = [
        { id: 'isLuxury', label: 'Luxury (5-Star)', icon: <Sparkles size={14} />, color: 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200' },
        { id: 'isFamilyFriendly', label: 'Family Rooms', icon: <Users size={14} />, color: 'text-blue-500 bg-blue-50 dark:bg-blue-900/20 border-blue-200' },
        { id: 'isNearBeach', label: 'Near Beach', icon: <Map size={14} />, color: 'text-cyan-500 bg-cyan-50 dark:bg-cyan-900/20 border-cyan-200' },
        { id: 'hasSeaView', label: 'Sea View', icon: <Tent size={14} />, color: 'text-teal-500 bg-teal-50 dark:bg-teal-900/20 border-teal-200' },
        { id: 'hasSunriseView', label: 'Sunrise View', icon: <Sunrise size={14} />, color: 'text-orange-500 bg-orange-50 dark:bg-orange-900/20 border-orange-200' },
        { id: 'isNearTemple', label: 'Near Temple', icon: <Map size={14} />, color: 'text-rose-500 bg-rose-50 dark:bg-rose-900/20 border-rose-200' },
        { id: 'isNearStation', label: 'Near Station', icon: <Train size={14} />, color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200' },
        { id: 'hasParking', label: 'Parking Available', icon: <Car size={14} />, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200' },
        { id: 'hasFreeParking', label: 'Free Parking', icon: <Car size={14} />, color: 'text-green-500 bg-green-50 dark:bg-green-900/20 border-green-200' },
    ];

    return (
        <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 py-4 px-6 sticky top-0 z-40 shadow-sm">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-6">

                {/* Budget Slider */}
                <div className="flex-shrink-0 w-full lg:w-64 space-y-2 border-r-0 lg:border-r border-slate-100 dark:border-slate-800 pr-6">
                    <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-500">
                        <span>Budget</span>
                        <span className="text-primary">Max: ₹{filters.maxPrice}</span>
                    </div>
                    <input
                        type="range"
                        min="1000"
                        max="15000"
                        step="500"
                        value={filters.maxPrice}
                        onChange={handlePriceChange}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                </div>

                {/* Chips */}
                <div className="flex-grow flex flex-wrap items-center gap-3">
                    {chips.map(chip => {
                        const isActive = filters[chip.id];
                        return (
                            <button
                                key={chip.id}
                                onClick={() => toggleTag(chip.id)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest border transition-all duration-300 ${isActive ? `border-transparent shadow-md ${chip.color}` : 'border-slate-200 dark:border-slate-700 text-slate-500 bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                            >
                                {chip.icon} {chip.label}
                            </button>
                        )
                    })}
                </div>

                {/* Clear All */}
                <button
                    onClick={clearFilters}
                    className="flex-shrink-0 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-red-500 transition-colors"
                >
                    <RefreshCw size={14} /> Clear All
                </button>
            </div>
        </div>
    );
};

export default FilterChips;
