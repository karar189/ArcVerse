import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home, 
  Dumbbell, 
  LineChart, 
  User, 
  Wallet 
} from 'lucide-react';

// Import pages
import DashboardPage from './pages/DashboardPage';
import WorkoutsPage from './pages/WorkoutsPage';
import StakingPage from './pages/StakingPage';
import ProfilePage from './pages/ProfilePage';

// Main Layout Component
const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <motion.div 
        initial={{ x: -100 }}
        animate={{ x: 0 }}
        className="w-64 bg-white shadow-lg p-6"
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
      
      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto">
        {/* Top Navigation/Header */}
        <motion.header 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white shadow-md p-4 flex justify-end items-center"
        >
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Connect Wallet
          </button>
        </motion.header>
        
        {/* Page Content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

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

// App Component
const App: React.FC = () => {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/workouts" element={<WorkoutsPage />} />
        <Route path="/staking" element={<StakingPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route 
          path="*" 
          element={
            <div className="text-center text-2xl text-gray-500 mt-20">
              Page Not Found
            </div>
          } 
        />
      </Routes>
    </MainLayout>
  );
};

export default App;