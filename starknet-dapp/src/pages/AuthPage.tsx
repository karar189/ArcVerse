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
      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-center mb-6">Create Your Account</h2>
          
          <div className="mb-6">
            <p className="text-gray-600 mb-2">Connected Wallet:</p>
            <div className="bg-gray-100 p-3 rounded-lg break-all font-mono text-sm">
              {address}
            </div>
          </div>
          
          <div className="mb-6">
            <label className="block text-gray-700 mb-2" htmlFor="displayName">
              Display Name
            </label>
            <input
              id="displayName"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Choose a display name"
            />
          </div>
          
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
              {error}
            </div>
          )}
          
          <div className="flex space-x-4">
            <button
              onClick={register}
              disabled={loading}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Register'}
            </button>
            
            <button
              onClick={disconnectWallet}
              disabled={loading}
              className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Login view
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Solo Fitness</h1>
          <p className="text-gray-600">Level up your physique. Stake to commit.</p>
        </div>
        
        {address && (
          <div className="mb-6">
            <p className="text-gray-600 mb-2">Connected Wallet:</p>
            <div className="bg-gray-100 p-3 rounded-lg break-all font-mono text-sm">
              {address}
            </div>
          </div>
        )}
        
        {error && (
          <div className="mb-6 p-3 bg-red-100 text-red-700 rounded-lg">
            {error}
          </div>
        )}
        
        {!address ? (
          <button
            onClick={connectWallet}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 flex items-center justify-center"
          >
            {loading ? (
              <span>Connecting...</span>
            ) : (
              <>
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 18V19C21 20.1 20.1 21 19 21H5C3.89 21 3 20.1 3 19V5C3 3.9 3.89 3 5 3H19C20.1 3 21 3.9 21 5V6H12C10.89 6 10 6.9 10 8V16C10 17.1 10.89 18 12 18H21ZM12 16H22V8H12V16ZM16 13.5C15.17 13.5 14.5 12.83 14.5 12C14.5 11.17 15.17 10.5 16 10.5C16.83 10.5 17.5 11.17 17.5 12C17.5 12.83 16.83 13.5 16 13.5Z" fill="currentColor"/>
                </svg>
                Connect Starknet Wallet
              </>
            )}
          </button>
        ) : (
          <div className="space-y-4">
            <button
              onClick={authenticate}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {loading ? 'Authenticating...' : 'Sign In with Wallet'}
            </button>
            
            <button
              onClick={disconnectWallet}
              disabled={loading}
              className="w-full bg-gray-200 text-gray-800 py-3 px-4 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 disabled:opacity-50"
            >
              Disconnect Wallet
            </button>
          </div>
        )}
        
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>By connecting your wallet, you agree to our</p>
          <div className="mt-1">
            <a href="/terms" className="text-blue-600 hover:underline">Terms of Service</a>
            {' & '}
            <a href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;