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
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Workouts</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_WORKOUTS.map(workout => (
          <div 
            key={workout.id} 
            className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex justify-between items-center mb-4">
              <Swords className="text-red-500" />
              <span className="text-sm font-medium bg-blue-100 text-blue-800 px-2 py-1 rounded">
                {workout.difficulty}
              </span>
            </div>
            <h2 className="text-xl font-semibold mb-2">{workout.name}</h2>
            <p className="text-gray-600 mb-4">{workout.description}</p>
            <div className="flex justify-between items-center">
              <span className="text-green-600 font-bold">+{workout.xpReward} XP</span>
              <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Start Workout
              </button>
            </div>
            <div className="mt-4">
              <h3 className="font-medium mb-2">Exercises:</h3>
              {workout.exercises.map((exercise, index) => (
                <div key={index} className="text-sm text-gray-700">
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