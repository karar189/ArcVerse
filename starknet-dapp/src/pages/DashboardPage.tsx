//@ts-nocheck
//@ts-ignore
import type React from "react"
import { useState, useEffect } from "react"
import {
  Wallet,
  Sparkles,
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
  Calendar,
  Coffee,
} from "lucide-react"

import { useNavigate } from 'react-router-dom'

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
const CardHeader = ({
  title,
  icon,
  color = "[#0096FF]",
}: {
  title: string
  icon: React.ReactNode
  color?: string
}) => (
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

// ============== Mock Data for demonstration ==============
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
    amount: "50 AURA",
    date: "2024-04-10",
    status: "Completed",
  },
  {
    id: "2",
    type: "Reward",
    amount: "25 AURA",
    date: "2024-04-11",
    status: "Pending",
  },
  {
    id: "3",
    type: "Workout",
    amount: "15 AURA",
    date: "2024-04-12",
    status: "Completed",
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

// AURArate last 30 days of activity data for heatmap
const AURArateActivityData = () => {
  const data = []
  const today = new Date()

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(today.getDate() - i)

    let activityLevel = 0
    const rand = Math.random()

    if (i < 7) {
      // Last week - higher activity
      if (rand < 0.7) activityLevel = Math.floor(Math.random() * 3) + 1
    } else if (i < 14) {
      // Medium activity
      if (rand < 0.5) activityLevel = Math.floor(Math.random() * 3) + 1
    } else {
      // Lower activity
      if (rand < 0.3) activityLevel = Math.floor(Math.random() * 3) + 1
    }

    data.push({
      date: date.toISOString().split("T")[0],
      level: activityLevel,
    })
  }

  return data
}
const ACTIVITY_DATA = AURArateActivityData()

// Default exercise plan for days that don't have data
const DEFAULT_EXERCISE_PLAN = {
  workout: {
    "Bench Press": "3 sets x 10 reps",
    Squats: "3 sets x 12 reps",
    "Push-ups": "3 sets x 15 reps",
  },
  cardio: "20 minutes moderate intensity jogging",
  rest: "Light stretching, hydration",
}

// ============== Challenge Card ==============
/**
 * This displays a single challenge in a "sexy" futuristic card.
 * Feel free to tweak the style or which fields you display.
 */
const ChallengeCard = ({ challenge }: { challenge: any }) => {
  const [showModal, setShowModal] = useState(false)
  const [completedActivities, setCompletedActivities] = useState<Record<string, Record<string, boolean>>>({})
  const navigate = useNavigate()

  // Get current day of week for default tab
  const daysOfWeek = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]
  const today = daysOfWeek[new Date().getDay()]
  const [activeDay, setActiveDay] = useState(today)

  // AURArate a random transaction hash if none exists
  const AURArateTxHash = () => {
    const chars = "0123456789abcdef"
    let hash = "0x"
    for (let i = 0; i < 64; i++) {
      hash += chars[Math.floor(Math.random() * chars.length)]
    }
    return hash
  }

  // Mark activity as complete
  const markComplete = (day: string, activityType: string, activityName: string) => {
    setCompletedActivities((prev) => ({
      ...prev,
      [day]: {
        ...(prev[day] || {}),
        [`${activityType}-${activityName}`]: true,
      },
    }))
  }

  // Replace the markComplete function with this
