import React from 'react';
import { motion } from 'framer-motion';
import { FaLanguage, FaCalendarAlt, FaPalette, FaUtensils } from 'react-icons/fa';

const stats = [
  {
    id: 1,
    title: 'Languages Spoken',
    value: 'Tamil, Malayalam, English',
    icon: FaLanguage,
    color: 'bg-blue-100 text-blue-600',
    delay: 0.1
  },
  {
    id: 2,
    title: 'Major Festivals',
    value: '12+ Celebrated Annually',
    icon: FaCalendarAlt,
    color: 'bg-orange-100 text-orange-600',
    delay: 0.2
  },
  {
    id: 3,
    title: 'Traditional Arts',
    value: '8+ Folk Art Forms',
    icon: FaPalette,
    color: 'bg-purple-100 text-purple-600',
    delay: 0.3
  },
  {
    id: 4,
    title: 'Cuisine Specialties',
    value: '15+ Unique Dishes',
    icon: FaUtensils,
    color: 'bg-red-100 text-red-600',
    delay: 0.4
  }
];

const CultureStats = () => {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 flex items-center space-x-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: stat.delay }}
            >
              <div className={`p-4 rounded-full ${stat.color}`}>
                <stat.icon size={28} />
              </div>
              <div>
                <h3 className="text-sm text-gray-500 font-medium uppercase tracking-wider">{stat.title}</h3>
                <p className="text-lg font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CultureStats;
