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
  label: string 
}> = ({ to, icon, label }) => {
  return (
    <Link 
      to={to}
      className="flex items-center space-x-3 p-3 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
};

const Sidebar: React.FC = () => {
  return (
    <motion.div 
      initial={{ x: -100 }}
      animate={{ x: 0 }}
      className="w-64 bg-white shadow-lg p-6 fixed left-0 top-0 bottom-0"
    >
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-blue-600">Stark Fitness</h1>
      </div>
      <nav className="space-y-2">
        <NavItem to="/" icon={<Home />} label="Dashboard" />
        <NavItem to="/workouts" icon={<Dumbbell />} label="Workouts" />
        <NavItem to="/staking" icon={<LineChart />} label="Staking" />
        <NavItem to="/profile" icon={<User />} label="Profile" />
        <NavItem to="/wallet" icon={<Wallet />} label="Wallet" />
      </nav>
    </motion.div>
  );
};

export default Sidebar;