import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, Bell, Search } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <motion.header 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="sticky top-0 z-50 bg-white shadow-md p-4 flex justify-between items-center"
    >
      {/* Search Bar */}
      <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 w-1/3">
        <Search className="text-gray-500 mr-2" size={20} />
        <input 
          type="text" 
          placeholder="Search in Stark Fitness" 
          className="bg-transparent w-full focus:outline-none"
        />
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <div className="relative">
          <Bell className="text-gray-600 hover:text-blue-600 cursor-pointer" />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
            3
          </span>
        </div>

        {/* Wallet Connection */}
        <button className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600 transition">
          <Wallet size={20} />
          <span>Connect Wallet</span>
        </button>

        {/* User Avatar */}
        <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center">
          <span className="text-blue-800 font-bold">SW</span>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;