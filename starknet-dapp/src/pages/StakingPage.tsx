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

export default StakingPage;