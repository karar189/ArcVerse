import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, CheckCircle, XCircle } from 'lucide-react';

// Define types for chat and assessment
interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

interface UserProfile {
  age?: number;
  gender?: 'Male' | 'Female' | 'Other';
  fitnessGoal?: 'Weight Loss' | 'Muscle Gain' | 'Improve Endurance' | 'Overall Fitness';
  currentFitnessLevel?: 'Beginner' | 'Intermediate' | 'Advanced';
  healthConditions?: string[];
  availableEquipment?: string[];
  weeklyAvailability?: number;
}

// AI Assessment Flow Questions
const ASSESSMENT_QUESTIONS = [
  {
    id: 'age',
    type: 'number',
    question: "What is your age?",
    validate: (value: number) => value > 0 && value < 100
  },
  {
    id: 'gender',
    type: 'select',
    question: "What is your gender?",
    options: ['Male', 'Female', 'Other']
  },
  {
    id: 'fitnessGoal',
    type: 'select',
    question: "What is your primary fitness goal?",
    options: [
      'Weight Loss', 
      'Muscle Gain', 
      'Improve Endurance', 
      'Overall Fitness'
    ]
  },
  {
    id: 'currentFitnessLevel',
    type: 'select',
    question: "How would you describe your current fitness level?",
    options: ['Beginner', 'Intermediate', 'Advanced']
  },
  {
    id: 'healthConditions',
    type: 'multiselect',
    question: "Do you have any health conditions we should be aware of?",
    options: [
      'None', 
      'Diabetes', 
      'Hypertension', 
      'Knee Issues', 
      'Back Pain', 
      'Asthma'
    ]
  },
  {
    id: 'availableEquipment',
    type: 'multiselect',
    question: "What fitness equipment do you have access to?",
    options: [
      'None', 
      'Dumbbells', 
      'Resistance Bands', 
      'Yoga Mat', 
      'Kettlebell', 
      'Treadmill', 
      'Exercise Bike'
    ]
  },
  {
    id: 'weeklyAvailability',
    type: 'number',
    question: "How many hours per week can you dedicate to fitness?",
    validate: (value: number) => value >= 1 && value <= 20
  }
];

// AI Analysis Component
const AIAssessmentChat: React.FC = () => {
  const [userProfile, setUserProfile] = useState<UserProfile>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [assessmentComplete, setAssessmentComplete] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'initial',
      type: 'ai',
      content: "Hi there! I'm your AI fitness coach. Let's create a personalized fitness plan tailored just for you. I'll ask you a few questions to understand your fitness journey.",
      timestamp: new Date()
    }
  ]);
  const chatEndRef = useRef<null | HTMLDivElement>(null);

  // Scroll to bottom of chat
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Handle user response
  const handleUserResponse = (response: string | string[]) => {
    const currentQuestion = ASSESSMENT_QUESTIONS[currentQuestionIndex];
    
    // Add user message
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      type: 'user',
      content: Array.isArray(response) ? response.join(', ') : response,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);

    // Update user profile
    const updatedProfile = {
      ...userProfile,
      [currentQuestion.id]: response
    };
    setUserProfile(updatedProfile);

    // Move to next question or complete assessment
    if (currentQuestionIndex < ASSESSMENT_QUESTIONS.length - 1) {
      const nextQuestion = ASSESSMENT_QUESTIONS[currentQuestionIndex + 1];
      
      // Add AI question message
      const aiMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        type: 'ai',
        content: nextQuestion.question,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Assessment complete
      setAssessmentComplete(true);
      const completionMessage: ChatMessage = {
        id: 'completion',
        type: 'ai',
        content: "Great! I've gathered all the information. Let me analyze your profile and create a personalized fitness plan.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, completionMessage]);

      // Simulate AI plan generation
      setTimeout(() => {
        const generatedPlanMessage: ChatMessage = {
          id: 'plan',
          type: 'ai',
          content: generateFitnessPlan(updatedProfile),
          timestamp: new Date()
        };
        setMessages(prev => [...prev, generatedPlanMessage]);
      }, 2000);
    }
  };

  // Generate personalized fitness plan
  const generateFitnessPlan = (profile: UserProfile) => {
    const goalDescriptions = {
      'Weight Loss': 'focus on high-intensity interval training and calorie-controlled nutrition',
      'Muscle Gain': 'emphasize resistance training and protein-rich diet',
      'Improve Endurance': 'incorporate cardio and stamina-building exercises',
      'Overall Fitness': 'provide a balanced approach with varied workout types'
    };

    const fitnessLevelApproaches = {
      'Beginner': 'start with foundational movements and gradually increase intensity',
      'Intermediate': 'introduce more complex exercises and progressive overload',
      'Advanced': 'implement advanced training techniques and specialized routines'
    };

    return `Based on your profile, here's a personalized fitness plan:

🎯 Primary Goal: ${profile.fitnessGoal}
💪 Fitness Level: ${profile.currentFitnessLevel}
⏰ Weekly Availability: ${profile.weeklyAvailability} hours

Recommended Approach:
We'll ${goalDescriptions[profile.fitnessGoal as keyof typeof goalDescriptions]} 
and ${fitnessLevelApproaches[profile.currentFitnessLevel as keyof typeof fitnessLevelApproaches]}.

Equipment Adaptation:
${profile.availableEquipment && profile.availableEquipment.length > 0 
  ? `You have: ${profile.availableEquipment.join(', ')}. 
     We'll design a workout utilizing your available equipment.` 
  : 'No equipment? No problem! We\'ll design bodyweight workouts.'}

