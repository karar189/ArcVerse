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
  // Default to dark mode for consistent experience
  const isDarkMode = true;

  return (
    <div 
      className={`
        container 
        mx-auto 
        p-6 
        min-h-screen 
        transition-colors 
        duration-300 
        ease-in-out
        ${isDarkMode ? 'bg-[#1E1E1E] text-gray-100' : 'bg-white text-gray-900'}
      `}
    >
      <div className="flex items-center mb-8 space-x-6">
        <div 
          className={`
            w-24 
            h-24 
            rounded-full 
            flex 
            items-center 
            justify-center
            ${isDarkMode 
              ? 'bg-[#2C2C2C] border-2 border-blue-700' 
              : 'bg-blue-500'
            }
          `}
        >
          <User 
            className={`
              w-12 
              h-12 
              ${isDarkMode ? 'text-blue-400' : 'text-white'}
            `} 
          />
        </div>
        <div>
          <h1 
            className={`
              text-3xl 
              font-bold 
              ${isDarkMode ? 'text-blue-400' : 'text-gray-800'}
            `}
          >
            {MOCK_PROFILE.name}
          </h1>
          <p 
            className={`
              ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}
            `}
          >
            {MOCK_PROFILE.email}
          </p>
          <p 
            className={`
              text-sm 
              ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}
            `}
          >
            Wallet: {MOCK_PROFILE.walletAddress}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Level & XP Card */}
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
          <h2 
            className={`
              text-xl 
              font-semibold 
              mb-4
              ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}
            `}
          >
            Level & XP
          </h2>
          <div className="flex items-center space-x-4">
            <div 
              className={`
                text-5xl 
                font-bold 
                ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}
              `}
            >
              {MOCK_PROFILE.level}
            </div>
            <div>
              <p 
                className={`
                  ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}
                `}
              >
                Total XP
              </p>
              <p 
                className={`
                  font-medium
                  ${isDarkMode ? 'text-gray-300' : 'text-gray-800'}
                `}
              >
                {MOCK_PROFILE.totalXp}
              </p>
            </div>
          </div>
        </div>

        {/* Achievements Card */}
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
          <h2 
            className={`
              text-xl 
              font-semibold 
              mb-4
              ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}
            `}
          >
            Achievements
          </h2>
          <div className="space-y-3">
            {MOCK_PROFILE.achievements.map((achievement) => {
              const AchievementIcon = achievement.icon;
              return (
                <div 
                  key={achievement.id} 
                  className={`
                    flex 
                    items-center 
                    space-x-3 
                    p-3 
                    rounded-lg 
                    transition-colors 
                    duration-300
                    ${isDarkMode 
                      ? 'bg-[#3C3C3C] text-gray-300 hover:bg-[#4C4C4C]' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }
                  `}
                >
                  <AchievementIcon 
                    className={`
                      ${isDarkMode ? 'text-blue-400' : 'text-blue-500'}
                    `} 
                  />
                  <span>{achievement.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Profile Stats Card */}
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
          <h2 
            className={`
              text-xl 
              font-semibold 
              mb-4
              ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}
            `}
          >
            Profile Stats
          </h2>
          <div className="space-y-3">
            <div 
              className={`
                flex 
                justify-between 
                border-b 
                pb-2
                ${isDarkMode ? 'border-[#3C3C3C]' : 'border-gray-200'}
              `}
            >
              <span 
                className={`
                  ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}
                `}
              >
                Workouts Completed
              </span>
              <span 
                className={`
                  font-medium
                  ${isDarkMode ? 'text-gray-300' : 'text-gray-800'}
                `}
              >
                {MOCK_PROFILE.stats.workoutsCompleted}
              </span>
            </div>
            <div 
              className={`
                flex 
                justify-between 
                border-b 
                pb-2
                ${isDarkMode ? 'border-[#3C3C3C]' : 'border-gray-200'}
              `}
            >
              <span 
                className={`
                  ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}
                `}
              >
                Total Staked
              </span>
              <span 
                className={`
                  font-medium
                  ${isDarkMode ? 'text-gray-300' : 'text-gray-800'}
                `}
              >
                {MOCK_PROFILE.stats.totalStaked}
              </span>
            </div>
            <div className="flex justify-between">
              <span 
                className={`
                  ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}
                `}
              >
                Rewards Earned
              </span>
              <span 
                className={`
                  font-medium
                  ${isDarkMode ? 'text-gray-300' : 'text-gray-800'}
                `}
              >
                {MOCK_PROFILE.stats.rewardsEarned}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Account Settings Section */}
      <div 
        className={`
          mt-8 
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
        <h2 
          className={`
            text-2xl 
            font-bold 
            mb-4
            ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}
          `}
        >
          Account Settings
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 
              className={`
                text-lg 
                font-semibold 
                mb-3
                ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}
              `}
            >
              Personal Information
            </h3>
            <button 
              className={`
                px-4 
                py-2 
                rounded 
                transition-colors 
                duration-300
                ${isDarkMode 
                  ? 'bg-blue-700 text-gray-100 hover:bg-blue-600' 
                  : 'bg-blue-500 text-white hover:bg-blue-600'
                }
              `}
            >
              Edit Profile
            </button>
          </div>
          <div>
            <h3 
              className={`
                text-lg 
                font-semibold 
                mb-3
                ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}
              `}
            >
              Wallet Management
            </h3>
            <button 
              className={`
                px-4 
                py-2 
                rounded 
                transition-colors 
                duration-300
                ${isDarkMode 
                  ? 'bg-green-700 text-gray-100 hover:bg-green-600' 
                  : 'bg-green-500 text-white hover:bg-green-600'
                }
              `}
            >
              Connect New Wallet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;