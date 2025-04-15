//@ts-nocheck
//@ts-ignore
import React, {useEffect, useRef, useState } from 'react';
import { CallData, cairo ,num, shortString} from "starknet";
import { Send, Bot, CheckCircle, XCircle, ChevronLeft, ChevronRight, Calendar, Dumbbell, Coffee, Droplet, Wallet, LogIn, DollarSign, AlertTriangle, Loader  } from 'lucide-react';
import { useAccount, useConnect, useContractWrite } from '@starknet-react/core';
import { StarknetkitConnector } from 'starknetkit';

// At the top of your imports, add:
import { useFitnessStakingContract } from '../contracts/FitnessStakingContract';
import { CONTRACT_ADDRESS } from '../contracts/FitnessStakingContract';

import { stringToFelt252 } from '../contracts/FitnessStakingContract';

interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

interface UserFitnessData {
  age: number;
  height: number;
  weight: number;
  gender: string;
  goal: string;
  timeline: number;
  fitness_level: string;
  limitations?: string;
}

interface DailyRoutine {
  workout: string[];
  cardio: string;
  rest: string;
}

interface WeekRoutines {
  [day: string]: DailyRoutine;
}

interface FitnessPlan {
  plan_id: string;
  created_at: string;
  summary: string;
  daily_routines: {
    [week: string]: WeekRoutines;
  };
  nutrition_plan: {
    daily_calories: number;
    macros: {
      protein: number;
      carbs: number;
      fats: number;
    };
    meal_plan: {
      breakfast: string[];
      lunch: string[];
      dinner: string[];
      snacks: string[];
    };
    hydration: string;
  };
  progress_tracking: {
    metrics_to_track: string[];
    milestone_expectations: {
      [period: string]: string;
    };
  };
}

// Assessment questions to gather user data
const ASSESSMENT_QUESTIONS = [
  {
    id: 'age',
    type: 'number',
    question: "What is your age?",
    validate: (value: number) => value >= 16 && value <= 80
  },
  {
    id: 'height',
    type: 'number',
    question: "What is your height in centimeters?",
    validate: (value: number) => value >= 120 && value <= 220
  },
  {
    id: 'weight',
    type: 'number',
    question: "What is your weight in kilograms?",
    validate: (value: number) => value >= 30 && value <= 200
  },
  {
    id: 'gender',
    type: 'select',
    question: "What is your gender?",
    options: ['male', 'female', 'other']
  },
  {
    id: 'fitness_level',
    type: 'select',
    question: "How would you describe your current fitness level?",
    options: ['beginner', 'intermediate', 'advanced']
  },
  {
    id: 'goal',
    type: 'text',
    question: "What is your fitness goal? Please be specific (e.g., 'lose 10kg in 3 months', 'build muscle mass', 'run a 5k')",
    validate: (value: string) => value.length >= 5 && value.length <= 200
  },
  {
    id: 'timeline',
    type: 'number',
    question: "How many months do you want to achieve this goal in? (1-12 months)",
    validate: (value: number) => value >= 1 && value <= 12
  },
  {
    id: 'limitations',
    type: 'text',
    question: "Do you have any physical limitations or health concerns? (Type 'none' if none)",
    optional: true
  }
];

