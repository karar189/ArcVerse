import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, Bell, Search } from 'lucide-react';

const Header: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
  return (
    <motion.header 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`
        sticky 
        top-0 
        z-50 
        shadow-md 
        p-4 
        flex 
        justify-between 
        items-center
        transition-colors 
        duration-300 
        ease-in-out
        ${isDarkMode 
          ? 'bg-[#1E1E1E] border-b border-[#2C2C2C]' 
          : 'bg-white'
        }
      `}
    >
      {/* Search Bar */}
      <div 
        className={`
          flex 
          items-center 
          rounded-full 
          px-4 
          py-2 
          w-1/3
          transition-colors 
          duration-300 
          ease-in-out
          ${isDarkMode 
            ? 'bg-[#2C2C2C] text-gray-300' 
            : 'bg-gray-100 text-gray-700'
          }
        `}
      >
        <Search 
          className={`
            mr-2
            ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}
          `} 
          size={20} 
        />
        <input 
          type="text" 
          placeholder="Search in Stark Fitness" 
          className={`
            bg-transparent 
            w-full 
            focus:outline-none
            ${isDarkMode ? 'text-gray-300 placeholder-gray-500' : 'text-gray-700'}
          `}
        />
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <div className="relative">
          <Bell 
            className={`
              cursor-pointer
              ${isDarkMode 
                ? 'text-gray-400 hover:text-blue-400' 
                : 'text-gray-600 hover:text-blue-600'
              }
            `} 
          />
          <span 
            className={`
              absolute 
              -top-2 
              -right-2 
              bg-red-500 
              text-white 
              text-xs 
              rounded-full 
              w-4 
              h-4 
              flex 
              items-center 
              justify-center
            `}
          >
            3
          </span>
        </div>

        {/* Wallet Connection */}
        <button 
          className={`
            flex 
            items-center 
            space-x-2 
            px-4 
            py-2 
            rounded-full 
            transition
            ${isDarkMode 
              ? 'bg-blue-700 text-gray-100 hover:bg-blue-600' 
              : 'bg-blue-500 text-white hover:bg-blue-600'
            }
          `}
        >
          <Wallet size={20} />
          <span>Connect Wallet</span>
        </button>

        {/* User Avatar */}
        <div 
          className={`
            w-10 
            h-10 
            rounded-full 
            flex 
            items-center 
            justify-center 
            font-bold 
            cursor-pointer 
            transition-all 
            duration-300
            ${isDarkMode 
              ? 'bg-[#2C2C2C] text-blue-400 hover:bg-[#3C3C3C]' 
              : 'bg-blue-200 text-blue-800 hover:bg-blue-300'
            }
          `}
        >
          <span>SW</span>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;