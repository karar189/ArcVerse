//@ts-ignore
//@ts-nocheck

import { useEffect, useRef, useState } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import { Pose, POSE_CONNECTIONS, POSE_LANDMARKS } from '@mediapipe/pose'
import { drawConnectors, drawLandmarks } from '@mediapipe/drawing_utils'
import {
  ArrowLeft,
  Play,
  Pause,
  CheckCircle,
  Trophy,
  Clock,
  Dumbbell,
  X,
  Activity
} from 'lucide-react'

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

// Exercise types and metadata
const exerciseTypes = {
  bicep_curl: {
    name: 'Bicep Curl',
    targetReps: 12,
    targetSets: 3,
    description: 'Lift weights with arms slightly away from torso, curl up, then lower slowly.',
    xpReward: 50
  },
  pushup: {
    name: 'Push-up',
    targetReps: 15,
    targetSets: 3,
    description: 'Keep body straight, lower yourself until chest nearly touches floor, then push back up.',
    xpReward: 60
  },
  pullups: {
    name: 'Pull-ups',
    targetReps: 10,
    targetSets: 3,
    description: 'Hang from bar with palms facing away, pull up until chin clears bar, then lower.',
    xpReward: 70
  },
  bench_press: {
    name: 'Bench Press',
    targetReps: 10,
    targetSets: 3,
    description: 'Lie on bench, lower barbell to chest level, then press upward until arms are extended.',
    xpReward: 65
  },
  squats: {
    name: 'Squats',
    targetReps: 15,
    targetSets: 3,
    description: 'Stand with feet shoulder-width apart, bend knees and hips to lower your body, then return to standing.',
    xpReward: 65
  }
}

