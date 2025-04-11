import React from 'react';
import { Wallet, Sparkles, Target, Trophy, Swords } from 'lucide-react';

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
    description: 'Focused strength building workout',
    exercises: [
      { name: 'Push-ups', sets: 3, reps: 15 },
      { name: 'Squats', sets: 3, reps: 20 },
      { name: 'Dumbbell Rows', sets: 3, reps: 12 },
    ]
  },
  {
    id: '2',
    name: 'Cardio Blast',
    difficulty: 'Advanced',
    xpReward: 200,
    description: 'High-intensity cardiovascular workout',
    exercises: [
      { name: 'Jumping Jacks', sets: 4, reps: 30 },
      { name: 'Mountain Climbers', sets: 3, reps: 25 },
      { name: 'High Knees', sets: 3, reps: 45 },
    ]
  }
];

const MOCK_STAKING_STRATEGIES = [
  {
    id: '1',
    name: 'Beginner Stake',
    description: 'Low-risk staking for new users',
    minStake: 10,
    maxStake: 100,
    apy: 5.5,
  },
  {
    id: '2',
    name: 'Warrior Stake',
    description: 'High-reward staking for experienced users',
    minStake: 100,
    maxStake: 500,
    apy: 12.5,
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

export const DashboardPage: React.FC = () => {
  return (
    <div className="container mx-auto p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome, {MOCK_USER.name}
          </h1>
          <p className="text-gray-600">Level {MOCK_USER.level} Stark Warrior</p>
        </div>
        <div className="flex items-center space-x-4">
          <Wallet className="text-blue-500" />
          <span>{MOCK_USER.walletAddress.substring(0, 10)}...</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <Sparkles className="text-yellow-500" />
            <span className="text-xl font-semibold">XP Progress</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div 
              className="bg-blue-600 h-4 rounded-full" 
              style={{width: `${(MOCK_USER.xp / MOCK_USER.totalXp) * 100}%`}}
            ></div>
          </div>
          <p className="text-center mt-2">
            {MOCK_USER.xp} / {MOCK_USER.totalXp} XP
          </p>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <Target className="text-green-500" />
            <span className="text-xl font-semibold">Available Workouts</span>
          </div>
          {MOCK_WORKOUTS.map(workout => (
            <div key={workout.id} className="mb-2 p-2 bg-gray-100 rounded">
              <h3 className="font-medium">{workout.name}</h3>
              <p className="text-sm text-gray-600">{workout.difficulty}</p>
            </div>
          ))}
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <Trophy className="text-purple-500" />
            <span className="text-xl font-semibold">Staking Rewards</span>
          </div>
          {MOCK_TRANSACTIONS.map(tx => (
            <div key={tx.id} className="mb-2 p-2 bg-gray-100 rounded flex justify-between">
              <span>{tx.type}</span>
              <span>{tx.amount}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const WorkoutsPage: React.FC = () => {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Workouts</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_WORKOUTS.map(workout => (
          <div 
            key={workout.id} 
            className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex justify-between items-center mb-4">
              <Swords className="text-red-500" />
              <span className="text-sm font-medium bg-blue-100 text-blue-800 px-2 py-1 rounded">
                {workout.difficulty}
              </span>
            </div>
            <h2 className="text-xl font-semibold mb-2">{workout.name}</h2>
            <p className="text-gray-600 mb-4">{workout.description}</p>
            <div className="flex justify-between items-center">
              <span className="text-green-600 font-bold">+{workout.xpReward} XP</span>
              <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Start Workout
              </button>
            </div>
            <div className="mt-4">
              <h3 className="font-medium mb-2">Exercises:</h3>
              {workout.exercises.map((exercise, index) => (
                <div key={index} className="text-sm text-gray-700">
                  {exercise.name}: {exercise.sets} sets x {exercise.reps} reps
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const StakingPage: React.FC = () => {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Staking Strategies</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {MOCK_STAKING_STRATEGIES.map(strategy => (
          <div 
            key={strategy.id} 
            className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow"
          >
            <h2 className="text-xl font-semibold mb-2">{strategy.name}</h2>
            <p className="text-gray-600 mb-4">{strategy.description}</p>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <span className="text-sm text-gray-500">Min Stake</span>
                <p className="font-medium">{strategy.minStake} USDC</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Max Stake</span>
                <p className="font-medium">{strategy.maxStake} USDC</p>
              </div>
            </div>
            <div className="bg-green-100 text-green-800 px-3 py-2 rounded inline-block">
              APY: {strategy.apy}%
            </div>
            <button className="mt-4 w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Stake Now
            </button>
          </div>
        ))}
      </div>
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Recent Transactions</h2>
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left">Type</th>
                <th className="p-3 text-left">Amount</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_TRANSACTIONS.map(tx => (
                <tr key={tx.id} className="border-b">
                  <td className="p-3">{tx.type}</td>
                  <td className="p-3">{tx.amount}</td>
                  <td className="p-3">{tx.date}</td>
                  <td className="p-3">
                    <span className={`
                      px-2 py-1 rounded-full text-xs font-medium
                      ${tx.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                    `}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};