//@ts-nocheck
//@ts-ignore

import type React from "react"
import { useState } from "react"
import {
  Wallet,
  Sparkles,
  Hexagon,
  DollarSign,
  Clock,
  Activity,
  Flame,
  Zap,
  Award,
  AlertTriangle,
  Utensils,
  Dumbbell,
  Brain,
  Heart,
} from "lucide-react"

// Futuristic Background Components
const HexGrid = () => (
  <svg className="absolute inset-0 w-full h-full -z-10 opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
    <defs>
      <pattern id="hexGrid" width="20" height="34.64" patternUnits="userSpaceOnUse" patternTransform="scale(0.5)">
        <path
          d="M0,17.32 L10,0 L30,0 L40,17.32 L30,34.64 L10,34.64 Z"
          fill="none"
          stroke="rgba(157, 78, 221, 0.2)"
          strokeWidth="0.5"
        />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#hexGrid)" />
  </svg>
)

const CircuitLines = () => (
  <svg className="absolute inset-0 w-full h-full -z-10 opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
    <path
      d="M10,10 L30,10 L30,30 L50,30 L50,50 L70,50 L70,70 L90,70"
      fill="none"
      stroke="rgba(157, 78, 221, 0.3)"
      strokeWidth="0.5"
    />
    <path
      d="M90,10 L70,10 L70,30 L50,30 L50,50 L30,50 L30,70 L10,70"
      fill="none"
      stroke="rgba(0, 150, 255, 0.3)"
      strokeWidth="0.5"
    />
    <circle cx="30" cy="30" r="2" fill="rgba(157, 78, 221, 0.5)" />
    <circle cx="50" cy="50" r="2" fill="rgba(0, 150, 255, 0.5)" />
    <circle cx="70" cy="70" r="2" fill="rgba(157, 78, 221, 0.5)" />
  </svg>
)

const CornerBorders = () => (
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#9D4EDD]/60"></div>
    <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#0096FF]/60"></div>
    <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-[#0096FF]/60"></div>
    <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#9D4EDD]/60"></div>
  </div>
)

// Card Header Component
const CardHeader = ({ title, icon, color = "[#0096FF]" }: { title: string; icon: React.ReactNode; color?: string }) => (
  <div className="flex items-center justify-between mb-4">
    <div className="flex items-center space-x-2">
      <div className={`text-${color} bg-${color}/10 p-1.5 rounded-md`}>{icon}</div>
      <span className={`text-${color} font-semibold tracking-wider text-lg`}>{title}</span>
    </div>

    <div className="flex space-x-1">
      <div className="w-1 h-4 bg-[#0A1A1C] rounded-full"></div>
      <div className="w-1 h-4 bg-[#0A1A1C] rounded-full"></div>
      <div className="w-1 h-4 bg-[#0A1A1C] rounded-full"></div>
    </div>
  </div>
)

// Mock Data
const MOCK_USER = {
  name: "Stark Warrior",
  walletAddress: "0x1234...5678",
  level: 5,
  xp: 2350,
  totalXp: 5000,
  streak: 7,
  initialStaked: 500,
  totalStaked: 1250,
  apy: 12.5,
  penalties: 25,
}

const MOCK_WORKOUTS = [
  {
    id: "1",
    name: "Strength Training",
    difficulty: "Intermediate",
    xpReward: 150,
  },
  {
    id: "2",
    name: "Cardio Blast",
    difficulty: "Advanced",
    xpReward: 200,
  },
  {
    id: "3",
    name: "Yoga Flow",
    difficulty: "Beginner",
    xpReward: 100,
  },
]

const MOCK_TRANSACTIONS = [
  {
    id: "1",
    type: "Stake",
    amount: "50 GENE",
    date: "2024-04-10",
    status: "Completed",
  },
  {
    id: "2",
    type: "Reward",
    amount: "25 GENE",
    date: "2024-04-11",
    status: "Pending",
  },
  {
    id: "3",
    type: "Workout",
    amount: "15 GENE",
    date: "2024-04-12",
    status: "Completed",
  },
]

const MOCK_CHALLENGES = [
  {
    id: "1",
    name: "Shadow Monarch's Trial",
    description: "Complete 3 workouts this week to earn bonus XP and GENE tokens",
    progress: 1,
    total: 3,
    reward: "150 GENE + 300 XP",
    deadline: "2 days left",
    isActive: true,
  },
  {
    id: "2",
    name: "Hunter's Challenge",
    description: "Maintain a streak of 5 days to unlock special abilities",
    progress: 3,
    total: 5,
    reward: "100 GENE + 200 XP",
    deadline: "3 days left",
    isActive: false,
  },
]

const MOCK_DAILY_ACTIVITIES = [
  {
    id: "1",
    name: "Morning Workout",
    type: "exercise",
    icon: Dumbbell,
    completed: true,
    reward: "50 XP",
  },
  {
    id: "2",
    name: "Protein Intake",
    type: "nutrition",
    icon: Utensils,
    completed: false,
    reward: "30 XP",
  },
  {
    id: "3",
    name: "Meditation",
    type: "mental",
    icon: Brain,
    completed: false,
    reward: "25 XP",
  },
  {
    id: "4",
    name: "Cardio Session",
    type: "exercise",
    icon: Heart,
    completed: false,
    reward: "40 XP",
  },
]

// Generate last 30 days of activity data for heatmap
const generateActivityData = () => {
  const data = []
  const today = new Date()

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(today.getDate() - i)

    // Random activity level (0-3) with higher probability for recent days
    let activityLevel = 0
    const rand = Math.random()

    if (i < 7) {
      // Last week - higher activity
      if (rand < 0.7) activityLevel = Math.floor(Math.random() * 3) + 1
    } else if (i < 14) {
      // Week before - medium activity
      if (rand < 0.5) activityLevel = Math.floor(Math.random() * 3) + 1
    } else {
      // Earlier - lower activity
      if (rand < 0.3) activityLevel = Math.floor(Math.random() * 3) + 1
    }

    data.push({
      date: date.toISOString().split("T")[0],
      level: activityLevel,
    })
  }

  return data
}