const IntegratedFitnessApp: React.FC = () => {
  // Chat and assessment state
  const [userData, setUserData] = useState<Partial<UserFitnessData>>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [assessmentComplete, setAssessmentComplete] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [fitnessPlan, setFitnessPlan] = useState<FitnessPlan | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'initial',
      type: 'ai',
      content: "Hi there! I'm your AI fitness coach. Let's create a personalized fitness plan tailored just for you. I'll ask you a few questions to understand your fitness journey.",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [showCalendar, setShowCalendar] = useState(false);
  const chatEndRef = useRef<null | HTMLDivElement>(null);

  // Calendar state
  const [currentWeek, setCurrentWeek] = useState<string>('week1');
  const [showNutrition, setShowNutrition] = useState<boolean>(false);

  // Scroll to bottom of chat
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Add initial question
  useEffect(() => {
    if (messages.length === 1) {
      const firstQuestion = ASSESSMENT_QUESTIONS[0];
      const aiMessage: ChatMessage = {
        id: `ai-question-0`,
        type: 'ai',
        content: firstQuestion.question,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
    }
  }, []);

  // Function to generate fitness plan through API
  const generateFitnessPlan = async (data: UserFitnessData) => {
    setIsLoading(true);
    try {
      // CHANGE THIS TO YOUR ACTUAL ENDPOINT
      const response = await fetch('http://34.93.71.140:8884/generate-plan/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const plan = await response.json();
      setFitnessPlan(plan);
      return plan;
    } catch (error) {
      console.error('Failed to generate fitness plan:', error);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  // Handle user response
  const handleUserResponse = async (response: string | number) => {
    const currentQuestion = ASSESSMENT_QUESTIONS[currentQuestionIndex];

    // Validate response if needed
    if (currentQuestion.validate && !currentQuestion.validate(response as never)) {
      const validationMessage: ChatMessage = {
        id: `validation-${Date.now()}`,
        type: 'ai',
        content: `Please provide a valid response for this question.`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, validationMessage]);
      return;
    }
    
    // Add user message to chat
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      type: 'user',
      content: response.toString(),
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);

    // Update user data
    const updatedUserData = {
      ...userData,
      [currentQuestion.id]: response
    };
    setUserData(updatedUserData);

    // Move to next question or complete assessment
    if (currentQuestionIndex < ASSESSMENT_QUESTIONS.length - 1) {
      const nextQuestion = ASSESSMENT_QUESTIONS[currentQuestionIndex + 1];
      
      // Add AI question message
      const aiMessage: ChatMessage = {
        id: `ai-question-${currentQuestionIndex + 1}`,
        type: 'ai',
        content: nextQuestion.question,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Assessment complete
      setAssessmentComplete(true);
      
      const processingMessage: ChatMessage = {
        id: 'processing',
        type: 'ai',
        content: "Great! I've gathered all the information. Let me analyze your profile and create a personalized fitness plan. This might take a moment...",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, processingMessage]);

      // Make API call to generate fitness plan
      const plan = await generateFitnessPlan(updatedUserData as UserFitnessData);
      
      if (plan) {
        // Set the plan in local state
        setFitnessPlan(plan);
        
        // Format plan summary for display
        const planSummaryMessage: ChatMessage = {
          id: 'plan-summary',
          type: 'ai',
          content: `✅ Your personalized fitness plan is ready!\n\n🎯 Plan Summary: ${plan.summary}\n\n📋 Key details:\n- Daily calories: ${plan.nutrition_plan.daily_calories} calories\n- Hydration: ${plan.nutrition_plan.hydration}\n- Progress Metrics: ${plan.progress_tracking.metrics_to_track.join(', ')}\n\nWould you like to view your complete plan in calendar format?`,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, planSummaryMessage]);
      } else {
        // Error message if plan generation failed
        const errorMessage: ChatMessage = {
          id: 'error',
          type: 'ai',
          content: "I'm sorry, I encountered an issue while creating your fitness plan. Please try again later.",
          timestamp: new Date()
        };
        setMessages(prev => [...prev, errorMessage]);
      }
    }
    
    // Clear input field
    setInputValue("");
  };

  // Handle plan confirmation
  const handlePlanConfirmation = (confirmed: boolean) => {
    if (confirmed) {
      // Add user confirmation message
      const confirmationMessage: ChatMessage = {
        id: 'plan-confirmed',
        type: 'user',
        content: "Yes, show me my fitness plan calendar!",
        timestamp: new Date()
      };
      
      // Add AI response
      const aiResponseMessage: ChatMessage = {
        id: 'plan-start-response',
        type: 'ai',
        content: "Fantastic! Here's your personalized fitness plan calendar. You can navigate between weeks, view workout details, and check your nutrition plan.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, confirmationMessage, aiResponseMessage]);
      
      // Show the calendar view
      setShowCalendar(true);
    } else {
      // User wants to chat more
      const reviewLaterMessage: ChatMessage = {
        id: 'plan-postponed',
        type: 'user',
        content: "Not right now, I'd like to ask more questions.",
        timestamp: new Date()
      };
      
      const aiResponseMessage: ChatMessage = {
        id: 'plan-review-later',
        type: 'ai',
        content: "No problem! Your plan is ready whenever you want to see it. How else can I help you with your fitness journey?",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, reviewLaterMessage, aiResponseMessage]);
    }
  };

  // Handle text input
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  // Handle input submission
  const handleInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      handleUserResponse(inputValue);
    }
  };

  // Toggle between chat and calendar views
  const toggleView = () => {
    setShowCalendar(!showCalendar);
  };

  // Calendar navigation functions
  const goToPreviousWeek = () => {
    if (fitnessPlan) {
      const weeks = Object.keys(fitnessPlan.daily_routines);
      const currentWeekIndex = weeks.indexOf(currentWeek);
      if (currentWeekIndex > 0) {
        setCurrentWeek(weeks[currentWeekIndex - 1]);
      }
    }
  };
  
  const goToNextWeek = () => {
    if (fitnessPlan) {
      const weeks = Object.keys(fitnessPlan.daily_routines);
      const currentWeekIndex = weeks.indexOf(currentWeek);
      if (currentWeekIndex < weeks.length - 1) {
        setCurrentWeek(weeks[currentWeekIndex + 1]);
      }
    }
  };

  // Format day name
  const formatDayName = (day: string) => {
    return day.charAt(0).toUpperCase() + day.slice(1);
  };
  
  // Get week display
  const getWeekDisplay = () => {
    const weekNum = parseInt(currentWeek.replace('week', ''));
    return `Week ${weekNum}`;
  };

  // Function to capitalize first letter
  const capitalize = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  // Render input based on question type
  const renderInput = () => {
    // If assessment is complete and we have a plan, show confirmation buttons
    if (assessmentComplete && fitnessPlan) {
      return (
        <div className="grid grid-cols-2 gap-2">
          <button 
            className="p-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center justify-center"
            onClick={() => handlePlanConfirmation(true)}
          >
            <CheckCircle className="mr-2" /> View Plan Calendar
          </button>
          <button 
            className="p-2 bg-gray-600 text-white rounded hover:bg-gray-700 flex items-center justify-center"
            onClick={() => handlePlanConfirmation(false)}
          >
            <XCircle className="mr-2" /> Continue Chatting
          </button>
        </div>
      );
    }

    // Show loading spinner
    if (isLoading) {
      return (
        <div className="flex justify-center items-center p-4">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      );
    }

    // Otherwise, ask assessment question
    const currentQuestion = ASSESSMENT_QUESTIONS[currentQuestionIndex];

    switch(currentQuestion.type) {
      case 'number':
        return (
          <form onSubmit={handleInputSubmit} className="flex">
            <input 
              type="number" 
              className="flex-grow p-2 rounded-l bg-gray-700 text-white"
              placeholder="Enter a number"
              value={inputValue}
              onChange={handleInputChange}
            />
            <button 
              type="submit"
              className="p-2 bg-blue-600 text-white rounded-r hover:bg-blue-700 flex items-center justify-center"
            >
              <Send size={20} />
            </button>
          </form>
        );
      case 'text':
        return (
          <form onSubmit={handleInputSubmit} className="flex">
            <input 
              type="text" 
              className="flex-grow p-2 rounded-l bg-gray-700 text-white"
              placeholder="Type your answer"
              value={inputValue}
              onChange={handleInputChange}
            />
            <button 
              type="submit"
              className="p-2 bg-blue-600 text-white rounded-r hover:bg-blue-700 flex items-center justify-center"
            >
              <Send size={20} />
            </button>
          </form>
        );
      case 'select':
        return (
          <div className="grid grid-cols-2 gap-2">
            {currentQuestion.options.map(option => (
              <button 
                key={option}
                className="p-2 bg-blue-700 text-white rounded hover:bg-blue-600"
                onClick={() => handleUserResponse(option)}
              >
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </button>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  // Render the calendar view
  const renderCalendarView = () => {
    if (!fitnessPlan) return null;

    return (
      <div className="bg-gray-900 text-white rounded-lg shadow-lg p-4 max-w-5xl mx-auto">
        {/* Header with toggle button */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-blue-400">Your Fitness Plan</h2>
          <button
            className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center"
            onClick={toggleView}
          >
            <Bot className="mr-2" size={18} /> Return to Chat
          </button>
        </div>

        {/* Plan Summary */}
        <div className="mb-6">
          <p className="text-gray-300">{fitnessPlan.summary}</p>
        </div>
        
        {/* Week Navigation */}
        <div className="flex justify-between items-center mb-6">
          <button 
            onClick={goToPreviousWeek}
            disabled={Object.keys(fitnessPlan.daily_routines).indexOf(currentWeek) === 0}
            className={`p-2 rounded ${
              Object.keys(fitnessPlan.daily_routines).indexOf(currentWeek) === 0 
                ? 'text-gray-500 cursor-not-allowed' 
                : 'text-blue-400 hover:bg-gray-800'
            }`}
          >
            <ChevronLeft size={24} />
          </button>
          
          <div className="flex items-center">
            <Calendar className="mr-2 text-blue-400" />
            <h3 className="text-xl font-semibold">{getWeekDisplay()}</h3>
          </div>
          
          <button 
            onClick={goToNextWeek}
            disabled={
              Object.keys(fitnessPlan.daily_routines).indexOf(currentWeek) === 
              Object.keys(fitnessPlan.daily_routines).length - 1
            }
            className={`p-2 rounded ${
              Object.keys(fitnessPlan.daily_routines).indexOf(currentWeek) === 
              Object.keys(fitnessPlan.daily_routines).length - 1
                ? 'text-gray-500 cursor-not-allowed' 
                : 'text-blue-400 hover:bg-gray-800'
            }`}
          >
            <ChevronRight size={24} />
          </button>
        </div>
        
        {/* Calendar Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {fitnessPlan.daily_routines[currentWeek] && 
            Object.entries(fitnessPlan.daily_routines[currentWeek]).map(([day, routine]) => (
              <div key={day} className="bg-gray-800 rounded-lg p-4 flex flex-col h-full">
                <h4 className="text-lg font-semibold text-blue-300 mb-3 pb-2 border-b border-gray-700">
                  {formatDayName(day)}
                </h4>
                
                <div className="flex-grow">
                  <div className="mb-4">
                    <div className="flex items-center mb-2">
                      <Dumbbell size={18} className="mr-2 text-green-400" />
                      <h5 className="font-medium text-green-300">Workout</h5>
                    </div>
                    <ul className="pl-7 list-disc text-gray-300">
                      {routine.workout.map((exercise, index) => (
                        <li key={index} className="mb-1">{exercise}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex items-start mb-2">
                      <svg className="w-5 h-5 mr-2 text-red-400 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 20V10M12 20V4M6 20v-6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <div>
                        <h5 className="font-medium text-red-300">Cardio</h5>
                        <p className="text-gray-300">{routine.cardio}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-start mb-2">
                      <Coffee size={18} className="mr-2 text-purple-400 mt-0.5" />
                      <div>
                        <h5 className="font-medium text-purple-300">Rest & Recovery</h5>
                        <p className="text-gray-300">{routine.rest}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
        
        {/* Nutrition Toggle */}
        <div className="mb-4">
          <button 
            onClick={() => setShowNutrition(!showNutrition)}
            className="flex items-center justify-center w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition-colors"
          >
            {showNutrition ? 'Hide' : 'Show'} Nutrition Plan
            <ChevronDown 
              className={`ml-2 transition-transform ${showNutrition ? 'rotate-180' : ''}`} 
              size={18} 
            />
          </button>
        </div>
        
        {/* Nutrition Section */}
        {showNutrition && (
          <div className="bg-gray-800 rounded-lg p-5 mb-6">
            <h3 className="text-xl font-semibold text-blue-400 mb-4">Nutrition Plan</h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <div className="mb-4">
                  <h4 className="text-lg font-medium text-blue-300 mb-2">Daily Targets</h4>
                  <div className="bg-gray-700 rounded p-3">
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-300">Calories:</span>
                      <span className="font-medium text-white">
                        {fitnessPlan.nutrition_plan.daily_calories} cal
                      </span>
                    </div>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-300">Protein:</span>
                      <span className="font-medium text-white">
                        {fitnessPlan.nutrition_plan.macros.protein}g
                      </span>
                    </div>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-300">Carbs:</span>
                      <span className="font-medium text-white">
                        {fitnessPlan.nutrition_plan.macros.carbs}g
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Fats:</span>
                      <span className="font-medium text-white">
                        {fitnessPlan.nutrition_plan.macros.fats}g
                      </span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center mb-2">
                    <Droplet className="mr-2 text-blue-400" size={18} />
                    <h4 className="text-lg font-medium text-blue-300">Hydration</h4>
                  </div>
                  <p className="text-gray-300">{fitnessPlan.nutrition_plan.hydration}</p>
                </div>
              </div>
              
              <div>
                <h4 className="text-lg font-medium text-blue-300 mb-2">
                  Meal Suggestions
                </h4>
                
                <div className="space-y-3">
                  <div className="bg-gray-700 rounded p-3">
                    <h5 className="font-medium text-yellow-300 mb-1">Breakfast</h5>
                    <ul className="text-gray-300 pl-5 list-disc">
                      {fitnessPlan.nutrition_plan.meal_plan.breakfast.map((meal, index) => (
                        <li key={index}>{meal}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-gray-700 rounded p-3">
                    <h5 className="font-medium text-green-300 mb-1">Lunch</h5>
                    <ul className="text-gray-300 pl-5 list-disc">
                      {fitnessPlan.nutrition_plan.meal_plan.lunch.map((meal, index) => (
                        <li key={index}>{meal}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-gray-700 rounded p-3">
                    <h5 className="font-medium text-blue-300 mb-1">Dinner</h5>
                    <ul className="text-gray-300 pl-5 list-disc">
                      {fitnessPlan.nutrition_plan.meal_plan.dinner.map((meal, index) => (
                        <li key={index}>{meal}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-gray-700 rounded p-3">
                    <h5 className="font-medium text-purple-300 mb-1">Snacks</h5>
                    <ul className="text-gray-300 pl-5 list-disc">
                      {fitnessPlan.nutrition_plan.meal_plan.snacks.map((snack, index) => (
                        <li key={index}>{snack}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Progress Tracking */}
        <div className="bg-gray-800 rounded-lg p-5">
          <h3 className="text-xl font-semibold text-blue-400 mb-4">
            Progress Tracking
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-lg font-medium text-blue-300 mb-2">
                Metrics to Track
              </h4>
              <ul className="pl-5 list-disc text-gray-300">
                {fitnessPlan.progress_tracking.metrics_to_track.map(
                  (metric, index) => (
                    <li key={index} className="mb-1">
                      {metric}
                    </li>
                  )
                )}
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-medium text-blue-300 mb-2">
                Milestone Expectations
              </h4>
              <div className="space-y-3">
                {Object.entries(fitnessPlan.progress_tracking.milestone_expectations).map(([period, expectation]) => (
                  <div key={period} className="bg-gray-700 rounded p-3">
                    <h5 className="font-medium text-green-300 mb-1">
                      {capitalize(period)}
                    </h5>
                    <p className="text-gray-300">{expectation}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Render chat view
  const renderChatView = () => {
    return (
      <div className="flex flex-col h-full">
        {/* Header with toggle button if plan exists */}
        {fitnessPlan && (
          <div className="flex justify-between items-center mb-4 p-3 bg-gray-800 rounded-lg">
            <h2 className="text-xl font-bold text-blue-400">AI Fitness Coach</h2>
            <button
              className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center"
              onClick={toggleView}
            >
              <Calendar className="mr-2" size={18} /> View Plan Calendar
            </button>
          </div>
        )}
      
        <div className="flex-grow overflow-y-auto mb-4 pr-2">
          {messages.map((message) => (
            <div 
              key={message.id} 
              className={`flex items-start mb-4 ${
                message.type === 'ai' ? 'justify-start' : 'justify-end'
              }`}
            >
              {message.type === 'ai' && (
                <Bot className="mr-2 mt-1 text-blue-400" size={20} />
              )}
              <div 
                className={`p-3 rounded-lg max-w-[75%] ${
                  message.type === 'ai' 
                    ? 'bg-[#2C2C2C] text-gray-300' 
                    : 'bg-blue-700 text-white'
                }`}
              >
                {message.content.split('\n').map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i < message.content.split('\n').length - 1 && <br />}
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div className="mt-4">
          {renderInput()}
        </div>
      </div>
    );
  };

  /************************************************
   *           STAKING & CHALLENGE LOGIC          *
   ***********************************************/

  // Modal and staking states
  const [showStakingModal, setShowStakingModal] = useState(false);
  const [stakeAmount, setStakeAmount] = useState("10"); // Default amount
  const [stakingError, setStakingError] = useState("");
  const [isStaking, setIsStaking] = useState(false);
  const [stakingSuccess, setStakingSuccess] = useState(false);
  const [challengeId, setChallengeId] = useState("");

  // Wallet & contract hooks
  const { account, address, status, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { contract } = useFitnessStakingContract();

  // Transaction hash storage
  const [transactionHash, setTransactionHash] = useState<{
    approvalTx?: string;
    stakeTx?: string;
  } | null>(null);

  // Connect wallet
  const connectWallet = async () => {
    try {
      const connector = connectors[0]; 
      if (connector) {
        await connect({ connector });
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      setStakingError("Failed to connect wallet. Please try again.");
    }
  };

  // Core stake function
  const handleStakeSubmission = async () => {
    // Check account connection status
    if (status !== "connected" || !account) {
      setStakingError("Please connect your wallet first");
      return;
    }

    try {
      setIsStaking(true);
      setStakingError("");

      // Token address (ERC20 token used for staking)
      const TOKEN_ADDRESS = "0x04718f5a0fc34cc1af16a1cdee98ffb20c31f5cd61d6ab07201858f4287c938d";
      
      // Our stake contract address
      const STAKE_CONTRACT_ADDRESS = "0x06dc4db49f1c395fe29fc3fb756c9f73a5ad8a0570b9603a23f3d621707f1434";

      // Carefully convert stake amount 
      const stakeAmountValue = cairo.uint256(
        BigInt(Math.max(1, Math.floor(Number(stakeAmount))))
      );

      // We'll approve at least 1e18 tokens for simplicity in example
      const approvalAmount = cairo.uint256(BigInt(1 * 10**18));
      
      // First, approve tokens
      const approvalCalls = [
        {
          contractAddress: TOKEN_ADDRESS,
          entrypoint: 'approve',
          calldata: CallData.compile({
            spender: STAKE_CONTRACT_ADDRESS,
            amount: approvalAmount
          })
        }
      ];

      // Execute token approval
      const approvalTransaction = await account.execute(approvalCalls);

      // Generate challenge ID
      const localChallengeId = shortString.encodeShortString(
        Math.floor(Math.random() * 10000).toString()
      );
      setChallengeId(localChallengeId);
      
      // Calculate duration based on timeline from user data
      const durationInDays = (userData.timeline || 1) * 30;
      const challengeDuration = cairo.uint256(BigInt(durationInDays * 86400)); 
      
      // Set minimum activities based on fitness level
      let minActivities = cairo.uint256(BigInt(3)); // default
      if (userData.fitness_level === 'beginner') {
        minActivities = cairo.uint256(BigInt(2));
      } else if (userData.fitness_level === 'advanced') {
        minActivities = cairo.uint256(BigInt(5));
      }
      
      // Prepare calls for account execution
      const stakeCalls = [
        {
          contractAddress: STAKE_CONTRACT_ADDRESS,
          entrypoint: 'create_challenge',
          calldata: CallData.compile({
            challenge_id: localChallengeId,
            duration: challengeDuration,
            min_activities: minActivities
          })
        },
        {
          contractAddress: STAKE_CONTRACT_ADDRESS,
          entrypoint: 'join_challenge',
          calldata: CallData.compile({
            challenge_id: localChallengeId,
            stake_amount: stakeAmountValue
          })
        }
      ];

      // Execute stake calls
      const stakeTransaction = await account.execute(stakeCalls);
      
      // Store transaction details
      const transactionDetails = {
        challengeId: localChallengeId,
        approvalTxHash: approvalTransaction.transaction_hash,
        stakeTxHash: stakeTransaction.transaction_hash
      };
      localStorage.setItem('transactionDetails', JSON.stringify(transactionDetails));
      
      // Track them in state to display to user
      setTransactionHash({
        approvalTx: approvalTransaction.transaction_hash,
        stakeTx: stakeTransaction.transaction_hash
      });
      
      setStakingSuccess(true);

      try {
        const token = localStorage.getItem('token');  // Or however you retrieve the token
      
        await fetch("http://localhost:3000/challenges", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`   // <-- Add this
          },
          body: JSON.stringify({
          
 blockchainChallengeId: localChallengeId,    // matches @Column({ nullable: true }) blockchainChallengeId
 challengeDuration: durationInDays,          // matches @Column({ type: 'int', nullable: true }) challengeDuration
 minActivities: minActivities.low,           // matches @Column({ nullable: true }) minActivities
 isActive: true,                             // matches @Column({ default: false }) isActive
 exercisePlan: fitnessPlan?.daily_routines,  // matches @Column({ type: 'json', nullable: true }) exercisePlan

 title: "My Challenge Title"                  // Because your DTO says @IsNotEmpty() title: string
          }),
        });
      
        console.log("Challenge data stored in backend successfully!");
      } catch (backendError) {
        console.error("Error saving challenge data to backend:", backendError);
      }

      // Close modal after a brief delay
      setTimeout(() => {
        setShowStakingModal(false);
      }, 6000);
      
    } catch (err: any) {
      console.error("Error staking:", err);
      setStakingError(`Failed to stake: ${err.message || JSON.stringify(err)}`);
    } finally {
      setIsStaking(false);
    }
  };

  // Open modal
  const openStakingModal = () => {
    setShowStakingModal(true);
    setStakingError("");
    setStakingSuccess(false);
  };

  // Modal rendering
  const renderStakingModal = () => {
    if (!showStakingModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
        <div className="bg-[#0A0A2A]/90 text-white rounded-lg shadow-lg p-6 backdrop-blur-md border border-[#9D4EDD]/20 relative overflow-hidden max-w-md w-full mx-4">
          {/* Close button */}
          <button 
            onClick={() => setShowStakingModal(false)} 
            className="absolute top-4 right-4 text-gray-400 hover:text-white"
          >
            <XCircle size={20} />
          </button>
          
          <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#9D4EDD] to-[#0096FF] tracking-wider mb-4">
            STAKE TO COMMIT
          </h2>
          
          <p className="text-[#B8C4E0] mb-4">
            Stake tokens to commit to your fitness journey. Complete the challenge to earn rewards and get your stake back.
          </p>
          
          {!isConnected ? (
            <div className="text-center mb-4">
              <p className="text-[#B8C4E0] mb-4">Connect your wallet to stake tokens</p>
              <button
                onClick={connectWallet}
                className="w-full p-3 bg-[#0A0A1A]/80 backdrop-blur-md border border-[#0096FF]/30 text-[#0096FF] rounded transition-colors relative overflow-hidden group flex items-center justify-center"
              >
                <Wallet className="mr-2" size={18} />
                CONNECT WALLET
              </button>
            </div>
          ) : (
            <>
              <div className="mb-4">
                <label className="block text-[#0096FF] mb-2">
                  Stake Amount (STARK tokens)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={stakeAmount}
                    onChange={(e) => setStakeAmount(e.target.value)}
                    className="w-full p-3 rounded bg-[#0A0A1A]/80 backdrop-blur-md border border-[#9D4EDD]/30 text-white focus:outline-none focus:border-[#9D4EDD]/60 transition-colors"
                    min="1"
                    step="1"
                    placeholder="Enter amount to stake"
                  />
                  <div className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-[#9D4EDD]/50 to-[#0096FF]/50"></div>
                </div>
                <p className="text-[#B8C4E0] text-sm mt-1">
                  Connected wallet: {address.substring(0, 6)}...{address.substring(address.length - 4)}
                </p>
              </div>
              
              <div className="space-y-4">
                <button
                  onClick={handleStakeSubmission}
                  disabled={isStaking || stakingSuccess}
                  className={`
                    w-full p-3 bg-[#0A0A1A]/80 backdrop-blur-md 
                    border border-[#0096FF]/30 text-[#0096FF] rounded 
                    transition-colors relative overflow-hidden group 
                    flex items-center justify-center
                    ${isStaking || stakingSuccess ? 'opacity-70 cursor-not-allowed' : 'hover:bg-[#0A1A2F]'}
                  `}
                >
                  {isStaking ? (
                    <>
                      <Loader className="animate-spin mr-2" size={18} />
                      PROCESSING...
                    </>
                  ) : stakingSuccess ? (
                    <>
                      <CheckCircle className="mr-2" size={18} />
                      STAKE CONFIRMED!
                    </>
                  ) : (
                    <>
                      <DollarSign className="mr-2" size={18} />
                      STAKE & JOIN CHALLENGE
                    </>
                  )}
                </button>
                
                <div className="text-center text-sm">
                  <p className="text-[#B8C4E0]">
                    By staking, you commit to complete your fitness goals.
                  </p>
                </div>
              </div>
            </>
          )}
          
          {stakingError && (
            <div className="mt-4 p-3 bg-[#FF5555]/20 border border-[#FF5555]/50 text-[#FF5555] rounded-lg">
              <div className="flex items-start">
                <AlertTriangle className="mr-2 mt-0.5" size={16} />
                <p>{stakingError}</p>
              </div>
            </div>
          )}
          
          {stakingSuccess && (
            <div className="mt-4 p-3 bg-[#00AA55]/20 border border-[#00AA55]/50 text-[#00AA55] rounded-lg">
              <div className="flex items-start">
                <CheckCircle className="mr-2 mt-0.5" size={16} />
                <div>
                  <p>Successfully joined challenge!</p>
                  <p className="text-sm mt-1">Challenge ID: {challengeId}</p>
                  {transactionHash && (
                    <div className="mt-2">
                      <p className="text-xs">Approval Tx Hash: 
                        <a 
                          href={`https://sepolia.voyager.online/tx/${transactionHash.approvalTx}`} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="ml-2 text-blue-400 hover:underline"
                        >
                          {transactionHash.approvalTx?.substring(0, 10)}...
                          {transactionHash.approvalTx?.substring(transactionHash.approvalTx.length - 10)}
                        </a>
                      </p>
                      <p className="text-xs mt-1">Stake Tx Hash: 
                        <a 
                          href={`https://sepolia.voyager.online/tx/${transactionHash.stakeTx}`} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="ml-2 text-blue-400 hover:underline"
                        >
                          {transactionHash.stakeTx?.substring(0, 10)}...
                          {transactionHash.stakeTx?.substring(transactionHash.stakeTx.length - 10)}
                        </a>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Button to open the staking modal
  const renderStakingButton = () => {
    const { status } = useAccount();

    useEffect(() => {
      if (status === "disconnected") {
        setStakingError("Wallet disconnected");
      }
    }, [status]);

    // Show the staking button whenever you want 
    // (for example, after the user has a plan generated)
    return (
      <div className="mt-6 bg-[#1A1A3A]/60 backdrop-blur-md border border-[#9D4EDD]/20 rounded-lg p-5 hover:border-[#9D4EDD]/40 transition-all duration-300 relative">
        <h3 className="text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#9D4EDD] to-[#0096FF] mb-4">
          COMMIT TO YOUR FITNESS JOURNEY
        </h3>
        <p className="text-[#B8C4E0] mb-4">
          Ready to get serious about your fitness goals? Stake tokens to commit and earn rewards upon completion.
        </p>
        
        <button
          onClick={openStakingModal}
          className="w-full p-3 bg-[#0A0A1A]/80 backdrop-blur-md border border-[#0096FF]/30 text-[#0096FF] rounded transition-colors relative overflow-hidden group flex items-center justify-center"
        >
          <DollarSign className="mr-2" size={18} />
          STAKE TO JOIN CHALLENGE
        </button>
      </div>
    );
  };

  /************************************************
   *                MAIN RENDER                   *
   ***********************************************/
  return (
    <div className="bg-[#1E1E1E] text-gray-100 min-h-screen flex flex-col p-6 overflow-hidden">
      {showCalendar ? (
        <>
          {renderCalendarView()}
          {/* If you want the staking button also in calendar view */}
          {renderStakingButton()}
        </>
      ) : (
        <>
          {renderStakingButton()}
          {renderChatView()}
        </>
      )}
      
      {/* Staking Modal */}
      {renderStakingModal()}
    </div>
  );
};

// ChevronDown component for the dropdown
const ChevronDown = ({ className = "", size = 24, ...props }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`lucide lucide-chevron-down ${className}`}
    {...props}
  >
    <path d="m6 9 6 6 6-6"/>
  </svg>
);

export default IntegratedFitnessApp;

