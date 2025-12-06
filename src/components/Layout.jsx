import React from 'react';
import Navbar from './Navbar'; // The component from the previous step
import Footer from './Footer'; // The component above

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white text-gray-900">
      {/* The Navbar is fixed, so we might need padding-top on the main content 
        if the Navbar wasn't transparent/overlaying. 
      */}
      <Navbar />
      
      {/* Main Content Area: Grows to fill available space */}
      <main className="flex-grow">
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default Layout;