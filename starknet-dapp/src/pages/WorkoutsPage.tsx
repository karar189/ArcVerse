import React from 'react';
import { Swords } from 'lucide-react';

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

const WorkoutsPage: React.FC = () => {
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
        Workouts
      </h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_WORKOUTS.map(workout => (
          <div 
            key={workout.id} 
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
            <div className="flex justify-between items-center mb-4">
              <Swords 
                className={`
                  ${isDarkMode ? 'text-red-600' : 'text-red-500'}
                `} 
              />
              <span 
                className={`
                  text-sm 
                  font-medium 
                  px-2 
                  py-1 
                  rounded
                  ${isDarkMode 
                    ? 'bg-blue-900 text-blue-400' 
                    : 'bg-blue-100 text-blue-800'
                  }
                `}
              >
                {workout.difficulty}
              </span>
            </div>
            <h2 
              className={`
                text-xl 
                font-semibold 
                mb-2
                ${isDarkMode ? 'text-blue-400' : 'text-gray-800'}
              `}
            >
              {workout.name}
            </h2>
            <p 
              className={`
                mb-4
                ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}
              `}
            >
              {workout.description}
            </p>
            <div className="flex justify-between items-center">
              <span 
                className={`
                  font-bold
                  ${isDarkMode ? 'text-green-400' : 'text-green-600'}
                `}
              >
                +{workout.xpReward} XP
              </span>
              <button 
                className={`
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
                Start Workout
              </button>
            </div>
            <div className="mt-4">
              <h3 
                className={`
                  font-medium 
                  mb-2
                  ${isDarkMode ? 'text-gray-300' : 'text-gray-800'}
                `}
              >
                Exercises:
              </h3>
              {workout.exercises.map((exercise, index) => (
                <div 
                  key={index} 
                  className={`
                    text-sm
                    ${isDarkMode ? 'text-gray-400' : 'text-gray-700'}
                  `}
                >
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

export default WorkoutsPage;