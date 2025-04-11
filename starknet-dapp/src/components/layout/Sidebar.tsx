import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home, 
  Dumbbell, 
  LineChart, 
  User, 
  Wallet 
} from 'lucide-react';

// Navigation Item Component
const NavItem: React.FC<{ 
  to: string,
  icon: React.ReactNode, 
  label: string,
  isDarkMode: boolean
}> = ({ to, icon, label, isDarkMode }) => {
  return (
    <Link 
      to={to}
      className={`
        flex 
        items-center 
        space-x-3 
        p-3 
        rounded-lg 
        transition-colors 
        cursor-pointer
        ${isDarkMode 
          ? 'hover:bg-[#2C2C2C] text-gray-300 hover:text-blue-400' 
          : 'hover:bg-blue-50 text-gray-700 hover:text-blue-600'
        }
      `}
    >
      {React.cloneElement(icon as React.ReactElement, {
        className: `${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`,
        size: 20
      })}
      <span>{label}</span>
    </Link>
  );
};

const Sidebar: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
  return (
    <motion.div 
      initial={{ x: -100 }}
      animate={{ x: 0 }}
      className={`
        w-64 
        fixed 
        left-0 
        top-0 
        bottom-0 
        shadow-lg 
        p-6
        transition-colors 
        duration-300 
        ease-in-out
        ${isDarkMode 
          ? 'bg-[#1E1E1E] border-r border-[#2C2C2C]' 
          : 'bg-white'
        }
      `}
    >
      <div className="mb-10">
        <h1 
          className={`
            text-2xl 
            font-bold 
            ${isDarkMode 
              ? 'text-blue-400' 
              : 'text-blue-600'
            }
          `}
        >
          Stark Fitness
        </h1>
      </div>
      <nav className="space-y-2">
        <NavItem 
          to="/" 
          icon={<Home />} 
          label="Dashboard" 
          isDarkMode={isDarkMode} 
        />
        <NavItem 
          to="/workouts" 
          icon={<Dumbbell />} 
          label="Workouts" 
          isDarkMode={isDarkMode} 
        />
        <NavItem 
          to="/staking" 
          icon={<LineChart />} 
          label="Staking" 
          isDarkMode={isDarkMode} 
        />
        <NavItem 
          to="/profile" 
          icon={<User />} 
          label="Profile" 
          isDarkMode={isDarkMode} 
        />
        <NavItem 
          to="/wallet" 
          icon={<Wallet />} 
          label="Wallet" 
          isDarkMode={isDarkMode} 
        />
      </nav>
    </motion.div>
  );
};

export default Sidebar;