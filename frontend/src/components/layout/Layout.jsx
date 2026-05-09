import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import Chatbot from '../chatbot/Chatbot';
import SOSButton from '../emergency/EmergencySOS';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark">
      <Navbar />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer />
      
      {/* Global Floating Elements */}
      <Chatbot />
      <div className="fixed bottom-10 right-10 z-50 flex flex-col gap-4">
        <SOSButton />
      </div>
    </div>
  );
};

export default Layout;
