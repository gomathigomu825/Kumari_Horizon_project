import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-slate-800 pb-12 mb-10">
        <div className="space-y-6">
          <Link to="/" className="text-2xl font-black text-white">
            Kumari <span className="text-primary-light">Horizon</span>
          </Link>
          <p className="text-sm leading-relaxed">
            The official tourism portal for Kanniyakumari. Supporting local livelihoods, ensuring tourist safety, and providing high-quality verified experiences.
          </p>
          <div className="flex gap-6">
            <Facebook size={22} className="hover:text-primary-light transition-colors cursor-pointer" />
            <Twitter size={22} className="hover:text-primary-light transition-colors cursor-pointer" />
            <Instagram size={22} className="hover:text-primary-light transition-colors cursor-pointer" />
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/accommodations" className="hover:text-white transition-colors">Find Stays</Link></li>
            <li><Link to="/planner" className="hover:text-white transition-colors">AI Trip Planner</Link></li>
            <li><Link to="/emergency" className="hover:text-white transition-colors">Emergency Services</Link></li>
            <li><Link to="/dashboard" className="hover:text-white transition-colors">My Bookings</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Local Info</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/culture" className="hover:text-white transition-colors">Our Culture</Link></li>
            <li><Link to="/places" className="hover:text-white transition-colors">Places to Visit</Link></li>
            <li><Link to="/culture#handicrafts" className="hover:text-white transition-colors">Tribal Crafts</Link></li>
            <li><Link to="/emergency" className="hover:text-white transition-colors">Travel Guide & Safety</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Contact Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-primary-light" />
              Main Beach Road, Kanniyakumari
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-primary-light" />
              +91 98765 43210
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-primary-light" />
              support@kumarihorizon.com
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-[10px] sm:text-xs tracking-widest uppercase font-bold text-slate-500">
        <p className="text-center md:text-left">© 2026 Kumari Horizon Tourism Portal. All rights reserved.</p>
        <div className="flex gap-8 mt-6 md:mt-0">
          <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
