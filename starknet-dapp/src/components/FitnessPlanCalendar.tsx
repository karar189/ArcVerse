import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Dumbbell, Coffee, Droplet } from 'lucide-react';

// Interfaces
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

interface FitnessPlanCalendarProps {
  plan: FitnessPlan;
}

const FitnessPlanCalendar: React.FC<FitnessPlanCalendarProps> = ({ plan }) => {
  const [currentWeek, setCurrentWeek] = useState<string>('week1');
  const [showNutrition, setShowNutrition] = useState<boolean>(false);
  
  // Get all weeks from the plan
  const weeks = Object.keys(plan.daily_routines);
  
  // Get current week index
  const currentWeekIndex = weeks.indexOf(currentWeek);
  
  // Navigate to previous week
  const goToPreviousWeek = () => {
    if (currentWeekIndex > 0) {
      setCurrentWeek(weeks[currentWeekIndex - 1]);
    }
  };
  
  // Navigate to next week
  const goToNextWeek = () => {
    if (currentWeekIndex < weeks.length - 1) {
      setCurrentWeek(weeks[currentWeekIndex + 1]);
    }
  };
  
  // Format day name
  const formatDayName = (day: string) => {
    return day.charAt(0).toUpperCase() + day.slice(1);
  };
  
  // Get week dates (for display purposes)
  const getWeekDisplay = () => {
    const weekNum = parseInt(currentWeek.replace('week', ''));
    return `Week ${weekNum}`;
  };

  // Function to capitalize first letter
  const capitalize = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <div className="bg-gray-900 text-white rounded-lg shadow-lg p-4 max-w-5xl mx-auto">
      {/* Plan Summary */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-blue-400 mb-2">Your Fitness Plan</h2>
        <p className="text-gray-300">{plan.summary}</p>
      </div>
      
      {/* Week Navigation */}
      <div className="flex justify-between items-center mb-6">
        <button 
          onClick={goToPreviousWeek}
          disabled={currentWeekIndex === 0}
          className={`p-2 rounded ${currentWeekIndex === 0 ? 'text-gray-500 cursor-not-allowed' : 'text-blue-400 hover:bg-gray-800'}`}
        >
          <ChevronLeft size={24} />
        </button>
        
        <div className="flex items-center">
          <Calendar className="mr-2 text-blue-400" />
          <h3 className="text-xl font-semibold">{getWeekDisplay()}</h3>
        </div>
        
        <button 
          onClick={goToNextWeek}
          disabled={currentWeekIndex === weeks.length - 1}
          className={`p-2 rounded ${currentWeekIndex === weeks.length - 1 ? 'text-gray-500 cursor-not-allowed' : 'text-blue-400 hover:bg-gray-800'}`}
        >
          <ChevronRight size={24} />
        </button>
      </div>
      
      {/* Calendar Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {plan.daily_routines[currentWeek] && 
          Object.entries(plan.daily_routines[currentWeek]).map(([day, routine]) => (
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
          <ChevronDown className={`ml-2 transition-transform ${showNutrition ? 'rotate-180' : ''}`} size={18} />
        </button>
      </div>
      
      {/* Nutrition Section */}
      {showNutrition && (
        <div className="bg-gray-800 rounded-lg p-5 mb-6 animate-fadeIn">
          <h3 className="text-xl font-semibold text-blue-400 mb-4">Nutrition Plan</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <div className="mb-4">
                <h4 className="text-lg font-medium text-blue-300 mb-2">Daily Targets</h4>
                <div className="bg-gray-700 rounded p-3">
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-300">Calories:</span>
                    <span className="font-medium text-white">{plan.nutrition_plan.daily_calories} cal</span>
                  </div>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-300">Protein:</span>
                    <span className="font-medium text-white">{plan.nutrition_plan.macros.protein}g</span>
                  </div>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-300">Carbs:</span>
                    <span className="font-medium text-white">{plan.nutrition_plan.macros.carbs}g</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Fats:</span>
                    <span className="font-medium text-white">{plan.nutrition_plan.macros.fats}g</span>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center mb-2">
                  <Droplet className="mr-2 text-blue-400" size={18} />
                  <h4 className="text-lg font-medium text-blue-300">Hydration</h4>
                </div>
                <p className="text-gray-300">{plan.nutrition_plan.hydration}</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-medium text-blue-300 mb-2">Meal Suggestions</h4>
              
              <div className="space-y-3">
                <div className="bg-gray-700 rounded p-3">
                  <h5 className="font-medium text-yellow-300 mb-1">Breakfast</h5>
                  <ul className="text-gray-300 pl-5 list-disc">
                    {plan.nutrition_plan.meal_plan.breakfast.map((meal, index) => (
                      <li key={index}>{meal}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-gray-700 rounded p-3">
                  <h5 className="font-medium text-green-300 mb-1">Lunch</h5>
                  <ul className="text-gray-300 pl-5 list-disc">
                    {plan.nutrition_plan.meal_plan.lunch.map((meal, index) => (
                      <li key={index}>{meal}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-gray-700 rounded p-3">
                  <h5 className="font-medium text-blue-300 mb-1">Dinner</h5>
                  <ul className="text-gray-300 pl-5 list-disc">
                    {plan.nutrition_plan.meal_plan.dinner.map((meal, index) => (
                      <li key={index}>{meal}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-gray-700 rounded p-3">
                  <h5 className="font-medium text-purple-300 mb-1">Snacks</h5>
                  <ul className="text-gray-300 pl-5 list-disc">
                    {plan.nutrition_plan.meal_plan.snacks.map((snack, index) => (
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
        <h3 className="text-xl font-semibold text-blue-400 mb-4">Progress Tracking</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg font-medium text-blue-300 mb-2">Metrics to Track</h4>
            <ul className="pl-5 list-disc text-gray-300">
              {plan.progress_tracking.metrics_to_track.map((metric, index) => (
                <li key={index} className="mb-1">{metric}</li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-medium text-blue-300 mb-2">Milestone Expectations</h4>
            <div className="space-y-3">
              {Object.entries(plan.progress_tracking.milestone_expectations).map(([period, expectation]) => (
                <div key={period} className="bg-gray-700 rounded p-3">
                  <h5 className="font-medium text-green-300 mb-1">{capitalize(period)}</h5>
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

// Missing ChevronDown component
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

export default FitnessPlanCalendar;