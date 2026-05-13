import React from 'react';
import { motion } from 'framer-motion';
import { FaLeaf, FaMedkit, FaHandsHelping, FaMapSigns } from 'react-icons/fa';

const TribalCultureSection = () => {
  return (
    <div className="py-24 bg-green-900 text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-green-800 rounded-full opacity-50 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-green-950 rounded-full opacity-50 blur-3xl"></div>

      <div className="container mx-auto px-4 max-w-screen-2xl relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-green-300 font-bold tracking-wider uppercase text-sm mb-2 block">Indigenous Heritage</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">The Kani & Malavedar Tribes</h2>
            <p className="text-green-100 text-lg mb-6 leading-relaxed">
              Nestled deep within the Western Ghats, the indigenous communities of Kanniyakumari have lived in harmony with nature for centuries. Their profound knowledge of the forest ecosystem remains one of the region's greatest cultural treasures.
            </p>
            
            <div className="space-y-6 mt-10">
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1 bg-green-800 p-3 rounded-xl">
                  <FaMedkit className="text-green-300 text-xl" />
                </div>
                <div className="ml-5">
                  <h4 className="text-xl font-bold mb-1">Traditional Medicine</h4>
                  <p className="text-green-200/80">The Kani tribe possesses incredible knowledge of medicinal plants, famously creating the fatigue-relieving 'Jeevani' from the Arogyapacha plant.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-1 bg-green-800 p-3 rounded-xl">
                  <FaLeaf className="text-green-300 text-xl" />
                </div>
                <div className="ml-5">
                  <h4 className="text-xl font-bold mb-1">Eco-friendly Lifestyle</h4>
                  <p className="text-green-200/80">A testament to sustainable living, using forest produce without depleting resources, maintaining the delicate balance of the biosphere.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="lg:w-1/2 w-full"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://www.besnet.world/shorthand/expert-corner-a-unique-coexistence-of-an-indigenous-tribe-adivasi-with-tigers-in-the-western-ghats-of-india-250826122358/assets/OkwSQ1m9TL/soligs-dwelling-in-the-forest-864x648.jpg" 
                alt="Tribal Culture" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-2xl font-bold mb-4 flex items-center">
                  <FaMapSigns className="mr-3 text-green-400" /> Ethical Tourism Guidelines
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-200">
                    <FaHandsHelping className="mr-3 text-green-400/70" /> Respect privacy and seek permission before photography.
                  </li>
                  <li className="flex items-center text-gray-200">
                    <FaHandsHelping className="mr-3 text-green-400/70" /> Buy authentic handicrafts directly from community cooperatives.
                  </li>
                  <li className="flex items-center text-gray-200">
                    <FaHandsHelping className="mr-3 text-green-400/70" /> Strictly adhere to "No Entry" zones to protect isolated settlements.
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TribalCultureSection;
