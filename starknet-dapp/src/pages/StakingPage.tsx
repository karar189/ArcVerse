//@ts-nocheck
//@ts-ignore

import React, { useState } from 'react'
import { 
  Zap, 
  TrendingUp, 
  Award, 
  Clock 
} from 'lucide-react'

const MOCK_STAKING_STRATEGIES = [
  {
    id: '1',
    name: 'Beginner Stake',
    description: 'Low-risk staking for new users',
    minStake: 10,
    maxStake: 100,
    apy: 5.5,
    icon: Zap,
    color: '[#0096FF]'
  },
  {
    id: '2',
    name: 'Warrior Stake',
    description: 'High-reward staking for experienced users',
    minStake: 100,
    maxStake: 500,
    apy: 12.5,
    icon: Award,
    color: '[#9D4EDD]'
  }
]

const MOCK_TRANSACTIONS = [
  {
    id: '1',
    type: 'Stake',
    amount: '50 GENE',
    date: '2024-04-10',
    status: 'Completed'
  },
  {
    id: '2',
    type: 'Reward',
    amount: '25 GENE',
    date: '2024-04-11',
    status: 'Pending'
  }
]

const StakingPage = () => {
  const [activeStrategy, setActiveStrategy] = useState(null)

  return (
    <div className="relative min-h-screen bg-[#0A0A1A] text-white overflow-hidden p-6">
      {/* Background Gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0A0A2A] via-[#1A1A4A] to-[#1A2A5A] opacity-100 -z-20"></div>

      {/* Page Header */}
      <div className="mb-8 flex items-center space-x-3">
        <TrendingUp className="text-[#0096FF] w-8 h-8" />
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#9D4EDD] to-[#0096FF] tracking-wider">
          STAKING STRATEGIES
        </h1>
      </div>

      {/* Staking Strategies Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {MOCK_STAKING_STRATEGIES.map(strategy => (
          <div 
            key={strategy.id} 
            className={`
              relative
              bg-[#1A1A3A]/60 
              backdrop-blur-md 
              border 
              border-[#9D4EDD]/20 
              rounded-lg 
              p-6 
              overflow-hidden
              group
              hover:border-[#0096FF]/40
              transition-all 
              duration-300
              ${activeStrategy === strategy.id 
                ? 'border-[#0096FF]/60 shadow-[0_0_20px_rgba(0,150,255,0.3)]' 
                : ''
              }
            `}
            onClick={() => setActiveStrategy(strategy.id)}
          >
            {/* Corner Border Effect */}
            <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-[#9D4EDD]/20 group-hover:border-[#0096FF]/40 transition-all duration-300"></div>

            {/* Header with Icon */}
            <div className="flex items-center mb-4">
              <div 
                className={`
                  p-3 
                  rounded-md 
                  mr-4 
                  bg-${strategy.color}/10 
                  text-${strategy.color}
                `}
              >
                <strategy.icon size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{strategy.name}</h2>
                <p className="text-[#B8C4E0] text-sm">{strategy.description}</p>
              </div>
            </div>

            {/* Stake Details */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <span className="text-sm text-[#B8C4E0]">Min Stake</span>
                <p className="font-medium text-white">{strategy.minStake} GENE</p>
              </div>
              <div>
                <span className="text-sm text-[#B8C4E0]">Max Stake</span>
                <p className="font-medium text-white">{strategy.maxStake} GENE</p>
              </div>
            </div>

            {/* APY Badge */}
            <div 
              className={`
                px-3 
                py-2 
                rounded 
                inline-block 
                mb-4
                bg-${strategy.color}/20 
                text-${strategy.color}
              `}
            >
              APY: {strategy.apy}%
            </div>

            {/* Stake Button */}
            <button 
              className={`
                w-full 
                px-4 
                py-2 
                rounded 
                transition-all 
                duration-300
                bg-[#0A0A1A]/80 
                backdrop-blur-md 
                border 
                border-${strategy.color}/30 
                text-${strategy.color} 
                hover:bg-${strategy.color}/10 
                hover:shadow-[0_0_10px_rgba(0,150,255,0.3)]
                relative 
                overflow-hidden
              `}
            >
              <span className="relative z-10">Stake Now</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0096FF]/10 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease_forwards]"></div>
            </button>
          </div>
        ))}
      </div>

      {/* Recent Transactions */}
      <div className="mt-8 relative">
        <div className="flex items-center mb-4 space-x-3">
          <Clock className="text-[#9D4EDD] w-6 h-6" />
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#9D4EDD] to-[#0096FF] tracking-wider">
            RECENT TRANSACTIONS
          </h2>
        </div>

        <div 
          className="
            bg-[#1A1A3A]/60 
            backdrop-blur-md 
            border 
            border-[#9D4EDD]/20 
            rounded-lg 
            overflow-hidden
          "
        >
          <table className="w-full">
            <thead className="bg-[#0A0A1A]/60 text-[#B8C4E0]">
              <tr>
                {['Type', 'Amount', 'Date', 'Status'].map((header) => (
                  <th 
                    key={header} 
                    className="p-3 text-left font-semibold"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MOCK_TRANSACTIONS.map(tx => (
                <tr 
                  key={tx.id} 
                  className="
                    border-b 
                    border-[#9D4EDD]/20 
                    hover:bg-[#1A1A3A]/40 
                    transition-colors 
                    duration-300
                  "
                >
                  <td className="p-3 text-white">{tx.type}</td>
                  <td className="p-3 text-[#0096FF]">{tx.amount}</td>
                  <td className="p-3 text-[#B8C4E0]">{tx.date}</td>
                  <td className="p-3">
                    <span 
                      className={`
                        px-2 
                        py-1 
                        rounded-full 
                        text-xs 
                        font-medium
                        ${
                          tx.status === 'Completed'
                            ? 'bg-[#0096FF]/20 text-[#0096FF]'
                            : 'bg-[#FFD700]/20 text-[#FFD700]'
                        }
                      `}
                    >
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Shine Animation */}
      <style jsx global>{`
        @keyframes shine {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  )
}

export default StakingPage