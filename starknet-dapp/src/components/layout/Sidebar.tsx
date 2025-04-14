//@ts-nocheck
//@ts-ignore

import React from 'react'
import { 
  Hexagon,
  LayoutDashboard,
  Activity,
  TrendingUp,
  Target,
  Trophy,
  Package,
  ShoppingCart,
  Clock,
  Settings,
  LogOut
} from "lucide-react"
import { Link, useLocation } from 'react-router-dom'

// Navigation Item Component
const NavItem = ({ to, icon: Icon, label, active }) => {
  return (
    <Link 
      to={to}
      className={`
        flex 
        items-center 
        px-4
        py-3 
        transition-all 
        duration-300
        group
        relative
        overflow-hidden
        ${active 
          ? 'text-[#0096FF] bg-[#1A1A3A]/60' 
          : 'text-[#B8C4E0] hover:text-[#0096FF] hover:bg-[#1A1A3A]/30'
        }
      `}
    >
      {/* Active Indicator */}
      {active && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#9D4EDD] to-[#0096FF]"></div>
      )}

      <div className="w-6 mr-3 flex justify-center">
        <Icon 
          size={20} 
          className={`
            transition-colors 
            duration-300
            ${active 
              ? 'text-[#0096FF]' 
              : 'text-[#B8C4E0] group-hover:text-[#0096FF]'
            }
          `}
        />
      </div>
      <span className="font-medium tracking-wider">{label}</span>
    </Link>
  )
}

const Sidebar = () => {
  const location = useLocation()
  const currentPath = location.pathname

  const mainNavItems = [
    { to: "/dashboard", icon: LayoutDashboard, label: "DASHBOARD" },
    { to: "/staking", icon: TrendingUp, label: "STAKING" },
    { to: "/marketplace", icon: ShoppingCart, label: "MARKETPLACE" },
    { to: "/inventory", icon: Package, label: "INVENTORY" },
    { to: "/workouts", icon: Activity, label: "CRAFT" },
    { to: "/leaderboard", icon: Trophy, label: "LEADERBOARD" },
  ]

  const specialEventItems = [
    { to: "/saga", icon: Package, label: "SAGA TOY CLAIM" },
    { to: "/kippu", icon: ShoppingCart, label: "KIPPU HUNT" },
  ]

  return (
    <div 
      className="w-64 fixed left-0 top-0 bottom-0 
      bg-[#1A1A3A]/80 backdrop-blur-md 
      border-r border-[#9D4EDD]/20 
      flex flex-col 
      overflow-hidden"
    >
      {/* Logo Area */}
      <div className="p-6 mb-4 relative">
        <div className="flex justify-center mb-2">
          <div className="w-24 h-24 relative">
            <Hexagon className="w-full h-full text-[#0096FF]" strokeWidth={1} />
            <div className="absolute inset-0 flex items-center justify-center">
              <Hexagon className="w-16 h-16 text-[#9D4EDD]" strokeWidth={1} />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-bold text-xl">G</span>
              </div>
            </div>
          </div>
        </div>
        <div className="text-xs text-[#B8C4E0]/50 text-center mt-4 px-4">
          <p>Web3 fitness platform with game-like mechanics</p>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 mt-6 overflow-y-auto">
        <nav className="space-y-1">
          {mainNavItems.map((item) => (
            <NavItem 
              key={item.to}
              to={item.to} 
              icon={item.icon} 
              label={item.label} 
              active={currentPath === item.to} 
            />
          ))}
        </nav>

        {/* Special Event Section */}
        <div className="mt-8 px-4">
          <div className="flex items-center">
            <div className="flex-grow h-[1px] bg-[#0096FF]/20"></div>
            <span className="px-2 text-[#0096FF] text-xs tracking-wider">SPECIAL EVENT</span>
            <div className="flex-grow h-[1px] bg-[#0096FF]/20"></div>
          </div>
          
          <nav className="mt-4 space-y-1">
            {specialEventItems.map((item) => (
              <NavItem 
                key={item.to}
                to={item.to} 
                icon={item.icon} 
                label={item.label} 
                active={currentPath === item.to} 
              />
            ))}
          </nav>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="p-4 border-t border-[#9D4EDD]/20">
        {/* Settings and Logout */}
        <div className="space-y-2">
          <div 
            className="flex items-center px-4 py-3 
            text-[#B8C4E0] hover:text-[#0096FF] 
            hover:bg-[#1A1A3A]/30 
            transition-all duration-300 
            rounded-md 
            cursor-pointer"
          >
            <Settings size={20} className="mr-3" />
            <span className="font-medium tracking-wider">SETTINGS</span>
          </div>
          <div 
            className="flex items-center px-4 py-3 
            text-[#B8C4E0] hover:text-[#FF5555] 
            hover:bg-[#1A1A3A]/30 
            transition-all duration-300 
            rounded-md 
            cursor-pointer"
          >
            <LogOut size={20} className="mr-3" />
            <span className="font-medium tracking-wider">LOGOUT</span>
          </div>
        </div>

        {/* Network Status */}

      </div>
    </div>
  )
}

export default Sidebar