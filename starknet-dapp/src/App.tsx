import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import MainLayout
import MainLayout from './components/layout/MainLayout';

// Import pages
import DashboardPage from './pages/DashboardPage';
import WorkoutsPage from './pages/WorkoutsPage';
import StakingPage from './pages/StakingPage';
import ProfilePage from './pages/ProfilePage';

import AIAssessmentChat from './components/AIAssessmentChat';

// App Component
const App: React.FC = () => {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/workouts" element={<WorkoutsPage />} />
        <Route path="/staking" element={<StakingPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/assessment" element={<AIAssessmentChat />} />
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