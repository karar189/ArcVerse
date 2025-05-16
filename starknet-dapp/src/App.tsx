//@ts-ignore
//@ts-nocheck


import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import MainLayout
import MainLayout from './components/layout/MainLayout';

import { StarknetProvider } from './providers/StarknetProvider';

// Import pages
import DashboardPage from './pages/DashboardPage';
import WorkoutsPage from './pages/WorkoutsPage';
import StakingPage from './pages/StakingPage';
import ProfilePage from './pages/ProfilePage';
import AuthPage from './pages/AuthPage';


import AIAssessmentChat from './components/AIAssessmentChat';
import ChallengeTracker from './pages/ChallengeTracker';
import Marketplace from './pages/Marketplace';

// App Component
const App: React.FC = () => {
  return (
    <StarknetProvider>
    <MainLayout>
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/workouts" element={<WorkoutsPage />} />
        <Route path="/staking" element={<StakingPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/assessment" element={<AIAssessmentChat />} />
        <Route path="/challenge-tracker/:challengeId" element={<ChallengeTracker />} />
        <Route 
          path="*" 
          element={
            <div className="text-center text-2xl text-cyan-400 mt-20 tracking-wider">
              PAGE NOT FOUND
            </div>
          } 
        />
      </Routes>
    </MainLayout>
    </StarknetProvider>
  );
};

export default App;