Health Considerations:
${profile.healthConditions && profile.healthConditions.length > 0 
  ? `We'll modify exercises to accommodate: ${profile.healthConditions.join(', ')}` 
  : 'No specific health limitations noted.'}

Sample Week 1 Workout Plan:
Monday: ${profile.availableEquipment?.includes('Exercise Bike') 
  ? '20-min Low-Intensity Bike Ride + Basic Bodyweight Exercises' 
  : 'Full Body Bodyweight Workout'}
- Warm-up
- Strength training
- Cool-down stretching

Tuesday: Rest and Recovery
- Light stretching
- Hydration and nutrition focus

Wednesday: Cardio and Core
- ${profile.availableEquipment?.includes('Exercise Bike') 
  ? '20 min varied bike intensity intervals' 
  : 'Cardio alternatives'}
- Core strengthening exercises

Thursday: Rest and Recovery
- Mobility work
- Light walking

Friday: Full Body Workout
- ${profile.availableEquipment?.includes('Exercise Bike') 
  ? '20 min bike cardio' 
  : 'Cardio alternatives'}
- Strength training
- Focus on form and technique

Would you like to proceed with this plan?`;
  };

  // Render input based on question type
  const renderInput = () => {
    // If assessment is complete, show confirmation buttons
    if (assessmentComplete) {
      return (
        <div className="grid grid-cols-2 gap-2">
          <button 
            className="p-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center justify-center"
            onClick={() => handlePlanConfirmation(true)}
          >
            <CheckCircle className="mr-2" /> Yes, Start My Plan
          </button>
          <button 
            className="p-2 bg-gray-600 text-white rounded hover:bg-gray-700 flex items-center justify-center"
            onClick={() => handlePlanConfirmation(false)}
          >
            <XCircle className="mr-2" /> Review Later
          </button>
        </div>
      );
    }

    // Regular question rendering
    const currentQuestion = ASSESSMENT_QUESTIONS[currentQuestionIndex];

    switch(currentQuestion.type) {
      case 'number':
        return (
          <input 
            type="number" 
            className="w-full p-2 rounded bg-gray-700 text-white"
            placeholder="Enter your answer"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const value = (e.target as HTMLInputElement).value;
                // Validate number input if needed
                handleUserResponse(value);
              }
            }}
          />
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
                {option}
              </button>
            ))}
          </div>
        );
      case 'multiselect':
        return (
          <div className="grid grid-cols-2 gap-2">
            {currentQuestion.options.map(option => (
              <button 
                key={option}
                className="p-2 bg-gray-700 text-white rounded hover:bg-gray-600"
                onClick={() => handleUserResponse([option])}
              >
                {option}
              </button>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  // Handle plan confirmation
  const handlePlanConfirmation = (confirmed: boolean) => {
    if (confirmed) {
      // Add a message about starting the plan
      const confirmationMessage: ChatMessage = {
        id: 'plan-confirmed',
        type: 'user',
        content: "Yes, I want to start my personalized fitness plan!",
        timestamp: new Date()
      };
      
      const aiResponseMessage: ChatMessage = {
        id: 'plan-start-response',
        type: 'ai',
        content: "Fantastic! Your personalized fitness journey begins now. I'll guide you through each step of your workout plan. Get ready to transform your fitness!",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, confirmationMessage, aiResponseMessage]);
      
      // Here you would typically:
      // 1. Save the user profile to your backend
      // 2. Create the first workout in the user's plan
      // 3. Redirect to the dashboard or first workout
    } else {
      // Add a message about reviewing later
      const confirmationMessage: ChatMessage = {
        id: 'plan-postponed',
        type: 'user',
        content: "I'd like to review the plan later.",
        timestamp: new Date()
      };
      
      const aiResponseMessage: ChatMessage = {
        id: 'plan-review-later',
        type: 'ai',
        content: "No problem! Your personalized plan is saved. You can review and start it whenever you're ready. Feel free to ask me any questions about your fitness journey.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, confirmationMessage, aiResponseMessage]);
    }
  };

  return (
    <div 
      className={`
        bg-[#1E1E1E] 
        text-gray-100 
        min-h-screen 
        flex 
        flex-col 
        p-6
        overflow-hidden
      `}
    >
      <div className="flex-grow overflow-y-auto mb-4">
        {messages.map((message) => (
          <div 
            key={message.id} 
            className={`
              flex 
              items-start 
              mb-4 
              ${message.type === 'ai' ? 'justify-start' : 'justify-end'}
            `}
          >
            {message.type === 'ai' && (
              <Bot className="mr-2 text-blue-400" />
            )}
            <div 
              className={`
                p-3 
                rounded-lg 
                max-w-[70%]
                ${message.type === 'ai' 
                  ? 'bg-[#2C2C2C] text-gray-300' 
                  : 'bg-blue-700 text-white'}
              `}
            >
              {message.content}
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {!assessmentComplete || currentQuestionIndex < ASSESSMENT_QUESTIONS.length ? (
        <div className="mt-4">
          {renderInput()}
        </div>
      ) : null}
    </div>
  );
};

export default AIAssessmentChat;