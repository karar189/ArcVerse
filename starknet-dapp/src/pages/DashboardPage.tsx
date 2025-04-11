import React from 'react';
import { Wallet, Sparkles, Target, Trophy } from 'lucide-react';

// Mock Data
const MOCK_USER = {
  name: 'Stark Warrior',
  walletAddress: '0x1234...5678',
  level: 5,
  xp: 2350,
  totalXp: 5000,
};

const MOCK_WORKOUTS = [
  {
    id: '1',
    name: 'Strength Training',
    difficulty: 'Intermediate',
    xpReward: 150,
  },
  {
    id: '2',
    name: 'Cardio Blast',
    difficulty: 'Advanced',
    xpReward: 200,
  }
];

const MOCK_TRANSACTIONS = [
  {
    id: '1',
    type: 'Stake',
    amount: '50 USDC',
    date: '2024-04-10',
    status: 'Completed'
  },
  {
    id: '2',
    type: 'Reward',
    amount: '25 USDC',
    date: '2024-04-11',
    status: 'Pending'
  }
];

const DashboardPage: React.FC = () => {
  // Default to dark mode for consistent experience
  const isDarkMode = true;

  return (
    <div 
      className={`
        container 
        mx-auto 
        p-6 
        transition-colors 
        duration-300 
        ease-in-out
        ${isDarkMode ? 'bg-[#1E1E1E] text-gray-100' : 'bg-white text-gray-900'}
      `}
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 
            className={`
              text-3xl 
              font-bold 
              ${isDarkMode ? 'text-blue-400' : 'text-gray-800'}
            `}
          >
            Welcome, {MOCK_USER.name}
          </h1>
          <p 
            className={`
              ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}
            `}
          >
            Level {MOCK_USER.level} Stark Warrior
          </p>
        </div>
        <div 
          className={`
            flex 
            items-center 
            space-x-4 
            p-2 
            rounded-lg 
            transition-colors 
            duration-300
            ${isDarkMode 
              ? 'bg-[#2C2C2C] text-gray-300' 
              : 'bg-gray-100 text-gray-700'
            }
          `}
        >
          <Wallet 
            className={`
              ${isDarkMode ? 'text-blue-400' : 'text-blue-500'}
            `} 
          />
          <span>{MOCK_USER.walletAddress.substring(0, 10)}...</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* XP Progress Card */}
        <div 
          className={`
            shadow 
            rounded-lg 
            p-6 
            transition-colors 
            duration-300
            ${isDarkMode 
              ? 'bg-[#2C2C2C] border border-[#3C3C3C]' 
              : 'bg-white'
            }
          `}
        >
          <div className="flex items-center justify-between mb-4">
            <Sparkles 
              className={`
                ${isDarkMode ? 'text-yellow-600' : 'text-yellow-500'}
              `} 
            />
            <span 
              className={`
                text-xl 
                font-semibold
                ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}
              `}
            >
              XP Progress
            </span>
          </div>
          <div 
            className={`
              w-full 
              rounded-full 
              h-4 
              ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}
            `}
          >
            <div 
              className="bg-blue-600 h-4 rounded-full" 
              style={{width: `${(MOCK_USER.xp / MOCK_USER.totalXp) * 100}%`}}
            ></div>
          </div>
          <p 
            className={`
              text-center 
              mt-2
              ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}
            `}
          >
            {MOCK_USER.xp} / {MOCK_USER.totalXp} XP
          </p>
        </div>

        {/* Available Workouts Card */}
        <div 
          className={`
            shadow 
            rounded-lg 
            p-6 
            transition-colors 
            duration-300
            ${isDarkMode 
              ? 'bg-[#2C2C2C] border border-[#3C3C3C]' 
              : 'bg-white'
            }
          `}
        >
          <div className="flex items-center justify-between mb-4">
            <Target 
              className={`
                ${isDarkMode ? 'text-green-600' : 'text-green-500'}
              `} 
            />
            <span 
              className={`
                text-xl 
                font-semibold
                ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}
              `}
            >
              Available Workouts
            </span>
          </div>
          {MOCK_WORKOUTS.map(workout => (
            <div 
              key={workout.id} 
              className={`
                mb-2 
                p-2 
                rounded 
                transition-colors 
                duration-300
                ${isDarkMode 
                  ? 'bg-[#3C3C3C] text-gray-300 hover:bg-[#4C4C4C]' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              <h3 
                className={`
                  font-medium
                  ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}
                `}
              >
                {workout.name}
              </h3>
              <p 
                className={`
                  text-sm
                  ${isDarkMode ? 'text-gray-500' : 'text-gray-600'}
                `}
              >
                {workout.difficulty}
              </p>
            </div>
          ))}
        </div>

        {/* Recent Rewards Card */}
        <div 
          className={`
            shadow 
            rounded-lg 
            p-6 
            transition-colors 
            duration-300
            ${isDarkMode 
              ? 'bg-[#2C2C2C] border border-[#3C3C3C]' 
              : 'bg-white'
            }
          `}
        >
          <div className="flex items-center justify-between mb-4">
            <Trophy 
              className={`
                ${isDarkMode ? 'text-purple-600' : 'text-purple-500'}
              `} 
            />
            <span 
              className={`
                text-xl 
                font-semibold
                ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}
              `}
            >
              Recent Rewards
            </span>
          </div>
          {MOCK_TRANSACTIONS.map(tx => (
            <div 
              key={tx.id} 
              className={`
                mb-2 
                p-2 
                rounded 
                flex 
                justify-between 
                transition-colors 
                duration-300
                ${isDarkMode 
                  ? 'bg-[#3C3C3C] text-gray-300 hover:bg-[#4C4C4C]' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              <span>{tx.type}</span>
              <span>{tx.amount}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;