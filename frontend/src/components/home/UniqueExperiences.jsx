import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Home, Camera, Droplets, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const EXPERIENCES = [
  {
    id: 1,
    title: "Sunrise Meditation",
    desc: "Experience profound tranquility at Vivekananda Rock.",
    icon: Sun,
    image: "https://images.unsplash.com/photo-1548013146-72479768bbaa?q=80&w=600&auto=format&fit=crop",
    color: "text-orange-500",
    bg: "bg-orange-100 dark:bg-orange-900/30"
  },
  {
    id: 2,
    title: "Tribal Homestay",
    desc: "Live with the Kani tribe & learn traditional cooking.",
    icon: Home,
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=600&auto=format&fit=crop",
    color: "text-green-500",
    bg: "bg-green-100 dark:bg-green-900/30"
  },
  {
    id: 3,
    title: "Golden Hour Photo Tour",
    desc: "Capture the perfect confluence colors with a local guide.",
    icon: Camera,
    image: "https://images.unsplash.com/photo-1534777367038-9404f45b869a?q=80&w=600&auto=format&fit=crop",
    color: "text-blue-500",
    bg: "bg-blue-100 dark:bg-blue-900/30"
  },
  {
    id: 4,
    title: "Dawn Boat Ride",
    desc: "Exclusive early access to Thiruvalluvar Statue.",
    icon: Droplets,
    image: "https://images.unsplash.com/photo-1621213032543-b1d556550b07?q=80&w=600&auto=format&fit=crop",
    color: "text-cyan-500",
    bg: "bg-cyan-100 dark:bg-cyan-900/30"
  }
];

const UniqueExperiences = () => {
  return (
    <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Text Sticky Area */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/3 lg:sticky lg:top-32 self-start space-y-8"
          >
            <span className="text-secondary font-black uppercase tracking-widest text-xs">Curated For You</span>
            <h2 className="text-5xl md:text-6xl font-black text-slate-800 dark:text-white leading-tight font-playfair tracking-tighter">
              Beyond the <br /> <span className="text-primary italic">Ordinary</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              Authentic, verified experiences you won't find anywhere else. Dive deep into the culture, nature, and spirit of Kanniyakumari.
            </p>
            <Link to="/places" className="btn-primary group inline-flex items-center">
              Discover All Experiences <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Right Grid Area */}
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
            {EXPERIENCES.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 + 0.2, duration: 0.6 }}
                className={`rounded-[2.5rem] overflow-hidden group cursor-pointer ${index % 2 === 1 ? 'md:mt-16' : ''}`}
              >
                <div className="relative h-[350px] w-full overflow-hidden">
                  <img 
                    src={exp.image} 
                    alt={exp.title} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-8 transform transition-transform duration-500 group-hover:-translate-y-2">
                    <div className={`w-12 h-12 rounded-2xl ${exp.bg} flex items-center justify-center mb-4 glass`}>
                      <exp.icon className={exp.color} size={24} />
                    </div>
                    <h3 className="text-2xl font-black text-white mb-2 font-playfair">{exp.title}</h3>
                    <p className="text-slate-300 text-sm font-medium">{exp.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default UniqueExperiences;