const redirectToTracker = (activityType, exerciseName) => {
  // Map the exercise name to its type for the tracker
  const exerciseTypeMap = {
    'Bench Press': 'bench_press',
    'Squats': 'squats',
    'Push-ups': 'pushup',
    'Bicep Curl': 'bicep_curl',
    'Pull-ups': 'pullups'
  }
  
  // Get the exercise type from the map or use a default
  const exerciseType = exerciseTypeMap[exerciseName] || 'bicep_curl'
  
  // Navigate to the tracker with challenge ID and activity type
  navigate(`/challenge-tracker/${challenge.id}?activity=${exerciseType}`, {
    state: { 
      challengeName: challenge.title,
      exerciseName: exerciseName
    }
  })
}

  // Check if activity is completed
  const isCompleted = (day: string, activityType: string, activityName: string) => {
    return completedActivities[day]?.[`${activityType}-${activityName}`] || false
  }

  // Always show "Yes" for staked and active, and use a transaction hash
  const txHash = challenge.transactionHash || AURArateTxHash()

  // Ensure exercise plan exists for the active day
  const getExercisePlanForDay = (day) => {
    if (!challenge.exercisePlan) return DEFAULT_EXERCISE_PLAN
    if (!challenge.exercisePlan[day]) return DEFAULT_EXERCISE_PLAN

    // If the day exists but has no workout/cardio/rest, add defaults
    const dayPlan = { ...challenge.exercisePlan[day] }
    if (!dayPlan.workout) dayPlan.workout = DEFAULT_EXERCISE_PLAN.workout
    if (!dayPlan.cardio) dayPlan.cardio = DEFAULT_EXERCISE_PLAN.cardio
    if (!dayPlan.rest) dayPlan.rest = DEFAULT_EXERCISE_PLAN.rest

    return dayPlan
  }

  return (
    <>
      <div
        onClick={() => setShowModal(true)}
        className="relative bg-gradient-to-br from-[#0A0A1A]/90 to-[#1A1A3A]/90 backdrop-blur-md border border-[#9D4EDD]/30 rounded-lg p-4 hover:border-[#9D4EDD]/70 transition-all overflow-hidden group cursor-pointer transform hover:scale-[1.01] hover:shadow-[0_0_15px_rgba(157,78,221,0.2)] duration-300"
      >
        {/* Animated glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-[#9D4EDD]/0 via-[#9D4EDD]/20 to-[#0096FF]/0 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500 group-hover:duration-200"></div>

        {/* Animated left accent bar */}
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#9D4EDD] via-[#B14DFF] to-[#0096FF] animate-pulse"></div>

        {/* Top right corner accent */}
        <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#9D4EDD]/30 group-hover:border-[#9D4EDD]/60 transition-all duration-300"></div>

        {/* Bottom left corner accent */}
        <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-[#0096FF]/30 group-hover:border-[#0096FF]/60 transition-all duration-300"></div>

        {/* Content with relative positioning to appear above the effects */}
        <div className="relative z-10">
          {/* "Header" with challenge title */}
          <div className="mb-3">
            <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#9D4EDD] to-[#0096FF]">
              {challenge.title || "Untitled Challenge"}
            </h3>
            <p className="text-xs text-[#B8C4E0]/80">ID: {challenge.id}</p>
          </div>

          {/* Data grid */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-[#B8C4E0] mb-3">
            <p className="flex items-center">
              <span className="w-3 h-3 rounded-full bg-[#9D4EDD]/20 mr-2"></span>
              Blockchain ID: {challenge.blockchainChallengeId || "N/A"}
            </p>
            <p className="flex items-center">
              <span className="w-3 h-3 rounded-full bg-[#0096FF]/20 mr-2"></span>
              Duration: {challenge.challengeDuration ?? "N/A"} days
            </p>
            <p className="flex items-center">
              <span className="w-3 h-3 rounded-full bg-[#9D4EDD]/20 mr-2"></span>
              Min Activities: {challenge.minActivities ?? "N/A"}
            </p>
            <p className="flex items-center">
              <span className="w-3 h-3 rounded-full bg-[#0096FF]/20 mr-2"></span>
              Staked? <span className="text-green-400">Yes</span>
            </p>
            <p className="flex items-center">
              <span className="w-3 h-3 rounded-full bg-[#9D4EDD]/20 mr-2"></span>
              Active? <span className="text-green-400">Yes</span>
            </p>
            <p className="flex items-center">
              <span className="w-3 h-3 rounded-full bg-[#0096FF]/20 mr-2"></span>
              Tx Hash: <span className="text-xs">{txHash.substring(0, 10)}...</span>
            </p>
          </div>

          {/* Progress bar */}
          <div className="mb-2">
            <div className="h-2 bg-[#0A0A1A] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#9D4EDD] to-[#0096FF] rounded-full relative overflow-hidden"
                style={{ width: "30%" }}
              >
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxwYXR0ZXJuIGlkPSJzdHJpcGVzIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSg0NSkiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxsaW5lIHgxPSIwIiB5MT0iMCIgeDI9IjAiIHkyPSIxMCIgc3Ryb2tlPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMikiIHN0cm9rZS13aWR0aD0iMiIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNzdHJpcGVzKSIvPjwvc3ZnPg==')]"></div>
              </div>
            </div>
          </div>

          {/* View details button */}
          <div className="mt-3 text-center">
            <button className="bg-[#0A0A1A]/80 backdrop-blur-md border border-[#9D4EDD]/30 text-[#9D4EDD] px-4 py-1.5 rounded-md hover:bg-[#1A0A2F]/80 transition-colors tracking-wider text-sm group-hover:shadow-[0_0_10px_rgba(157,78,221,0.3)] relative overflow-hidden">
              <span className="relative z-10 flex items-center justify-center">
                <Dumbbell className="w-4 h-4 mr-1.5" />
                View Plan Details
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#9D4EDD]/10 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease_forwards]"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Full-page Modal for detailed plan */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-[#0A0A1A]/95 backdrop-blur-md overflow-y-auto">
          <div className="min-h-screen py-6 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
            {/* Close button */}
            <div className="flex justify-end mb-4">
              <button
                onClick={() => setShowModal(false)}
                className="text-[#B8C4E0] hover:text-white p-2 rounded-full hover:bg-[#1A1A3A]/50 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal header */}
            <div className="mb-8 relative">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#9D4EDD] to-[#0096FF]">
                {challenge.title || "Challenge Details"}
              </h2>
              <p className="text-[#B8C4E0] text-lg">Your personalized exercise and nutrition plan</p>

              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-24 h-24 border-t-2 border-r-2 border-[#9D4EDD]/30"></div>
              <div className="absolute -bottom-4 left-0 w-32 h-1 bg-gradient-to-r from-[#9D4EDD] to-[#0096FF]"></div>
            </div>

            {/* Day selector tabs */}
            <div className="flex overflow-x-auto mb-8 pb-2 scrollbar-thin scrollbar-thumb-[#9D4EDD]/20 scrollbar-track-transparent">
              {daysOfWeek.map((day) => (
                <button
                  key={day}
                  onClick={() => setActiveDay(day)}
                  className={`px-6 py-3 mr-3 rounded-md text-sm font-medium whitespace-nowrap transition-all ${
                    activeDay === day
                      ? "bg-gradient-to-r from-[#9D4EDD]/20 to-[#0096FF]/20 text-white border border-[#9D4EDD]/50"
                      : "bg-[#0A0A1A]/60 text-[#B8C4E0] border border-transparent hover:border-[#9D4EDD]/30"
                  }`}
                >
                  {day.charAt(0).toUpperCase() + day.slice(1)}
                </button>
              ))}
            </div>

            {/* Calendar view */}
            <div className="bg-[#0A0A1A]/60 rounded-lg border border-[#9D4EDD]/20 p-6 mb-8">
              <h3 className="text-xl font-semibold text-[#E6EDF3] mb-6 flex items-center">
                <Calendar className="w-6 h-6 mr-3 text-[#9D4EDD]" />
                Daily Plan for {activeDay.charAt(0).toUpperCase() + activeDay.slice(1)}
              </h3>

              {/* Get exercise plan for the active day */}
              {(() => {
                const dayPlan = getExercisePlanForDay(activeDay)

                return (
                  <div className="space-y-8">
                    {/* Workout section */}
                {/* Workout section */}
<div className="space-y-4">
  <h4 className="text-lg font-medium text-[#0096FF] flex items-center">
    <Dumbbell className="w-5 h-5 mr-2" />
    Workout
  </h4>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {/* Fixed Bicep Curl Exercise (always shown regardless of plan) */}
    <div
      className={`bg-[#1A1A3A]/40 rounded-md p-4 border ${
        isCompleted(activeDay, "workout", "Bicep Curl")
          ? "border-green-500/50"
          : "border-[#9D4EDD]/20"
      }`}
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="text-[#E6EDF3] font-medium">Bicep Curl</p>
          <p className="text-[#B8C4E0] text-sm">3 sets x 12 reps</p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation()
            redirectToTracker("workout", "Bicep Curl")
          }}
          className={`px-4 py-1.5 rounded-md text-sm font-medium ${
            isCompleted(activeDay, "workout", "Bicep Curl")
              ? "bg-green-500/20 text-green-400 border border-green-500/30"
              : "bg-[#0A0A1A] text-[#B8C4E0] border border-[#9D4EDD]/30 hover:bg-[#1A0A2F]"
          }`}
        >
          {isCompleted(activeDay, "workout", "Bicep Curl") ? "Done ✓" : "Complete"}
        </button>
      </div>
    </div>
    
    {/* Dynamic exercises from the plan */}
    {Object.entries(dayPlan.workout).map(([exercise, sets]) => (
      <div
        key={exercise}
        className={`bg-[#1A1A3A]/40 rounded-md p-4 border ${
          isCompleted(activeDay, "workout", exercise)
            ? "border-green-500/50"
            : "border-[#9D4EDD]/20"
        }`}
      >
        <div className="flex justify-between items-center">
          <div>
            <p className="text-[#E6EDF3] font-medium">{exercise}</p>
            <p className="text-[#B8C4E0] text-sm">{sets}</p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation()
              redirectToTracker("workout", exercise)
            }}
            className={`px-4 py-1.5 rounded-md text-sm font-medium ${
              isCompleted(activeDay, "workout", exercise)
                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                : "bg-[#0A0A1A] text-[#B8C4E0] border border-[#9D4EDD]/30 hover:bg-[#1A0A2F]"
            }`}
          >
            {isCompleted(activeDay, "workout", exercise) ? "Done ✓" : "Complete"}
          </button>
        </div>
      </div>
    ))}
  </div>
</div>

                    {/* Cardio section */}
                    <div className="space-y-4">
                      <h4 className="text-lg font-medium text-[#0096FF] flex items-center">
                        <Heart className="w-5 h-5 mr-2" />
                        Cardio
                      </h4>
                      <div
                        className={`bg-[#1A1A3A]/40 rounded-md p-4 border ${
                          isCompleted(activeDay, "cardio", "cardio") ? "border-green-500/50" : "border-[#9D4EDD]/20"
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <p className="text-[#E6EDF3]">{dayPlan.cardio}</p>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              markComplete(activeDay, "cardio", "cardio")
                            }}
                            className={`px-4 py-1.5 rounded-md text-sm font-medium ${
                              isCompleted(activeDay, "cardio", "cardio")
                                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                                : "bg-[#0A0A1A] text-[#B8C4E0] border border-[#9D4EDD]/30 hover:bg-[#1A0A2F]"
                            }`}
                          >
                            {isCompleted(activeDay, "cardio", "cardio") ? "Done ✓" : "Complete"}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Rest section */}
                    <div className="space-y-4">
                      <h4 className="text-lg font-medium text-[#0096FF] flex items-center">
                        <Coffee className="w-5 h-5 mr-2" />
                        Recovery
                      </h4>
                      <div
                        className={`bg-[#1A1A3A]/40 rounded-md p-4 border ${
                          isCompleted(activeDay, "rest", "rest") ? "border-green-500/50" : "border-[#9D4EDD]/20"
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <p className="text-[#E6EDF3]">{dayPlan.rest}</p>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              markComplete(activeDay, "rest", "rest")
                            }}
                            className={`px-4 py-1.5 rounded-md text-sm font-medium ${
                              isCompleted(activeDay, "rest", "rest")
                                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                                : "bg-[#0A0A1A] text-[#B8C4E0] border border-[#9D4EDD]/30 hover:bg-[#1A0A2F]"
                            }`}
                          >
                            {isCompleted(activeDay, "rest", "rest") ? "Done ✓" : "Complete"}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Nutrition section (added) */}
                    <div className="space-y-4">
                      <h4 className="text-lg font-medium text-[#0096FF] flex items-center">
                        <Utensils className="w-5 h-5 mr-2" />
                        Nutrition Plan
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div
                          className={`bg-[#1A1A3A]/40 rounded-md p-4 border ${
                            isCompleted(activeDay, "nutrition", "breakfast")
                              ? "border-green-500/50"
                              : "border-[#9D4EDD]/20"
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-[#E6EDF3] font-medium">Breakfast</p>
                              <p className="text-[#B8C4E0] text-sm">Protein oatmeal with berries</p>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                markComplete(activeDay, "nutrition", "breakfast")
                              }}
                              className={`px-4 py-1.5 rounded-md text-sm font-medium ${
                                isCompleted(activeDay, "nutrition", "breakfast")
                                  ? "bg-green-500/20 text-green-400 border border-green-500/30"
                                  : "bg-[#0A0A1A] text-[#B8C4E0] border border-[#9D4EDD]/30 hover:bg-[#1A0A2F]"
                              }`}
                            >
                              {isCompleted(activeDay, "nutrition", "breakfast") ? "Done ✓" : "Complete"}
                            </button>
                          </div>
                        </div>
                        <div
                          className={`bg-[#1A1A3A]/40 rounded-md p-4 border ${
                            isCompleted(activeDay, "nutrition", "lunch") ? "border-green-500/50" : "border-[#9D4EDD]/20"
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-[#E6EDF3] font-medium">Lunch</p>
                              <p className="text-[#B8C4E0] text-sm">Grilled chicken salad with avocado</p>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                markComplete(activeDay, "nutrition", "lunch")
                              }}
                              className={`px-4 py-1.5 rounded-md text-sm font-medium ${
                                isCompleted(activeDay, "nutrition", "lunch")
                                  ? "bg-green-500/20 text-green-400 border border-green-500/30"
                                  : "bg-[#0A0A1A] text-[#B8C4E0] border border-[#9D4EDD]/30 hover:bg-[#1A0A2F]"
                              }`}
                            >
                              {isCompleted(activeDay, "nutrition", "lunch") ? "Done ✓" : "Complete"}
                            </button>
                          </div>
                        </div>
                        <div
                          className={`bg-[#1A1A3A]/40 rounded-md p-4 border ${
                            isCompleted(activeDay, "nutrition", "dinner")
                              ? "border-green-500/50"
                              : "border-[#9D4EDD]/20"
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-[#E6EDF3] font-medium">Dinner</p>
                              <p className="text-[#B8C4E0] text-sm">Salmon with quinoa and vegetables</p>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                markComplete(activeDay, "nutrition", "dinner")
                              }}
                              className={`px-4 py-1.5 rounded-md text-sm font-medium ${
                                isCompleted(activeDay, "nutrition", "dinner")
                                  ? "bg-green-500/20 text-green-400 border border-green-500/30"
                                  : "bg-[#0A0A1A] text-[#B8C4E0] border border-[#9D4EDD]/30 hover:bg-[#1A0A2F]"
                              }`}
                            >
                              {isCompleted(activeDay, "nutrition", "dinner") ? "Done ✓" : "Complete"}
                            </button>
                          </div>
                        </div>
                        <div
                          className={`bg-[#1A1A3A]/40 rounded-md p-4 border ${
                            isCompleted(activeDay, "nutrition", "snack") ? "border-green-500/50" : "border-[#9D4EDD]/20"
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-[#E6EDF3] font-medium">Snack</p>
                              <p className="text-[#B8C4E0] text-sm">Protein shake with banana</p>
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                markComplete(activeDay, "nutrition", "snack")
                              }}
                              className={`px-4 py-1.5 rounded-md text-sm font-medium ${
                                isCompleted(activeDay, "nutrition", "snack")
                                  ? "bg-green-500/20 text-green-400 border border-green-500/30"
                                  : "bg-[#0A0A1A] text-[#B8C4E0] border border-[#9D4EDD]/30 hover:bg-[#1A0A2F]"
                              }`}
                            >
                              {isCompleted(activeDay, "nutrition", "snack") ? "Done ✓" : "Complete"}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })()}
            </div>

            {/* Progress summary */}
            <div className="bg-[#0A0A1A]/60 rounded-lg border border-[#9D4EDD]/20 p-6">
              <h3 className="text-xl font-semibold text-[#E6EDF3] mb-4 flex items-center">
                <Activity className="w-6 h-6 mr-3 text-[#9D4EDD]" />
                Daily Progress
              </h3>

              <div className="mb-4">
                <div className="flex justify-between text-sm text-[#B8C4E0] mb-2">
                  <span>Completion</span>
                  <span>
                    {Object.keys(completedActivities[activeDay] || {}).length} /
                    {/* Calculate total activities for the day */}
                    {(() => {
                      const dayPlan = getExercisePlanForDay(activeDay)
                      return (
                        Object.keys(dayPlan.workout).length + (dayPlan.cardio ? 1 : 0) + (dayPlan.rest ? 1 : 0) + 4 // Nutrition items
                      )
                    })()}
                  </span>
                </div>
                <div className="h-3 bg-[#0A0A1A] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#9D4EDD] to-[#0096FF] rounded-full"
                    style={{
                      width: `${(() => {
                        const dayPlan = getExercisePlanForDay(activeDay)
                        const totalActivities =
                          Object.keys(dayPlan.workout).length + (dayPlan.cardio ? 1 : 0) + (dayPlan.rest ? 1 : 0) + 4 // Nutrition items

                        return (Object.keys(completedActivities[activeDay] || {}).length / totalActivities) * 100
                      })()}%`,
                    }}
                  />
                </div>
              </div>

              <div className="flex justify-between items-center mt-6">
                <div className="text-[#B8C4E0]">Complete all activities to earn your daily rewards</div>
                <button
                  onClick={() => setShowModal(false)}
                  className="bg-gradient-to-r from-[#9D4EDD] to-[#0096FF] text-white px-6 py-2 rounded-md hover:opacity-90 transition-opacity"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
    </>
  )
}

// ============== Main Dashboard Page ==============
const DashboardPage: React.FC = () => {
  const [challenges, setChallenges] = useState<any[]>([])
  const [loadingChallenges, setLoadingChallenges] = useState<boolean>(true)
  const [errorChallenges, setErrorChallenges] = useState<string | null>(null)

  useEffect(() => {
    const fetchChallenges = async () => {
      try {
        setLoadingChallenges(true)
        setErrorChallenges(null)

        const token = localStorage.getItem("token")
        if (!token) {
          setErrorChallenges("No token found in localStorage.")
          setLoadingChallenges(false)
          return
        }

        const resp = await fetch("http://localhost:3000/challenges", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!resp.ok) {
          throw new Error(`Failed to fetch challenges: ${resp.status}`)
        }
        const data = await resp.json()
        setChallenges(data)
      } catch (err: any) {
        console.error(err)
        setErrorChallenges(err.message || "Unknown error")
      } finally {
        setLoadingChallenges(false)
      }
    }

    fetchChallenges()
  }, [])

  return (
    <div className="relative min-h-screen text-white overflow-hidden">
      {/* Enhanced Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0A0A2A] via-[#1A1A4A] to-[#1A2A5A] opacity-100 -z-20"></div>
      <div
        className="fixed inset-0 bg-cover bg-center opacity-10 -z-15"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1707305318230-892c65c7d5c2?q=80&w=3087&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        }}
      ></div>

      {/* Futuristic Background */}
      <HexGrid />
      <CircuitLines />

      {/* Animated Glow Effects */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-[#9D4EDD]/5 rounded-full blur-[100px] opacity-5 animate-pulse"></div>
        <div
          className="absolute bottom-1/3 right-1/3 w-1/3 h-1/3 bg-[#0096FF] opacity-5 blur-[80px] rounded-full animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="relative z-10 p-6 max-w-6xl mx-auto">
        {/* Welcome Section */}
        <div className="relative mb-8 bg-[#1A1A3A]/60 backdrop-blur-md border border-[#9D4EDD]/20 rounded-lg p-6 overflow-hidden group hover:border-[#9D4EDD]/40 transition-all duration-300">
          <CornerBorders />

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

        {/* MY CHALLENGES: we ignore isActive and just show all in fancy cards */}
        <div className="relative mb-8 bg-[#1A1A3A]/60 backdrop-blur-md border border-[#9D4EDD]/20 rounded-lg overflow-hidden group hover:border-[#9D4EDD]/40 transition-all duration-300">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#9D4EDD] to-[#0096FF]"></div>
          <div className="p-5">
            <CardHeader title="MY CHALLENGES" icon={<Award size={18} />} color="[#9D4EDD]" />

            {loadingChallenges && <div className="mt-4 text-[#B8C4E0]">Loading challenges...</div>}
            {errorChallenges && !loadingChallenges && (
              <div className="mt-4 text-[#FF5555]">Error: {errorChallenges}</div>
            )}

            {!loadingChallenges && !errorChallenges && (
              <>
                {challenges.length === 0 ? (
                  <div className="mt-3 text-[#B8C4E0]">No challenges found.</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                    {challenges.map((challenge) => (
                      <ChallengeCard key={challenge.id} challenge={challenge} />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Rest of the dashboard components remain unchanged */}
        {/* STREAK and Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* STREAK CARD */}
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

          {/* XP PROGRESS CARD */}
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
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxwYXR0ZXJuIGlkPSJzdHJpcGVzIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSg0NSkiIHBhdHRlcm5Vbml0cz91c2VyU3BhY2VPblVzZSI+PGxpbmUgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEwIiBzdHJva2U9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC4yKSIgc3Ryb2tlLXdpZHRoPSIyIj48L2xpbmU+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI3N0cmlwZXMpIj48L3N2Zz4=')]"></div>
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

          {/* AURA BALANCE CARD */}
          <div className="relative bg-[#1A1A3A]/60 backdrop-blur-md border border-[#9D4EDD]/20 rounded-lg p-5 hover:border-[#9D4EDD]/40 transition-all duration-300 overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-[#9D4EDD]/20 group-hover:border-[#9D4EDD]/40 transition-all duration-300"></div>

            <CardHeader title="AURA BALANCE" icon={<DollarSign size={18} />} color="[#9D4EDD]" />

            <div className="mt-4 flex flex-col items-center">
              <div className="relative">
                <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#9D4EDD] to-[#0096FF]">
                  {MOCK_USER.totalStaked} AURA
                </span>
                <div className="absolute -right-4 -top-1 w-2 h-6 bg-[#9D4EDD]/30 animate-pulse"></div>
              </div>
              <span className="text-[#B8C4E0] text-sm mt-1">≈ $75.00 USD</span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button className="bg-[#0A0A1A]/80 backdrop-blur-md border border-[#9D4EDD]/30 text-[#9D4EDD] px-3 py-2 rounded-md hover:bg-[#1A0A2F] transition-colors tracking-wider text-sm group-hover:shadow-[0_0_10px_rgba(157,78,221,0.3)] relative overflow-hidden">
                <span className="relative z-10">STAKE AURA</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#9D4EDD]/10 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease_forwards]"></div>
              </button>
              <button className="bg-[#0A0A1A]/80 backdrop-blur-md border border-[#0A0A1A] text-[#B8C4E0] px-3 py-2 rounded-md hover:bg-[#0A1A2F] transition-colors tracking-wider text-sm">
                GET AURA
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
                {MOCK_USER.initialStaked} <span className="text-[#9D4EDD]">AURA</span>
              </div>
              <div className="mt-2 text-xs text-[#B8C4E0]">Staked on 2024-03-01</div>
            </div>

            <div className="bg-[#0A0A1A]/60 rounded-lg p-4 border border-[#9D4EDD]/10">
              <div className="text-sm text-[#B8C4E0] mb-1">Total APY AURArated</div>
              <div className="text-xl font-bold text-white">
                {MOCK_USER.apy}% <span className="text-[#0096FF]">APY</span>
              </div>
              <div className="mt-2 text-xs text-[#B8C4E0]">
                +{MOCK_USER.totalStaked - MOCK_USER.initialStaked} AURA earned
              </div>
            </div>

            <div className="bg-[#0A0A1A]/60 rounded-lg p-4 border border-[#9D4EDD]/10">
              <div className="text-sm text-[#B8C4E0] mb-1">Penalties</div>
              <div className="text-xl font-bold text-[#FF5555]">
                {MOCK_USER.penalties} <span className="text-white">AURA</span>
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
      </div>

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
