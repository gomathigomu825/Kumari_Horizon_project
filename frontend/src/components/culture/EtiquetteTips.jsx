import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

const EtiquetteTips = () => {
  const dos = [
    "Dress modestly when visiting temples (cover shoulders and knees). Men are often required to wear a veshti and remove upper garments at certain temples.",
    "Remove footwear before entering religious sites and traditional homes.",
    "Ask for permission before photographing locals, especially in tribal areas or during rituals.",
    "Use your right hand for giving, receiving, and eating.",
    "Learn basic Tamil phrases like 'Vanakkam' (Hello) and 'Nandri' (Thank you)."
  ];

  const donts = [
    "Don't enter 'No Entry' zones in tribal areas or temple sanctums.",
    "Don't point your feet at people, deities, or holy texts.",
    "Public displays of affection are generally frowned upon.",
    "Don't consume alcohol outside of licensed premises like Toddy shops or designated bars.",
    "Avoid using flash photography inside dark temple interiors unless permitted."
  ];

  return (
    <div className="py-20 bg-amber-50">
      <div className="container mx-auto px-4 max-w-screen-2xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Cultural Etiquette Tips</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600">
            Be a respectful traveler. Understanding these simple guidelines will enrich your experience and earn you smiles from the locals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div 
            className="bg-white p-8 rounded-3xl shadow-lg border-t-4 border-green-500"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <FaCheckCircle className="text-green-500 mr-3" /> Do's
            </h3>
            <ul className="space-y-4">
              {dos.map((tip, index) => (
                <li key={index} className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-green-500 mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700 leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            className="bg-white p-8 rounded-3xl shadow-lg border-t-4 border-red-500"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <FaExclamationCircle className="text-red-500 mr-3" /> Don'ts
            </h3>
            <ul className="space-y-4">
              {donts.map((tip, index) => (
                <li key={index} className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-red-500 mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700 leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default EtiquetteTips;
