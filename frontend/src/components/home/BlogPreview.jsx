import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const ARTICLES = [
  {
    id: 1,
    title: "The Ultimate Guide to the Best Time to Visit Kanniyakumari",
    category: "Travel Guide",
    date: "Oct 12, 2023",
    author: "Kumari Horizon Team",
    image: "https://images.unsplash.com/photo-1620023405786-8a58a74e3bf6?q=80&w=600&auto=format&fit=crop",
    excerpt: "Discover the perfect season to witness the spectacular confluence of oceans without the monsoon interruptions."
  },
  {
    id: 2,
    title: "Top 10 Hidden Gems in the Western Ghats of Kanyakumari",
    category: "Nature",
    date: "Sep 28, 2023",
    author: "Local Explorer",
    image: "https://images.unsplash.com/photo-1534777367038-9404f45b869a?q=80&w=600&auto=format&fit=crop",
    excerpt: "Escape the crowds and explore pristine waterfalls and untouched forest trails guided by the Kani tribe."
  },
  {
    id: 3,
    title: "A Culinary Journey: Guide to Local Kanyakumari Cuisine",
    category: "Food",
    date: "Nov 05, 2023",
    author: "Foodie Navigator",
    image: "https://images.unsplash.com/photo-1626804475297-4160aae01bc6?q=80&w=600&auto=format&fit=crop",
    excerpt: "From fresh seer fish fry to traditional bamboo-cooked tribal meals, unearth the flavors of the deep south."
  }
];

const BlogPreview = () => {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-4 max-w-2xl"
          >
            <span className="text-primary font-black uppercase tracking-widest text-xs">Evergreen Content</span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-white leading-tight font-playfair tracking-tighter">
              Travel Guide & <br /> <span className="text-secondary">Local Tips</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ARTICLES.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white dark:bg-slate-950 rounded-[2rem] overflow-hidden group cursor-pointer hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-200 dark:border-slate-800 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 text-slate-900 dark:text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-md">
                  {article.category}
                </div>
              </div>

              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-4 text-slate-400 text-xs font-bold mb-4">
                  <div className="flex items-center gap-1"><Calendar size={14} /> {article.date}</div>
                  <div className="flex items-center gap-1"><User size={14} /> {article.author}</div>
                </div>
                
                <h3 className="text-xl font-black text-slate-800 dark:text-white mb-3 line-clamp-2 group-hover:text-primary transition-colors font-playfair leading-snug">
                  {article.title}
                </h3>
                
                <p className="text-slate-500 text-sm font-medium mb-6 line-clamp-3 flex-grow">
                  {article.excerpt}
                </p>
                
                <Link to="#" className="text-primary font-bold text-sm uppercase tracking-wider flex items-center gap-2 group/btn mt-auto w-max">
                  Read More <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BlogPreview;
