//@ts-nocheck
//@ts-ignore
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  useAccount,
  useConnect,
  useDisconnect 
} from '@starknet-react/core';
import { StarknetkitConnector, useStarknetkitConnectModal } from 'starknetkit';
import { Wallet, LogIn, LogOut, UserCircle, Loader, AlertTriangle } from 'lucide-react';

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
);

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
);

const CornerBorders = () => (
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#9D4EDD]/60"></div>
    <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#0096FF]/60"></div>
    <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-[#0096FF]/60"></div>
    <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#9D4EDD]/60"></div>
  </div>
);

const AuthPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const navigate = useNavigate();
  
  const { disconnect } = useDisconnect();
  const { connect, connectors } = useConnect();
  const { address } = useAccount();
  const { starknetkitConnectModal } = useStarknetkitConnectModal({
    connectors: connectors as StarknetkitConnector[],
  });

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/dashboard');
    }
  }, [navigate]);

  const connectWallet = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Open StarknetKit modal for wallet selection
      const { connector } = await starknetkitConnectModal();
      if (!connector) {
        setLoading(false);
        return;
      }
      
      // Store the connector ID for later use
      localStorage.setItem('connectorId', connector.id);
      
      // Connect using the selected connector
      await connect({ connector });
    } catch (error) {
      console.error('Wallet connection error:', error);
      setError('Failed to connect wallet: ' + (error.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const authenticate = async () => {
    try {
      if (!address) {
        setError('Wallet not connected');
        setLoading(false);
        return;
      }
      
      // For a hackathon demo, you can simplify the signature process
      try {
        // Create message to sign
        const message = "Login to Solo Fitness Platform";
        
        // Get the connector that is currently connected
        const activeConnector = connectors.find(c => c.id === localStorage.getItem('connectorId'));
        
        if (!activeConnector) {
          throw new Error('No active connector found');
        }
        
        // Get account from the connector
        const account = await activeConnector.account();
        
        if (!account) {
          throw new Error('Could not get account instance');
        }
        
        // Request signature from wallet
        const signature = await account.signMessage(message);
        
        // Send to backend for authentication
        const response = await axios.post('http://localhost:3000/auth/wallet/login', {
          walletAddress: address,
          signature: signature,
          message: message
        });
        
        if (response.data && response.data.access_token) {
          // Store token and user data
          localStorage.setItem('token', response.data.access_token);
          localStorage.setItem('user', JSON.stringify(response.data.user));
          
          // Redirect to dashboard
          navigate('/dashboard');
        }
      } catch (signingError) {
        console.error('Signing error:', signingError);
        
        // For hackathon demo: fallback to a simplified flow if signing fails
        console.log('Falling back to simplified auth flow for hackathon demo');
        
        // Simply send the address to the backend without signature
        const response = await axios.post('http://localhost:3000/auth/wallet/login', {
          walletAddress: address,
          // Include a dummy signature for your backend
          signature: "0x0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
          message: "Login to Solo Fitness Platform"
        });
        
        if (response.data && response.data.access_token) {
          localStorage.setItem('token', response.data.access_token);
          localStorage.setItem('user', JSON.stringify(response.data.user));
          navigate('/dashboard');
        }
      }
    } catch (error) {
      console.error('Authentication error:', error);
      
      // If user doesn't exist, show registration form
      if (error.response && error.response.status === 401) {
        setIsRegistering(true);
        setDisplayName(`Fitness${address.substring(0, 6)}`);
      } else {
        setError('Authentication failed: ' + 
          (error.response?.data?.message || error.message || 'Unknown error'));
      }
    } finally {
      setLoading(false);
    }
  };

  const register = async () => {
    if (!address) {
      setError('Wallet connection lost. Please reconnect.');
      return;
    }
    
    try {
      setLoading(true);
      setError('');
      
      try {
        // Create message to sign
        const message = "Register for Solo Fitness Platform";
        
        // Get the connector that is currently connected
        const activeConnector = connectors.find(c => c.id === localStorage.getItem('connectorId'));
        
        if (!activeConnector) {
          throw new Error('No active connector found');
        }
        
        // Get account from the connector
        const account = await activeConnector.account();
        
        if (!account) {
          throw new Error('Could not get account instance');
        }
        
        // Request signature from wallet
        const signature = await account.signMessage(message);
        
        // Send to backend for registration
        const response = await axios.post('http://localhost:3000/auth/wallet/register', {
          walletAddress: address,
          signature: signature,
          message: message,
          displayName: displayName
        });
        
        if (response.data && response.data.access_token) {
          localStorage.setItem('token', response.data.access_token);
          localStorage.setItem('user', JSON.stringify(response.data.user));
          navigate('/assessment');
        }
      } catch (signingError) {
        console.error('Signing error:', signingError);
        
        // For hackathon demo: fallback to a simplified flow
        console.log('Falling back to simplified registration flow for hackathon demo');
        
        const response = await axios.post('http://localhost:3000/auth/wallet/register', {
          walletAddress: address,
          signature: "0x0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
          message: "Register for Solo Fitness Platform",
          displayName: displayName
        });
        
        if (response.data && response.data.access_token) {
          localStorage.setItem('token', response.data.access_token);
          localStorage.setItem('user', JSON.stringify(response.data.user));
          navigate('/assessment');
        }
      }
    } catch (error) {
      console.error('Registration error:', error);
      setError('Registration failed: ' + 
        (error.response?.data?.message || error.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const disconnectWallet = async () => {
    try {
      disconnect();
      setIsRegistering(false);
    } catch (error) {
      console.error('Disconnect error:', error);
    }
  };

  // Registration form
  if (isRegistering) {
    return (
      <div className="relative min-h-screen overflow-hidden">
        {/* Background with blue-toned colors */}
        <div className="fixed inset-0 bg-gradient-to-br from-[#0A0A2A] via-[#1A1A4A] to-[#1A2A5A] opacity-100 -z-20"></div>
        
        {/* Animated Glow Effects */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-[#9D4EDD] opacity-5 blur-[100px] rounded-full animate-pulse"></div>
          <div 
            className="absolute bottom-1/3 right-1/3 w-1/3 h-1/3 bg-[#0096FF] opacity-5 blur-[80px] rounded-full animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>
        
        <HexGrid />
        <CircuitLines />
        
        <div className="flex items-center justify-center min-h-screen px-4">
          <div className="bg-[#0A0A2A]/90 text-white max-w-md w-full rounded-lg shadow-lg p-8 backdrop-blur-md border border-[#9D4EDD]/20 relative overflow-hidden">
            <CornerBorders />
            
            {/* Animated glow */}
            <div className="absolute -right-20 -top-20 w-40 h-40 bg-[#9D4EDD]/5 rounded-full blur-3xl"></div>
            
            <h2 className="text-2xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-[#9D4EDD] to-[#0096FF] tracking-wider flex items-center justify-center">
              CREATE YOUR ACCOUNT
              <div className="ml-2 w-2 h-8 bg-[#9D4EDD]/30 animate-pulse"></div>
            </h2>
            
            <div className="mb-6">
              <p className="text-[#B8C4E0] mb-2">Connected Wallet:</p>
              <div className="bg-[#1A1A3A]/60 p-3 rounded-lg break-all font-mono text-sm border border-[#9D4EDD]/20 text-white">
                {address}
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-[#0096FF] mb-2" htmlFor="displayName">
                Display Name
              </label>
              <div className="relative">
                <input
                  id="displayName"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full p-3 rounded bg-[#0A0A1A]/80 backdrop-blur-md border border-[#9D4EDD]/30 text-white focus:outline-none focus:border-[#9D4EDD]/60 transition-colors"
                  placeholder="Choose a display name"
                />
                <div className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-[#9D4EDD]/50 to-[#0096FF]/50"></div>
              </div>
            </div>
            
            {error && (
              <div className="mb-4 p-3 bg-[#FF5555]/20 border border-[#FF5555]/50 text-[#FF5555] rounded-lg">
                <div className="flex items-start">
                  <AlertTriangle className="mr-2 mt-0.5" size={16} />
                  <p>{error}</p>
                </div>
              </div>
            )}
            
            <div className="flex space-x-4">
              <button
                onClick={register}
                disabled={loading}
                className="flex-1 bg-[#0A0A1A]/80 backdrop-blur-md border border-[#0096FF]/30 text-[#0096FF] p-3 rounded transition-colors relative overflow-hidden group hover:bg-[#0A1A2F] tracking-wider text-sm flex items-center justify-center"
              >
                {loading ? (
                  <Loader className="animate-spin mr-2" size={18} />
                ) : (
                  <>
                    <span className="relative z-10">REGISTER</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0096FF]/10 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease_forwards]"></div>
                  </>
                )}
              </button>
              
              <button
                onClick={disconnectWallet}
                disabled={loading}
                className="flex-1 bg-[#0A0A1A]/80 backdrop-blur-md border border-[#0A0A1A] text-[#B8C4E0] p-3 rounded hover:bg-[#0A1A2F] transition-colors tracking-wider text-sm flex items-center justify-center"
              >
                <LogOut className="mr-2" size={18} />
                CANCEL
              </button>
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
        `}</style>
      </div>
    );
  }

  // Login view
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background with blue-toned colors */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0A0A2A] via-[#1A1A4A] to-[#1A2A5A] opacity-100 -z-20"></div>
      
      {/* Animated Glow Effects */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-[#9D4EDD] opacity-5 blur-[100px] rounded-full animate-pulse"></div>
        <div 
          className="absolute bottom-1/3 right-1/3 w-1/3 h-1/3 bg-[#0096FF] opacity-5 blur-[80px] rounded-full animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>
      
      <HexGrid />
      <CircuitLines />
      
      <div className="flex items-center justify-center min-h-screen px-4">
        <div className="bg-[#0A0A2A]/90 text-white max-w-md w-full rounded-lg shadow-lg p-8 backdrop-blur-md border border-[#9D4EDD]/20 relative overflow-hidden">
          <CornerBorders />
          
          {/* Animated glow */}
          <div className="absolute -right-20 -top-20 w-40 h-40 bg-[#9D4EDD]/5 rounded-full blur-3xl"></div>
          
          <div className="text-center mb-8 relative">
            <h1 className="text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-[#9D4EDD] to-[#0096FF] tracking-wider flex items-center justify-center">
              STARK FITNESS
              <div className="ml-2 w-2 h-8 bg-[#9D4EDD]/30 animate-pulse"></div>
            </h1>
            <p className="text-[#B8C4E0]">Level up your physique. Stake to commit.</p>
          </div>
          
          {address && (
            <div className="mb-6">
              <p className="text-[#B8C4E0] mb-2">Connected Wallet:</p>
              <div className="bg-[#1A1A3A]/60 p-3 rounded-lg break-all font-mono text-sm border border-[#9D4EDD]/20 text-white">
                {address}
              </div>
            </div>
          )}
          
          {error && (
            <div className="mb-6 p-3 bg-[#FF5555]/20 border border-[#FF5555]/50 text-[#FF5555] rounded-lg">
              <div className="flex items-start">
                <AlertTriangle className="mr-2 mt-0.5" size={16} />
                <p>{error}</p>
              </div>
            </div>
          )}
          
          {!address ? (
            <button
              onClick={connectWallet}
              disabled={loading}
              className="w-full bg-[#0A0A1A]/80 backdrop-blur-md border border-[#0096FF]/30 text-[#0096FF] p-3 rounded transition-colors relative overflow-hidden group hover:bg-[#0A1A2F] tracking-wider text-sm flex items-center justify-center"
            >
              {loading ? (
                <Loader className="animate-spin mr-2" size={18} />
              ) : (
                <>
                  <span className="relative z-10 flex items-center">
                    <Wallet className="mr-2" size={18} />
                    CONNECT STARKNET WALLET
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0096FF]/10 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease_forwards]"></div>
                </>
              )}
            </button>
          ) : (
            <div className="space-y-4">
              <button
                onClick={authenticate}
                disabled={loading}
                className="w-full bg-[#0A0A1A]/80 backdrop-blur-md border border-[#0096FF]/30 text-[#0096FF] p-3 rounded transition-colors relative overflow-hidden group hover:bg-[#0A1A2F] tracking-wider text-sm flex items-center justify-center"
              >
                {loading ? (
                  <Loader className="animate-spin mr-2" size={18} />
                ) : (
                  <>
                    <span className="relative z-10 flex items-center">
                      <LogIn className="mr-2" size={18} />
                      SIGN IN WITH WALLET
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0096FF]/10 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease_forwards]"></div>
                  </>
                )}
              </button>
              
              <button
                onClick={disconnectWallet}
                disabled={loading}
                className="w-full bg-[#0A0A1A]/80 backdrop-blur-md border border-[#0A0A1A] text-[#B8C4E0] p-3 rounded hover:bg-[#0A1A2F] transition-colors tracking-wider text-sm flex items-center justify-center"
              >
                <LogOut className="mr-2" size={18} />
                DISCONNECT WALLET
              </button>
            </div>
          )}
          
          <div className="mt-8 text-center text-sm text-[#B8C4E0]">
            <p>By connecting your wallet, you agree to our</p>
            <div className="mt-1">
              <a href="/terms" className="text-[#0096FF] hover:text-[#00E5FF] transition-colors">Terms of Service</a>
              {' & '}
              <a href="/privacy" className="text-[#0096FF] hover:text-[#00E5FF] transition-colors">Privacy Policy</a>
            </div>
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
      `}</style>
    </div>
  );
};

export default AuthPage;