// Complete challenge result modal
const CompletionModal = ({ show, stats, onClose, onSave }) => {
  if (!show) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A1A]/90 backdrop-blur-md">
      <div className="relative w-full max-w-xl p-6 mx-4 bg-gradient-to-br from-[#0A0A1A]/90 to-[#1A1A3A]/90 rounded-lg border border-[#9D4EDD]/30 overflow-hidden">
        {/* Animated glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-[#9D4EDD]/0 via-[#9D4EDD]/20 to-[#0096FF]/0 blur-xl"></div>
        
        {/* Top accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#9D4EDD] to-[#0096FF]"></div>

        <CornerBorders />

        <div className="relative z-10">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 flex items-center justify-center rounded-full bg-[#9D4EDD]/20 border border-[#9D4EDD]/40">
              <Trophy className="w-10 h-10 text-[#9D4EDD]" />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-[#9D4EDD] to-[#0096FF] mb-6">
            Challenge Completed!
          </h2>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-[#0A0A1A]/80 rounded-lg p-4 border border-[#9D4EDD]/10">
              <div className="text-sm text-[#B8C4E0] mb-1">Total Reps</div>
              <div className="text-xl font-bold text-white">{stats.reps}</div>
            </div>
            <div className="bg-[#0A0A1A]/80 rounded-lg p-4 border border-[#9D4EDD]/10">
              <div className="text-sm text-[#B8C4E0] mb-1">Sets Completed</div>
              <div className="text-xl font-bold text-white">{stats.sets}</div>
            </div>
            <div className="bg-[#0A0A1A]/80 rounded-lg p-4 border border-[#9D4EDD]/10">
              <div className="text-sm text-[#B8C4E0] mb-1">Time Taken</div>
              <div className="text-xl font-bold text-white">{stats.time}</div>
            </div>
            <div className="bg-[#0A0A1A]/80 rounded-lg p-4 border border-[#9D4EDD]/10">
              <div className="text-sm text-[#B8C4E0] mb-1">XP Earned</div>
              <div className="text-xl font-bold text-white">
                +{stats.xp} <span className="text-[#0096FF]">XP</span>
              </div>
            </div>
          </div>

          <p className="text-[#B8C4E0] text-center mb-6">
            Great work! You've completed the {stats.exerciseName} challenge and earned rewards.
          </p>

          <div className="flex space-x-4">
            <button
              onClick={onClose}
              className="flex-1 py-3 px-4 rounded-md bg-[#0A0A1A]/80 text-[#B8C4E0] border border-[#0A0A1A] hover:bg-[#1A1A3A]/50"
            >
              Discard
            </button>
            <button
              onClick={onSave}
              className="flex-1 py-3 px-4 rounded-md bg-gradient-to-r from-[#9D4EDD] to-[#0096FF] text-white font-medium hover:opacity-90"
            >
              Save Progress
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

const ChallengeTracker = () => {
  // Use React Router DOM hooks
  const { challengeId } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  
  // Get activity type from search params or use default
  const searchParams = new URLSearchParams(location.search)
  const activityType = searchParams.get('activity') || 'bicep_curl'
  
  // Get custom challenge name passed via state (if available)
  const challengeName = location.state?.challengeName || null
  
  const [challenge, setChallenge] = useState(null)
  const [isTrackingActive, setIsTrackingActive] = useState(false)
  const [count, setCount] = useState(0)
  const [sets, setSets] = useState(0)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [showCompletionModal, setShowCompletionModal] = useState(false)
  
  const stageRef = useRef(null)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const poseRef = useRef(null)
  const timerRef = useRef(null)
  const startTimeRef = useRef(null)

  // Fetch challenge details from localStorage or API (mocked here)
  useEffect(() => {
    if (challengeId) {
      // In a real app, you would fetch this from your API
      // Mocking the challenge data for demo
      const mockChallenge = {
        id: challengeId,
        title: challengeName || `${exerciseTypes[activityType].name} Challenge`,
        blockchainChallengeId: '0x' + Math.random().toString(16).slice(2, 10),
        challengeDuration: 7,
        minActivities: 3,
        exercisePlan: {
          monday: {
            workout: {
              [exerciseTypes[activityType].name]: `${exerciseTypes[activityType].targetSets} sets x ${exerciseTypes[activityType].targetReps} reps`
            }
          }
        }
      }
      setChallenge(mockChallenge)
    }
  }, [challengeId, activityType, challengeName])

  // Initialize MediaPipe Pose
  useEffect(() => {
    const initializePose = async () => {
      const pose = new Pose({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`
      })
      
      pose.setOptions({
        modelComplexity: 1,
        smoothLandmarks: true,
        enableSegmentation: false,
        smoothSegmentation: false,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5
      })
      
      pose.onResults(onResults)
      poseRef.current = pose
    }
    
    initializePose()
    
    return () => {
      if (poseRef.current) {
        poseRef.current.close()
      }
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [])

  // Start or stop camera based on tracking state
  useEffect(() => {
    if (isTrackingActive) {
      startCamera()
      // Start timer
      startTimeRef.current = Date.now() - elapsedTime * 1000
      timerRef.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000)
        setElapsedTime(elapsed)
      }, 1000)
    } else {
      stopCamera()
      // Stop timer
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
    
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [isTrackingActive, elapsedTime])

  // Camera controls
//   const startCamera = async () => {
//     const video = videoRef.current
//     if (!video) return
    
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ video: true })
//       video.srcObject = stream
//       await video.play()
      
//       const process = async () => {
//         if (poseRef.current && video.videoWidth > 0 && isTrackingActive) {
//           await poseRef.current.send({ image: video })
//         }
//         if (isTrackingActive) {
//           requestAnimationFrame(process)
//         }
//       }
      
//       requestAnimationFrame(process)
//     } catch (error) {
//       console.error('Error starting camera:', error)
//     }
//   }

//   const stopCamera = () => {
//     const video = videoRef.current
//     if (!video || !video.srcObject) return
    
//     const tracks = video.srcObject.getTracks()
//     tracks.forEach(track => track.stop())
//     video.srcObject = null
//   }

  // MediaPipe results handler
  const onResults = (results) => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    const video = videoRef.current
    
    if (!ctx || !canvas || !video) return
    
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    
    ctx.save()
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
    
    if (results.poseLandmarks) {
      // Draw connections and landmarks
      drawConnectors(ctx, results.poseLandmarks, POSE_CONNECTIONS, { 
        color: '#9D4EDD', 
        lineWidth: 2 
      })
      
      drawLandmarks(ctx, results.poseLandmarks, { 
        color: '#0096FF', 
        lineWidth: 1,
        radius: 3
      })
      
      // Handle exercise tracking logic based on activity type
      handleExerciseLogic(activityType, results.poseLandmarks, ctx)
      
      // Display rep count on canvas
      ctx.fillStyle = '#FFFFFF'
      ctx.font = 'bold 28px Arial'
      ctx.textAlign = 'center'
      ctx.fillText(`Reps: ${count}`, canvas.width / 2, 40)
      
      // Display set count
      ctx.fillStyle = '#9D4EDD'
      ctx.font = 'bold 24px Arial'
      ctx.fillText(`Set: ${sets + 1}`, canvas.width / 2, 70)
    }
    
    ctx.restore()
  }

  // Calculate angle between three points (used for exercise tracking)
  const getAngle = (a, b, c) => {
    const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x)
    let angle = Math.abs((radians * 180) / Math.PI)
    if (angle > 180) angle = 360 - angle
    return angle
  }

  // Exercise tracking logic
// Updated handleExerciseLogic function
// Here's the complete handleExerciseLogic function fix:

const handleExerciseLogic = (exercise, keypoints, ctx) => {
    const get = (index) => keypoints[index];
    let angle = 0;
    
    // Initialize stageRef if not initialized
    if (stageRef.current === null) {
      stageRef.current = 'down';
    }
    
    switch (exercise) {
      case 'bicep_curl': {
        // Get key points for bicep curl
        const shoulder = get(POSE_LANDMARKS.RIGHT_SHOULDER);
        const elbow = get(POSE_LANDMARKS.RIGHT_ELBOW);
        const wrist = get(POSE_LANDMARKS.RIGHT_WRIST);
        
        // Make sure all required points are detected
        if (!shoulder || !elbow || !wrist) {
          return;
        }
        
        // Calculate angle
        angle = getAngle(shoulder, elbow, wrist);
        
        // Display angle on canvas with more visibility
        ctx.fillStyle = '#FFFF00';
        ctx.font = 'bold 20px Arial';
        ctx.fillText(
          `Angle: ${Math.round(angle)}°`, 
          elbow.x * ctx.canvas.width + 30, 
          elbow.y * ctx.canvas.height - 10
        );
        
        // Only transition to 'down' if we're currently in 'up' state
        if (angle > 130 && stageRef.current === 'up') {
          stageRef.current = 'down';
        }
        
        // Only count reps when transitioning from down to up
        if (angle < 70 && stageRef.current === 'down') {
          stageRef.current = 'up';
          
          // Use functional updates to avoid race conditions
          setCount(prevCount => {
            const newCount = prevCount + 1;
            
            // Display feedback for successful rep
            ctx.fillStyle = '#00FF00';
            ctx.font = 'bold 28px Arial';
            ctx.fillText('Rep Counted!', ctx.canvas.width / 2, 100);
            
            // Check if set is complete
            if (newCount % exerciseTypes[exercise].targetReps === 0) {
              // Use functional updates for sets as well
              setSets(prevSets => {
                const newSets = prevSets + 1;
                
                // Display set completion
                ctx.fillStyle = '#00FFFF';
                ctx.font = 'bold 32px Arial';
                ctx.fillText('Set Complete!', ctx.canvas.width / 2, 150);
                
                // If all sets are complete, show completion modal
                if (newSets >= exerciseTypes[exercise].targetSets) {
                  // We need to use setTimeout to avoid state update issues
                  setTimeout(() => {
                    handleCompleteChallenge();
                  }, 0);
                }
                
                return newSets;
              });
              
              // Use setTimeout to separate the count reset from the sets increment
              // This avoids React batching issues
              setTimeout(() => {
                setCount(0);
              }, 0);
            }
            
            return newCount;
          });
        }
        break;
      }
      
      case 'pushup': {
        // Simplified pushup detection using elbow angle
        const shoulder = get(POSE_LANDMARKS.RIGHT_SHOULDER);
        const elbow = get(POSE_LANDMARKS.RIGHT_ELBOW);
        const wrist = get(POSE_LANDMARKS.RIGHT_WRIST);
        
        if (!shoulder || !elbow || !wrist) return;
        
        angle = getAngle(shoulder, elbow, wrist);
        
        ctx.fillStyle = '#FFFF00';
        ctx.font = '18px Arial';
        ctx.fillText(
          `Angle: ${Math.round(angle)}°`, 
          elbow.x * ctx.canvas.width + 30, 
          elbow.y * ctx.canvas.height - 10
        );
        
        // Only transition to 'up' if we're currently in 'down' state
        if (angle > 160 && stageRef.current === 'down') stageRef.current = 'up';
        
        // Only transition to 'down' if we're currently in 'up' state
        if (angle < 80 && stageRef.current === 'up') {
          stageRef.current = 'down';
          
          // Use functional updates for consistent state
          setCount(prevCount => {
            const newCount = prevCount + 1;
            
            // Check if set is complete
            if (newCount % exerciseTypes[exercise].targetReps === 0) {
              setSets(prevSets => {
                const newSets = prevSets + 1;
                
                // If all sets are complete, show completion modal
                if (newSets >= exerciseTypes[exercise].targetSets) {
                  setTimeout(() => {
                    handleCompleteChallenge();
                  }, 0);
                }
                
                return newSets;
              });
              
              // Use setTimeout to separate the count reset
              setTimeout(() => {
                setCount(0);
              }, 0);
            }
            
            return newCount;
          });
        }
        break;
      }
      
      case 'pullups': {
        const shoulder = get(POSE_LANDMARKS.RIGHT_SHOULDER);
        const elbow = get(POSE_LANDMARKS.RIGHT_ELBOW);
        const wrist = get(POSE_LANDMARKS.RIGHT_WRIST);
        
        if (!shoulder || !elbow || !wrist) return;
        
        angle = getAngle(shoulder, elbow, wrist);
        
        ctx.fillStyle = '#FFFF00';
        ctx.font = '18px Arial';
        ctx.fillText(
          `Angle: ${Math.round(angle)}°`, 
          elbow.x * ctx.canvas.width + 30, 
          elbow.y * ctx.canvas.height - 10
        );
        
        // Only transition to 'down' if we're currently in 'up' state
        if (angle > 160 && stageRef.current === 'up') stageRef.current = 'down';
        
        // Only transition to 'up' if we're currently in 'down' state
        if (angle < 40 && stageRef.current === 'down') {
          stageRef.current = 'up';
          
          // Use functional updates
          setCount(prevCount => {
            const newCount = prevCount + 1;
            
            if (newCount % exerciseTypes[exercise].targetReps === 0) {
              setSets(prevSets => {
                const newSets = prevSets + 1;
                
                if (newSets >= exerciseTypes[exercise].targetSets) {
                  setTimeout(() => {
                    handleCompleteChallenge();
                  }, 0);
                }
                
                return newSets;
              });
              
              setTimeout(() => {
                setCount(0);
              }, 0);
            }
            
            return newCount;
          });
        }
        break;
      }
      
      case 'bench_press': {
        const shoulder = get(POSE_LANDMARKS.RIGHT_SHOULDER);
        const elbow = get(POSE_LANDMARKS.RIGHT_ELBOW);
        const wrist = get(POSE_LANDMARKS.RIGHT_WRIST);
        
        if (!shoulder || !elbow || !wrist) return;
        
        angle = getAngle(shoulder, elbow, wrist);
        
        ctx.fillStyle = '#FFFF00';
        ctx.font = '18px Arial';
        ctx.fillText(
          `Angle: ${Math.round(angle)}°`, 
          elbow.x * ctx.canvas.width + 30, 
          elbow.y * ctx.canvas.height - 10
        );
        
        // Only transition to 'down' if we're currently in 'up' state
        if (angle > 160 && stageRef.current === 'up') stageRef.current = 'down';
        
        // Only transition to 'up' if we're currently in 'down' state
        if (angle < 30 && stageRef.current === 'down') {
          stageRef.current = 'up';
          
          // Use functional updates
          setCount(prevCount => {
            const newCount = prevCount + 1;
            
            if (newCount % exerciseTypes[exercise].targetReps === 0) {
              setSets(prevSets => {
                const newSets = prevSets + 1;
                
                if (newSets >= exerciseTypes[exercise].targetSets) {
                  setTimeout(() => {
                    handleCompleteChallenge();
                  }, 0);
                }
                
                return newSets;
              });
              
              setTimeout(() => {
                setCount(0);
              }, 0);
            }
            
            return newCount;
          });
        }
        break;
      }
      
      case 'squats': {
        // For squats, we can use hip/knee/ankle angles
        const hip = get(POSE_LANDMARKS.RIGHT_HIP);
        const knee = get(POSE_LANDMARKS.RIGHT_KNEE);
        const ankle = get(POSE_LANDMARKS.RIGHT_ANKLE);
        
        if (!hip || !knee || !ankle) return;
        
        angle = getAngle(hip, knee, ankle);
        
        ctx.fillStyle = '#FFFF00';
        ctx.font = '18px Arial';
        ctx.fillText(
          `Angle: ${Math.round(angle)}°`, 
          knee.x * ctx.canvas.width + 30, 
          knee.y * ctx.canvas.height - 10
        );
        
        // Only transition to 'down' if we're currently in 'up' state (knees bent)
        if (angle < 100 && stageRef.current === 'up') stageRef.current = 'down';
        
        // Only transition to 'up' if we're currently in 'down' state (standing up)
        if (angle > 160 && stageRef.current === 'down') {
          stageRef.current = 'up';
          
          // Use functional updates
          setCount(prevCount => {
            const newCount = prevCount + 1;
            
            if (newCount % exerciseTypes[exercise].targetReps === 0) {
              setSets(prevSets => {
                const newSets = prevSets + 1;
                
                if (newSets >= exerciseTypes[exercise].targetSets) {
                  setTimeout(() => {
                    handleCompleteChallenge();
                  }, 0);
                }
                
                return newSets;
              });
              
              setTimeout(() => {
                setCount(0);
              }, 0);
            }
            
            return newCount;
          });
        }
        break;
      }
      
      default:
        break;
    }
  };
  
  // Fix the startCamera function for consistent animation frames
  const startCamera = async () => {
    const video = videoRef.current;
    if (!video) return;
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      video.srcObject = stream;
      await video.play();
      
      // Create a reference to store animation frame ID
      let animationFrameId = null;
      
      const process = async () => {
        if (poseRef.current && video.videoWidth > 0) {
          await poseRef.current.send({ image: video });
        }
        
        // Only request next frame if tracking is still active
        if (isTrackingActive) {
          animationFrameId = requestAnimationFrame(process);
        }
      };
      
      // Start the processing loop
      animationFrameId = requestAnimationFrame(process);
      
      // Store animation frame ID for cleanup
      video.animationFrameId = animationFrameId;
    } catch (error) {
      console.error('Error starting camera:', error);
    }
  };
  
  // Fix stopCamera function for proper cleanup
  const stopCamera = () => {
    const video = videoRef.current;
    if (!video || !video.srcObject) return;
    
    // Cancel animation frame if it exists
    if (video.animationFrameId) {
      cancelAnimationFrame(video.animationFrameId);
      delete video.animationFrameId;
    }
    
    // Stop all media tracks
    const tracks = video.srcObject.getTracks();
    tracks.forEach(track => track.stop());
    video.srcObject = null;
  };
  
  // Fix toggleTracking function to properly handle state
  const toggleTracking = () => {
    setIsTrackingActive(prevState => !prevState);
  };
  
  // Add improved cleanup in useEffect
  useEffect(() => {
    // Cleanup function
    return () => {
      if (poseRef.current) {
        poseRef.current.close();
      }
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      
      // Ensure camera is stopped
      stopCamera();
    };
  }, []);
  // Format time for display (MM:SS)
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  // Toggle tracking state
//   const toggleTracking = () => {
//     setIsTrackingActive(!isTrackingActive)
//   }

  // Handle challenge completion
  const handleCompleteChallenge = () => {
    setIsTrackingActive(false)
    setShowCompletionModal(true)
  }

  // Save challenge progress to localStorage
  const saveProgress = () => {
    // Calculate XP earned
    const xpEarned = exerciseTypes[activityType].xpReward * sets
    
    // Get existing progress or initialize
    const existingProgress = JSON.parse(localStorage.getItem('challengeProgress') || '{}')
    
    // Update progress for this challenge
    existingProgress[challengeId] = {
      ...existingProgress[challengeId],
      completedActivities: [
        ...(existingProgress[challengeId]?.completedActivities || []),
        {
          type: activityType,
          exerciseName: exerciseTypes[activityType].name,
          date: new Date().toISOString(),
          sets: sets,
          reps: sets * exerciseTypes[activityType].targetReps,
          timeSpent: elapsedTime,
          xpEarned: xpEarned
        }
      ]
    }
    
    // Save back to localStorage
    localStorage.setItem('challengeProgress', JSON.stringify(existingProgress))
    
    // Navigate back to dashboard
    navigate('/dashboard')
  }

  // Exit without saving
  const exitWithoutSaving = () => {
    navigate('/dashboard')
  }

  return (
    <div className="relative min-h-screen text-white overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0A0A2A] via-[#1A1A4A] to-[#1A2A5A] opacity-100 -z-20"></div>
      <div className="fixed inset-0 bg-black/30 -z-15"></div>
      <HexGrid />
      <CircuitLines />
      
      <div className="relative z-10 p-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={exitWithoutSaving}
            className="flex items-center text-[#B8C4E0] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Dashboard
          </button>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center bg-[#0A0A1A]/60 backdrop-blur-md border border-[#9D4EDD]/20 rounded-md px-4 py-2">
              <Clock className="w-4 h-4 mr-2 text-[#9D4EDD]" />
              <span className="font-mono text-[#E6EDF3]">{formatTime(elapsedTime)}</span>
            </div>
            
            <button
              onClick={toggleTracking}
              className={`flex items-center px-4 py-2 rounded-md transition-colors ${
                isTrackingActive
                  ? 'bg-[#FF5555]/20 text-[#FF5555] border border-[#FF5555]/30'
                  : 'bg-[#0096FF]/20 text-[#0096FF] border border-[#0096FF]/30'
              }`}
            >
              {isTrackingActive ? (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Pause Tracking
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Start Tracking
                </>
              )}
            </button>
          </div>
        </div>
        
        {/* Challenge Info */}
        <div className="mb-6 bg-[#1A1A3A]/60 backdrop-blur-md border border-[#9D4EDD]/20 rounded-lg p-5 relative overflow-hidden">
          <CornerBorders />
          
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#9D4EDD] to-[#0096FF]">
            {challenge?.title || `${exerciseTypes[activityType].name} Challenge`}
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#9D4EDD]/20 border border-[#9D4EDD]/40">
                <Dumbbell className="w-5 h-5 text-[#9D4EDD]" />
              </div>
              <div>
                <p className="text-[#B8C4E0] text-sm">Exercise</p>
                <p className="text-[#E6EDF3] font-medium">{exerciseTypes[activityType].name}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#0096FF]/20 border border-[#0096FF]/40">
                <Activity className="w-5 h-5 text-[#0096FF]" />
              </div>
              <div>
                <p className="text-[#B8C4E0] text-sm">Target</p>
                <p className="text-[#E6EDF3] font-medium">{exerciseTypes[activityType].targetSets} sets × {exerciseTypes[activityType].targetReps} reps</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#FFD700]/20 border border-[#FFD700]/40">
                <Trophy className="w-5 h-5 text-[#FFD700]" />
              </div>
              <div>
                <p className="text-[#B8C4E0] text-sm">Reward</p>
                <p className="text-[#E6EDF3] font-medium">+{exerciseTypes[activityType].xpReward} XP per set</p>
              </div>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-[#0A0A1A]/60 rounded-md border border-[#9D4EDD]/10">
            <p className="text-[#B8C4E0]">{exerciseTypes[activityType].description}</p>
          </div>
        </div>
        
        {/* Exercise Tracking Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Camera and Canvas Container */}
          <div className="lg:col-span-2">
            <div className="relative bg-[#1A1A3A]/60 backdrop-blur-md border border-[#9D4EDD]/20 rounded-lg p-5 h-full">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#9D4EDD] to-[#0096FF]"></div>
              
              {/* Video and Canvas display */}
              <div className="relative aspect-video w-full bg-[#0A0A1A] rounded-md overflow-hidden">
                {!isTrackingActive && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                    <Play className="w-16 h-16 text-[#9D4EDD] opacity-50" />
                    <p className="text-[#B8C4E0] mt-4">Click Start Tracking to begin</p>
                  </div>
                )}
                <video 
                  ref={videoRef} 
                  className="absolute inset-0 w-full h-full object-cover hidden" 
                  playsInline
                  muted
                ></video>
                <canvas 
                  ref={canvasRef} 
                  className="absolute inset-0 w-full h-full object-cover" 
                ></canvas>
              </div>
              
              {/* Instructions */}
              {isTrackingActive && (
                <div className="mt-4 p-3 bg-[#0A0A1A]/80 rounded-md border border-[#9D4EDD]/10">
                  <h3 className="text-[#0096FF] font-medium mb-2">Instructions:</h3>
                  <ul className="text-[#B8C4E0] text-sm space-y-1">
                    <li>- Position yourself clearly in the camera view</li>
                    <li>- Perform the exercise with proper form</li>
                    <li>- Complete {exerciseTypes[activityType].targetReps} repetitions per set</li>
                    <li>- Rest between sets as needed</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
          
          {/* Progress Stats */}
          <div className="lg:col-span-1">
            <div className="bg-[#1A1A3A]/60 backdrop-blur-md border border-[#9D4EDD]/20 rounded-lg p-5 h-full">
              <h2 className="text-lg font-semibold text-[#E6EDF3] mb-4 flex items-center">
                <Activity className="w-5 h-5 mr-2 text-[#9D4EDD]" />
                Progress Tracking
              </h2>
              
              {/* Stats Grid */}
              <div className="space-y-4">
                {/* Current Rep Counter */}
                <div className="bg-[#0A0A1A]/80 rounded-lg p-4 border border-[#9D4EDD]/10">
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-[#B8C4E0]">Current Reps</div>
                    <div className="text-2xl font-bold text-[#0096FF]">{count} <span className="text-xs text-[#B8C4E0]">/ {exerciseTypes[activityType].targetReps}</span></div>
                  </div>
                  <div className="mt-2 h-2 bg-[#0A0A1A] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#9D4EDD] to-[#0096FF] rounded-full"
                      style={{ 
                        width: `${(count / exerciseTypes[activityType].targetReps) * 100}%` 
                      }}
                    ></div>
                  </div>
                  
                </div>
                
                {/* Set Counter */}
                <div className="bg-[#0A0A1A]/80 rounded-lg p-4 border border-[#9D4EDD]/10">
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-[#B8C4E0]">Sets Completed</div>
                    <div className="text-2xl font-bold text-[#9D4EDD]">{sets} <span className="text-xs text-[#B8C4E0]">/ {exerciseTypes[activityType].targetSets}</span></div>
                  </div>
                  <div className="mt-2 h-2 bg-[#0A0A1A] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#9D4EDD] to-[#0096FF] rounded-full"
                      style={{ 
                        width: `${(sets / exerciseTypes[activityType].targetSets) * 100}%` 
                      }}
                    ></div>
                  </div>
                </div>
                
                {/* Total Progress */}
                <div className="bg-[#0A0A1A]/80 rounded-lg p-4 border border-[#9D4EDD]/10">
                  <div className="flex justify-between items-center mb-2">
                    <div className="text-sm text-[#B8C4E0]">Overall Progress</div>
                    <div className="text-sm font-medium text-[#E6EDF3]">
                      {Math.round((sets / exerciseTypes[activityType].targetSets) * 100)}%
                    </div>
                  </div>
                  <div className="h-2 bg-[#0A0A1A] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#9D4EDD] to-[#0096FF] rounded-full"
                      style={{ 
                        width: `${(sets / exerciseTypes[activityType].targetSets) * 100}%` 
                      }}
                    ></div>
                  </div>
                </div>
                
                {/* Potential XP */}
                <div className="bg-[#0A0A1A]/80 rounded-lg p-4 border border-[#9D4EDD]/10">
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-[#B8C4E0]">XP Earned So Far</div>
                    <div className="text-xl font-bold text-[#FFD700]">
                      +{sets * exerciseTypes[activityType].xpReward} XP
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Complete Challenge Button */}
              <div className="mt-6">
                <button
                  onClick={handleCompleteChallenge}
                  disabled={!isTrackingActive}
                  className={`w-full py-3 px-4 rounded-md flex items-center justify-center font-medium ${
                    isTrackingActive
                      ? 'bg-gradient-to-r from-[#9D4EDD] to-[#0096FF] text-white hover:opacity-90'
                      : 'bg-[#0A0A1A]/80 text-[#B8C4E0] cursor-not-allowed'
                  }`}
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Complete Challenge
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Exit Buttons */}
        <div className="flex justify-between mb-8">
          <button
            onClick={exitWithoutSaving}
            className="flex items-center px-6 py-3 rounded-md bg-[#0A0A1A]/80 text-[#B8C4E0] border border-[#0A0A1A] hover:bg-[#1A1A3A]/50"
          >
            <X className="w-5 h-5 mr-2" />
            Exit Without Saving
          </button>
          
          <button
            onClick={handleCompleteChallenge}
            className="flex items-center px-6 py-3 rounded-md bg-gradient-to-r from-[#9D4EDD] to-[#0096FF] text-white font-medium hover:opacity-90"
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            Save Progress
          </button>
        </div>
      </div>
      
      {/* Completion Modal */}
      <CompletionModal
        show={showCompletionModal}
        stats={{
          exerciseName: exerciseTypes[activityType].name,
          reps: sets * exerciseTypes[activityType].targetReps,
          sets: sets,
          time: formatTime(elapsedTime),
          xp: sets * exerciseTypes[activityType].xpReward
        }}
        onClose={exitWithoutSaving}
        onSave={saveProgress}
      />
    </div>
  )
}

export default ChallengeTracker