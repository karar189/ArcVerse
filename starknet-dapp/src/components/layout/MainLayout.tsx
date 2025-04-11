import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { Moon, Sun } from 'lucide-react';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark', !isDarkMode);
  };

  return (
    <div 
      className={`
        flex 
        min-h-screen 
        ${isDarkMode ? 'bg-[#121212] text-gray-100' : 'bg-gray-100 text-gray-900'}
        transition-colors 
        duration-300 
        ease-in-out
      `}
    >
      {/* Theme Toggle Button */}
      <button 
        onClick={toggleDarkMode}
        className={`
          fixed 
          bottom-4 
          right-4 
          z-50 
          p-3 
          rounded-full 
          ${isDarkMode 
            ? 'bg-blue-600 text-white hover:bg-blue-700' 
            : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          }
          shadow-lg
          transition-all
          duration-300
        `}
      >
        {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
      </button>

      {/* Sidebar */}
      <Sidebar isDarkMode={isDarkMode} />
      
      {/* Main Content Area */}
      <div 
        className={`
          flex-1 
          ml-64 
          ${isDarkMode 
            ? 'bg-[#1E1E1E] text-gray-100' 
            : 'bg-white text-gray-900'
          }
          transition-colors 
          duration-300 
          ease-in-out
        `}
      >
        {/* Header */}
        <Header isDarkMode={isDarkMode} />
        
        {/* Page Content */}
        <main 
          className={`
            p-6 
            ${isDarkMode 
              ? 'bg-[#1E1E1E] text-gray-100' 
              : 'bg-white text-gray-900'
            }
            transition-colors 
            duration-300 
            ease-in-out
          `}
        >
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;