import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Heart, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FEATURED_PLACES = [
  {
    id: "p1",
    title: "Vivekananda Rock Memorial",
    image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=800&auto=format&fit=crop",
    rating: 4.9,
    reviews: "12k+",
    tag: "Heritage"
  },
  {
    id: "p14",
    title: "Padmanabhapuram Palace",
    image: "https://images.unsplash.com/photo-1620023405786-8a58a74e3bf6?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
    reviews: "8.5k+",
    tag: "Architecture"
  },
  {
    id: "p17",
    title: "Thirparappu Waterfalls",
    image: "https://images.unsplash.com/photo-1534777367038-9404f45b869a?q=80&w=800&auto=format&fit=crop",
    rating: 4.7,
    reviews: "5k+",
    tag: "Nature"
  },
  {
    id: "p24",
    title: "Muttom Beach",
    image: "https://kanyakumaritourism.in/images//tourist-places/muttom-beach-kanyakumari/muttom-beach-kanyakumari-tourism-opening-time-closing.jpg",
    rating: 4.8,
    reviews: "3k+",
    tag: "Sunset"
  },
  {
    id: "p13",
    title: "Vattakottai Fort",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=800&auto=format&fit=crop",
    rating: 4.6,
    reviews: "4k+",
    tag: "Historic"
  },
  {
    id: "p2",
    title: "Thiruvalluvar Statue",
    image: "https://www.mahabalipuram.org/wp-content/uploads/2023/01/thiruvalluvar-statue-1655196561_bbaf77a39540d6458dde.webp",
    rating: 4.9,
    reviews: "15k+",
    tag: "Monument"
  }
];

const PopularDestinations = () => {
  const scrollRef = useRef(null);
  const headerRef = useRef(null);
  const isInView = useInView(headerRef, { once: true, margin: "-100px" });
  const navigate = useNavigate();

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -current.offsetWidth / 1.5 : current.offsetWidth / 1.5;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-950 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6" ref={headerRef}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-4 max-w-2xl"
        >
          <span className="text-primary font-black uppercase tracking-widest text-xs">Explore Local Beauty</span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-white leading-tight font-playfair">
            Most Loved Destinations <br /> in Kanniyakumari
          </h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 hidden md:flex"
        >
          <button onClick={() => scroll('left')} className="p-4 glass rounded-full hover:bg-white hover:text-primary transition-colors shadow-sm">
            <ChevronLeft size={24} />
          </button>
          <button onClick={() => scroll('right')} className="p-4 glass rounded-full hover:bg-white hover:text-primary transition-colors shadow-sm">
            <ChevronRight size={24} />
          </button>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto pl-6 md:px-6 relative">
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-12 hide-scrollbar pr-6 md:pr-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {FEATURED_PLACES.map((place, index) => (
            <motion.div
              key={place.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="min-w-[300px] md:min-w-[380px] h-[500px] snap-center relative rounded-[2rem] overflow-hidden group cursor-pointer shadow-xl flex-shrink-0"
              onClick={() => navigate('/places')}
            >
              <img 
                src={place.image} 
                alt={place.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
              
              <div className="absolute top-6 right-6 p-3 glass rounded-full text-white hover:text-rose-500 hover:bg-white transition-colors z-10" onClick={(e) => { e.stopPropagation(); /* Add to favorites logic */ }}>
                <Heart size={20} />
              </div>

              <div className="absolute top-6 left-6 py-1 px-3 glass rounded-full text-white text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                {place.tag}
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8 transform transition-transform duration-500 translate-y-4 group-hover:translate-y-0">
                <div className="flex items-center gap-2 mb-3 text-yellow-400 font-bold">
                  <Star fill="currentColor" size={16} />
                  <span>{place.rating}</span>
                  <span className="text-slate-300 text-sm font-normal">({place.reviews})</span>
                </div>
                <h3 className="text-2xl font-black text-white leading-tight mb-4 font-playfair">{place.title}</h3>
                
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <button className="flex items-center gap-2 text-white font-bold text-sm uppercase tracking-wider group/btn">
                    View Details 
                    <ArrowRight size={16} className="text-primary group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularDestinations;
