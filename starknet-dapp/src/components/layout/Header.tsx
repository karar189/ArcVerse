//@ts-nocheck
//@ts-ignore
import React from 'react'
import { 
  Wallet, 
  Bell, 
  Search, 
  Menu, 
  ShoppingCart, 
  AlertCircle, 
  Package, 
  Trophy, 
  Clock 
} from 'lucide-react'

// Top Navigation Icon Component
const TopNavIcon = ({ icon, count = 0, active = false }) => {
  return (
    <div className="relative group">
      <div 
        className={`
          text-[#B8C4E0] 
          hover:text-[#0096FF] 
          cursor-pointer 
          transition-colors
          ${active ? 'text-[#0096FF]' : ''}
        `}
      >
        {icon}
      </div>
      {count > 0 && (
        <div className="absolute -top-1 -right-1 bg-[#FF5555] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
          {count}
        </div>
      )}
      {/* Hover Indicator */}
      <div 
        className="
          absolute 
          bottom-[-4px] 
          left-1/2 
          transform 
          -translate-x-1/2 
          h-[2px] 
          w-0 
          bg-[#0096FF] 
          group-hover:w-full 
          transition-all 
          duration-300
        "
      ></div>
    </div>
  )
}

const Header = () => {
  return (
    <header 
      className="
        sticky 
        top-0 
        z-50 
        p-4 
        flex 
        justify-between 
        items-center 
        border-b 
        border-[#9D4EDD]/20 
        bg-[#1A1A3A]/60 
        backdrop-blur-md
      "
    >
      {/* Left Side - Page Title */}
      <div className="flex-1 flex items-center">
        <div className="relative">
          <span 
            className="
              text-transparent 
              bg-clip-text 
              bg-gradient-to-r 
              from-[#9D4EDD] 
              to-[#0096FF] 
              tracking-wider 
              font-bold 
              text-xl
            "
          >
            DASHBOARD
          </span>
          <div 
            className="
              absolute 
              bottom-[-4px] 
              left-0 
              w-full 
              h-[2px] 
              bg-gradient-to-r 
              from-[#9D4EDD] 
              to-[#0096FF]
            "
          ></div>
        </div>
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center space-x-6">
        {/* Search and Notifications */}
        <div className="flex items-center space-x-4 mr-4">
          <TopNavIcon icon={<Search size={20} />} />
          <TopNavIcon icon={<Bell size={20} />} count={3} />
        </div>

        {/* Navigation Icons */}
        <div className="flex space-x-6">
          <TopNavIcon icon={<AlertCircle size={20} />} count={1} />
          <TopNavIcon icon={<Package size={20} />} count={2} />
          <TopNavIcon icon={<ShoppingCart size={20} />} />
          <TopNavIcon icon={<Trophy size={20} />} />
          <TopNavIcon icon={<Clock size={20} />} />
        </div>

        {/* Wallet / Username */}
        <div 
          className="
            flex 
            items-center 
            space-x-2 
            text-[#B8C4E0] 
            bg-[#0A0A1A]/60 
            backdrop-blur-md
            border 
            border-[#9D4EDD]/20 
            rounded-full 
            px-4 
            py-2 
            ml-4
          "
        >
          <Wallet size={16} className="text-[#9D4EDD]" />
          <span className="text-sm tracking-wider">JAGYA76...</span>
        </div>
      </div>
    </header>
  )
}

export default Header