const ACTIVITY_DATA = generateActivityData()

const DashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"challenges" | "activities">("challenges")

  return (
    <div className="relative min-h-screen  text-white overflow-hidden">
      {/* Enhanced Background with more blue-toned colors */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0A0A2A] via-[#1A1A4A] to-[#1A2A5A] opacity-100 -z-20"></div>
      <div
        className="fixed inset-0 bg-cover bg-center opacity-10 -z-15"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1707305318230-892c65c7d5c2?q=80&w=3087&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          backgroundBlendMode: "color-dodge",
          // filter: "hue-rotate(190deg) saturate(80%) brightness(70%)"
        }}
      ></div>

      {/* Futuristic Background Elements */}
      <HexGrid />
      <CircuitLines />

      {/* Animated Glow Effects */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-[#9D4EDD] opacity-5 blur-[100px] rounded-full animate-pulse"></div>
        <div
          className="absolute bottom-1/3 right-1/3 w-1/3 h-1/3 bg-[#0096FF] opacity-5 blur-[80px] rounded-full animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 p-6 max-w-6xl mx-auto">
        {/* Page Title with Futuristic Frame */}
   
        {/* Welcome Section */}
        <div className="relative mb-8 bg-[#1A1A3A]/60 backdrop-blur-md border border-[#9D4EDD]/20 rounded-lg p-6 overflow-hidden group hover:border-[#9D4EDD]/40 transition-all duration-300">
          {/* Decorative elements */}
          <CornerBorders />

          {/* Animated glow */}
          <div className="absolute -right-20 -top-20 w-40 h-40 bg-[#9D4EDD]/5 rounded-full blur-3xl group-hover:bg-[#9D4EDD]/10 transition-all duration-500"></div>

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#9D4EDD] to-[#0096FF] tracking-wider flex items-center">
                WELCOME, {MOCK_USER.name}
                <div className="ml-2 w-2 h-8 bg-[#9D4EDD]/30 animate-pulse"></div>
              </h2>
              <p className="text-[#B8C4E0] tracking-wide flex items-center mt-1">
                Level {MOCK_USER.level} Stark Warrior
                <span className="inline-flex items-center justify-center ml-2 w-5 h-5 bg-[#9D4EDD]/10 rounded-full text-xs text-[#9D4EDD]">
                  {MOCK_USER.level}
                </span>
              </p>
            </div>
            <div className="flex items-center space-x-3 p-2 px-4 rounded-md bg-[#1A1A3A]/90 backdrop-blur-md border border-[#9D4EDD]/20 text-[#B8C4E0] group-hover:border-[#9D4EDD]/40 transition-all duration-300">
              <Wallet className="text-[#9D4EDD]" size={18} />
              <span className="font-mono">{MOCK_USER.walletAddress}</span>
            </div>
          </div>
        </div>

        {/* Active Challenge Card */}
        <div className="relative mb-8 bg-[#1A1A3A]/60 backdrop-blur-md border border-[#9D4EDD]/20 rounded-lg overflow-hidden group hover:border-[#9D4EDD]/40 transition-all duration-300">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#9D4EDD] to-[#0096FF]"></div>

          <div className="p-5">
            <CardHeader title="ACTIVE CHALLENGE" icon={<Award size={18} />} color="[#9D4EDD]" />

            <div className="mt-2">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">{MOCK_CHALLENGES[0].name}</h3>
                  <p className="text-[#B8C4E0] text-sm mb-4">{MOCK_CHALLENGES[0].description}</p>

                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[#B8C4E0] text-sm">
                      Progress: {MOCK_CHALLENGES[0].progress}/{MOCK_CHALLENGES[0].total}
                    </span>
                    <span className="text-[#FF5555] text-sm font-medium">{MOCK_CHALLENGES[0].deadline}</span>
                  </div>

                  <div className="h-2 bg-[#0A0A1A] rounded-full overflow-hidden mb-4">
                    <div
                      className="h-full bg-gradient-to-r from-[#9D4EDD] to-[#0096FF] rounded-full relative overflow-hidden"
                      style={{ width: `${(MOCK_CHALLENGES[0].progress / MOCK_CHALLENGES[0].total) * 100}%` }}
                    >
                      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxwYXR0ZXJuIGlkPSJzdHJpcGVzIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSg0NSkiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxsaW5lIHgxPSIwIiB5MT0iMCIgeDI9IjAiIHkyPSIxMCIgc3Ryb2tlPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMikiIHN0cm9rZS13aWR0aD0iMiIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNzdHJpcGVzKSIvPjwvc3ZnPg==')]"></div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-[#B8C4E0] text-sm">
                    <Award className="text-[#FFD700]" size={16} />
                    <span>
                      Reward: <span className="text-[#0096FF]">{MOCK_CHALLENGES[0].reward}</span>
                    </span>
                  </div>
                </div>

                <div className="md:w-1/3 bg-[#0A0A1A]/60 rounded-lg p-4 border border-[#9D4EDD]/10">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-white">Daily Activities</h4>
                    <span className="text-xs text-[#B8C4E0]">3 of 4 remaining</span>
                  </div>

                  <div className="space-y-3">
                    {MOCK_DAILY_ACTIVITIES.map((activity) => (
                      <div
                        key={activity.id}
                        className="flex items-center justify-between p-2 rounded-md bg-[#1A1A3A]/40 border border-[#1A1A3A]"
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className={`p-1.5 rounded-md ${activity.completed ? "bg-[#0096FF]/20 text-[#0096FF]" : "bg-[#9D4EDD]/20 text-[#9D4EDD]"}`}
                          >
                            <activity.icon size={16} />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-white">{activity.name}</p>
                            <p className="text-xs text-[#B8C4E0]">{activity.reward}</p>
                          </div>
                        </div>
                        <button
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            activity.completed
                              ? "bg-[#0096FF]/20 text-[#0096FF] cursor-default"
                              : "bg-[#9D4EDD]/20 text-[#9D4EDD] hover:bg-[#9D4EDD]/30"
                          }`}
                        >
                          {activity.completed ? "Completed" : "Complete"}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Streak and Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Streak Card */}
          <div className="relative bg-[#1A1A3A]/60 backdrop-blur-md border border-[#9D4EDD]/20 rounded-lg p-5 hover:border-[#9D4EDD]/40 transition-all duration-300 overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-[#9D4EDD]/20 group-hover:border-[#9D4EDD]/40 transition-all duration-300"></div>

            <CardHeader title="CURRENT STREAK" icon={<Flame size={18} />} color="[#FF5555]" />

            <div className="mt-4 flex flex-col items-center">
              <div className="relative">
                <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FF5555] to-[#FF9D55]">
                  {MOCK_USER.streak}
                </div>
                <div className="absolute -right-4 top-0 w-2 h-12 bg-[#FF5555]/30 animate-pulse"></div>
              </div>
              <span className="text-[#B8C4E0] text-sm mt-1">DAYS</span>

              <div className="mt-4 w-full">
                <div className="text-xs text-[#B8C4E0] mb-2">Last 30 Days Activity</div>
                <div className="grid grid-cols-15 gap-1">
                  {ACTIVITY_DATA.map((day, index) => (
                    <div
                      key={index}
                      className={`w-full aspect-square rounded-sm ${
                        day.level === 0
                          ? "bg-[#1A1A3A]"
                          : day.level === 1
                            ? "bg-[#9D4EDD]/30"
                            : day.level === 2
                              ? "bg-[#9D4EDD]/60"
                              : "bg-[#9D4EDD]"
                      }`}
                      title={`${day.date}: ${day.level === 0 ? "No activity" : `Level ${day.level} activity`}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* XP Progress Card */}
          <div className="relative bg-[#1A1A3A]/60 backdrop-blur-md border border-[#9D4EDD]/20 rounded-lg p-5 hover:border-[#9D4EDD]/40 transition-all duration-300 overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-[#9D4EDD]/20 group-hover:border-[#9D4EDD]/40 transition-all duration-300"></div>

            <CardHeader title="XP PROGRESS" icon={<Sparkles size={18} />} color="[#0096FF]" />

            <div className="mt-6 relative">
              <div className="absolute -left-2 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-[#0096FF]/30"></div>

              <div className="h-2 bg-[#0A0A1A] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#0096FF] to-[#00E5FF] rounded-full relative overflow-hidden"
                  style={{ width: `${(MOCK_USER.xp / MOCK_USER.totalXp) * 100}%` }}
                >
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxwYXR0ZXJuIGlkPSJzdHJpcGVzIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSg0NSkiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxsaW5lIHgxPSIwIiB5MT0iMCIgeDI9IjAiIHkyPSIxMCIgc3Ryb2tlPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMikiIHN0cm9rZS13aWR0aD0iMiIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNzdHJpcGVzKSIvPjwvc3ZnPg==')]"></div>
                </div>
              </div>

              <div className="mt-2 flex justify-between text-[#B8C4E0] text-sm">
                <span>Current: {MOCK_USER.xp} XP</span>
                <span>Next Level: {MOCK_USER.totalXp} XP</span>
              </div>
            </div>

            <div className="mt-6 flex justify-center">
              <button className="bg-[#0A0A1A]/80 backdrop-blur-md border border-[#0096FF]/30 text-[#0096FF] px-4 py-2 rounded-md hover:bg-[#0A1A2F] transition-colors tracking-wider text-sm group-hover:shadow-[0_0_10px_rgba(0,150,255,0.3)] relative overflow-hidden">
                <span className="relative z-10">VIEW ACHIEVEMENTS</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0096FF]/10 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease_forwards]"></div>
              </button>
            </div>
          </div>

          {/* GENE Balance Card */}
          <div className="relative bg-[#1A1A3A]/60 backdrop-blur-md border border-[#9D4EDD]/20 rounded-lg p-5 hover:border-[#9D4EDD]/40 transition-all duration-300 overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-[#9D4EDD]/20 group-hover:border-[#9D4EDD]/40 transition-all duration-300"></div>

            <CardHeader title="GENE BALANCE" icon={<DollarSign size={18} />} color="[#9D4EDD]" />

            <div className="mt-4 flex flex-col items-center">
              <div className="relative">
                <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#9D4EDD] to-[#0096FF]">
                  {MOCK_USER.totalStaked} GENE
                </span>
                <div className="absolute -right-4 -top-1 w-2 h-6 bg-[#9D4EDD]/30 animate-pulse"></div>
              </div>
              <span className="text-[#B8C4E0] text-sm mt-1">≈ $75.00 USD</span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button className="bg-[#0A0A1A]/80 backdrop-blur-md border border-[#9D4EDD]/30 text-[#9D4EDD] px-3 py-2 rounded-md hover:bg-[#1A0A2F] transition-colors tracking-wider text-sm group-hover:shadow-[0_0_10px_rgba(157,78,221,0.3)] relative overflow-hidden">
                <span className="relative z-10">STAKE GENE</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#9D4EDD]/10 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease_forwards]"></div>
              </button>
              <button className="bg-[#0A0A1A]/80 backdrop-blur-md border border-[#0A0A1A] text-[#B8C4E0] px-3 py-2 rounded-md hover:bg-[#0A1A2F] transition-colors tracking-wider text-sm">
                GET GENE
              </button>
            </div>
          </div>
        </div>

        {/* Staking Stats */}
        <div className="relative mb-8 bg-[#1A1A3A]/60 backdrop-blur-md border border-[#9D4EDD]/20 rounded-lg p-5 hover:border-[#9D4EDD]/40 transition-all duration-300 overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-[#9D4EDD]/20 group-hover:border-[#9D4EDD]/40 transition-all duration-300"></div>

          <CardHeader title="STAKING STATS" icon={<Zap size={18} />} color="[#FFD700]" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
            <div className="bg-[#0A0A1A]/60 rounded-lg p-4 border border-[#9D4EDD]/10">
              <div className="text-sm text-[#B8C4E0] mb-1">Initial Staked</div>
              <div className="text-xl font-bold text-white">
                {MOCK_USER.initialStaked} <span className="text-[#9D4EDD]">GENE</span>
              </div>
              <div className="mt-2 text-xs text-[#B8C4E0]">Staked on 2024-03-01</div>
            </div>

            <div className="bg-[#0A0A1A]/60 rounded-lg p-4 border border-[#9D4EDD]/10">
              <div className="text-sm text-[#B8C4E0] mb-1">Total APY Generated</div>
              <div className="text-xl font-bold text-white">
                {MOCK_USER.apy}% <span className="text-[#0096FF]">APY</span>
              </div>
              <div className="mt-2 text-xs text-[#B8C4E0]">
                +{MOCK_USER.totalStaked - MOCK_USER.initialStaked} GENE earned
              </div>
            </div>

            <div className="bg-[#0A0A1A]/60 rounded-lg p-4 border border-[#9D4EDD]/10">
              <div className="text-sm text-[#B8C4E0] mb-1">Penalties</div>
              <div className="text-xl font-bold text-[#FF5555]">
                {MOCK_USER.penalties} <span className="text-white">GENE</span>
              </div>
              <div className="flex items-center mt-2 text-xs text-[#B8C4E0]">
                <AlertTriangle size={12} className="text-[#FF5555] mr-1" />
                For missed challenges
              </div>
            </div>
          </div>
        </div>

        {/* Workout and Transactions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Available Workouts */}
          <div className="relative bg-[#1A1A3A]/60 backdrop-blur-md border border-[#9D4EDD]/20 rounded-lg p-5 hover:border-[#9D4EDD]/40 transition-all duration-300 overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-[#9D4EDD]/20 group-hover:border-[#9D4EDD]/40 transition-all duration-300"></div>

            <CardHeader title="AVAILABLE WORKOUTS" icon={<Activity size={18} />} color="[#0096FF]" />

            <div className="space-y-3 mt-2">
              {MOCK_WORKOUTS.map((workout) => (
                <div
                  key={workout.id}
                  className="relative bg-[#0A0A1A]/80 backdrop-blur-md border border-[#0A0A1A] rounded-md p-3 hover:bg-[#0A1A2F]/80 transition-colors group/item overflow-hidden"
                >
                  {/* Left accent bar with animated gradient */}
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#0096FF]/50 via-[#00E5FF]/30 to-[#0096FF]/50 animate-pulse"></div>

                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-[#E6EDF3] font-medium">{workout.name}</h3>
                      <p className="text-[#B8C4E0] text-xs">{workout.difficulty}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-[#0096FF] font-medium">+{workout.xpReward} XP</span>
                      <button className="bg-[#0A0A1A]/90 backdrop-blur-md border border-[#0096FF]/30 text-[#0096FF] px-3 py-1 rounded-md text-sm hover:bg-[#0A1A2F]/80 transition-colors group-hover/item:shadow-[0_0_10px_rgba(0,150,255,0.3)]">
                        START
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex justify-center">
              <button className="bg-[#0A0A1A]/80 backdrop-blur-md border border-[#0A0A1A] text-[#B8C4E0] px-4 py-2 rounded-md hover:bg-[#0A1A2F] transition-colors tracking-wider text-sm">
                VIEW ALL WORKOUTS
              </button>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="relative bg-[#1A1A3A]/60 backdrop-blur-md border border-[#9D4EDD]/20 rounded-lg p-5 hover:border-[#9D4EDD]/40 transition-all duration-300 overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-[#9D4EDD]/20 group-hover:border-[#9D4EDD]/40 transition-all duration-300"></div>

            <CardHeader title="RECENT TRANSACTIONS" icon={<Clock size={18} />} color="[#9D4EDD]" />

            <div className="space-y-3 mt-2">
              {MOCK_TRANSACTIONS.map((tx) => (
                <div
                  key={tx.id}
                  className="relative bg-[#0A0A1A]/80 backdrop-blur-md border border-[#0A0A1A] rounded-md p-3 hover:bg-[#0A1A2F]/80 transition-colors overflow-hidden"
                >
                  {/* Left accent bar with animated gradient */}
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#9D4EDD]/50 via-[#B14DFF]/30 to-[#9D4EDD]/50 animate-pulse"></div>

                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-[#E6EDF3] font-medium">{tx.type}</h3>
                      <p className="text-[#B8C4E0] text-xs">{tx.date}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-[#9D4EDD] font-medium">{tx.amount}</span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          tx.status === "Completed"
                            ? "bg-[#0A0A1A]/90 text-[#0096FF] border border-[#0096FF]/30"
                            : "bg-[#0A0A1A]/90 text-[#B8C4E0] border border-[#B8C4E0]/20"
                        }`}
                      >
                        {tx.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex justify-center">
              <button className="bg-[#0A0A1A]/80 backdrop-blur-md border border-[#0A0A1A] text-[#B8C4E0] px-4 py-2 rounded-md hover:bg-[#0A1A2F] transition-colors tracking-wider text-sm">
                VIEW ALL TRANSACTIONS
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Pattern */}
        <div className="flex justify-center mt-8">
          <div className="flex space-x-2">
            <div className="w-2 h-2 bg-[#9D4EDD]/20 rounded-full"></div>
            <div className="w-2 h-2 bg-[#0096FF]/40 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-[#9D4EDD]/20 rounded-full"></div>
            <div
              className="w-2 h-2 bg-[#0096FF]/40 rounded-full animate-pulse"
              style={{ animationDelay: "0.5s" }}
            ></div>
          </div>
        </div>
      </div>

      {/* Add keyframes for shine animation */}
      <style jsx global>{`
        @keyframes shine {
          100% {
            transform: translateX(100%);
          }
        }
        
        .grid-cols-15 {
          grid-template-columns: repeat(15, 1fr);
        }
      `}</style>
    </div>
  )
}

export default DashboardPage
