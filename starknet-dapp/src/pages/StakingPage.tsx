import React from 'react';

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

const StakingPage: React.FC = () => {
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
      <h1 
        className={`
          text-3xl 
          font-bold 
          mb-6
          ${isDarkMode ? 'text-blue-400' : 'text-gray-800'}
        `}
      >
        Staking Strategies
      </h1>
      <div className="grid md:grid-cols-2 gap-6">
        {MOCK_STAKING_STRATEGIES.map(strategy => (
          <div 
            key={strategy.id} 
            className={`
              shadow-lg 
              rounded-lg 
              p-6 
              transition-all 
              duration-300 
              hover:shadow-xl
              ${isDarkMode 
                ? 'bg-[#2C2C2C] border border-[#3C3C3C] hover:border-blue-700' 
                : 'bg-white hover:shadow-xl'
              }
            `}
          >
            <h2 
              className={`
                text-xl 
                font-semibold 
                mb-2
                ${isDarkMode ? 'text-blue-400' : 'text-gray-800'}
              `}
            >
              {strategy.name}
            </h2>
            <p 
              className={`
                mb-4
                ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}
              `}
            >
              {strategy.description}
            </p>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <span 
                  className={`
                    text-sm
                    ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}
                  `}
                >
                  Min Stake
                </span>
                <p 
                  className={`
                    font-medium
                    ${isDarkMode ? 'text-gray-300' : 'text-gray-800'}
                  `}
                >
                  {strategy.minStake} USDC
                </p>
              </div>
              <div>
                <span 
                  className={`
                    text-sm
                    ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}
                  `}
                >
                  Max Stake
                </span>
                <p 
                  className={`
                    font-medium
                    ${isDarkMode ? 'text-gray-300' : 'text-gray-800'}
                  `}
                >
                  {strategy.maxStake} USDC
                </p>
              </div>
            </div>
            <div 
              className={`
                px-3 
                py-2 
                rounded 
                inline-block
                ${isDarkMode 
                  ? 'bg-green-900 text-green-400' 
                  : 'bg-green-100 text-green-800'
                }
              `}
            >
              APY: {strategy.apy}%
            </div>
            <button 
              className={`
                mt-4 
                w-full 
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
              Stake Now
            </button>
          </div>
        ))}
      </div>
      <div className="mt-8">
        <h2 
          className={`
            text-2xl 
            font-bold 
            mb-4
            ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}
          `}
        >
          Recent Transactions
        </h2>
        <div 
          className={`
            shadow 
            rounded-lg 
            overflow-hidden
            transition-colors 
            duration-300
            ${isDarkMode 
              ? 'bg-[#2C2C2C] border border-[#3C3C3C]' 
              : 'bg-white'
            }
          `}
        >
          <table className="w-full">
            <thead 
              className={`
                ${isDarkMode 
                  ? 'bg-[#3C3C3C] text-gray-300' 
                  : 'bg-gray-100 text-gray-700'
                }
              `}
            >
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
                  className={`
                    border-b
                    ${isDarkMode 
                      ? 'border-[#3C3C3C] hover:bg-[#3C3C3C]' 
                      : 'border-gray-200 hover:bg-gray-50'
                    }
                  `}
                >
                  <td 
                    className={`
                      p-3
                      ${isDarkMode ? 'text-gray-300' : 'text-gray-800'}
                    `}
                  >
                    {tx.type}
                  </td>
                  <td 
                    className={`
                      p-3
                      ${isDarkMode ? 'text-gray-300' : 'text-gray-800'}
                    `}
                  >
                    {tx.amount}
                  </td>
                  <td 
                    className={`
                      p-3
                      ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}
                    `}
                  >
                    {tx.date}
                  </td>
                  <td className="p-3">
                    <span 
                      className={`
                        px-2 
                        py-1 
                        rounded-full 
                        text-xs 
                        font-medium
                        ${isDarkMode
                          ? (tx.status === 'Completed' 
                            ? 'bg-green-900 text-green-400' 
                            : 'bg-yellow-900 text-yellow-400')
                          : (tx.status === 'Completed' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800')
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
    </div>
  );
};

export default StakingPage;