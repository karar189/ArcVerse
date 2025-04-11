import React from 'react';
import { User, Medal, Trophy, Target } from 'lucide-react';

const MOCK_PROFILE = {
  name: 'Stark Warrior',
  email: 'stark.warrior@example.com',
  walletAddress: '0x1234...5678',
  level: 5,
  totalXp: 5000,
  achievements: [
    { id: '1', name: 'First Workout', icon: Medal },
    { id: '2', name: 'Streak Master', icon: Trophy },
    { id: '3', name: 'Staking Pro', icon: Target }
  ],
  stats: {
    workoutsCompleted: 42,
    totalStaked: '500 USDC',
    rewardsEarned: '250 USDC'
  }
};

const ProfilePage: React.FC = () => {
  return (
    <div className="container mx-auto p-6">
      <div className="flex items-center mb-8 space-x-6">
        <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center">
          <User className="w-12 h-12 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">{MOCK_PROFILE.name}</h1>
          <p className="text-gray-600">{MOCK_PROFILE.email}</p>
          <p className="text-sm text-gray-500">
            Wallet: {MOCK_PROFILE.walletAddress}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Level & XP</h2>
          <div className="flex items-center space-x-4">
            <div className="text-5xl font-bold text-blue-600">
              {MOCK_PROFILE.level}
            </div>
            <div>
              <p className="text-gray-600">Total XP</p>
              <p className="font-medium">{MOCK_PROFILE.totalXp}</p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Achievements</h2>
          <div className="space-y-3">
            {MOCK_PROFILE.achievements.map((achievement) => {
              const AchievementIcon = achievement.icon;
              return (
                <div 
                  key={achievement.id} 
                  className="flex items-center space-x-3 bg-gray-100 p-3 rounded-lg"
                >
                  <AchievementIcon className="text-blue-500" />
                  <span>{achievement.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Profile Stats</h2>
          <div className="space-y-3">
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-600">Workouts Completed</span>
              <span className="font-medium">{MOCK_PROFILE.stats.workoutsCompleted}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-600">Total Staked</span>
              <span className="font-medium">{MOCK_PROFILE.stats.totalStaked}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Rewards Earned</span>
              <span className="font-medium">{MOCK_PROFILE.stats.rewardsEarned}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white shadow rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4">Account Settings</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-3">Personal Information</h3>
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Edit Profile
            </button>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">Wallet Management</h3>
            <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
              Connect New Wallet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;