//@ts-ignore
//@ts-nocheck
import { useState } from 'react';
import { useFitnessStakingContract } from '../contracts/FitnessStakingContract';
import { useAccount, useContract, useContractWrite } from '@starknet-react/core';
import { toBigInt } from 'starknet';

export function useStakingContract() {
  const { address } = useAccount();
  const { contract } = useFitnessStakingContract();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // For creating a challenge
  const { writeAsync: createChallenge } = useContractWrite({
    calls: [],
  });

  // For joining a challenge
  const { writeAsync: joinChallenge } = useContractWrite({
    calls: [],
  });

  // Create a challenge based on the assessment
  const createFitnessChallenge = async (
    duration: number = 86400, // default 1 day in seconds
    minActivities: number = 1, // default 1 activity
    customChallengeId?: string
  ) => {
    if (!contract || !address) {
      setError("Contract not loaded or wallet not connected");
      return false;
    }

    try {
      setIsLoading(true);
      setError(null);

      // Generate a challenge ID based on user address + timestamp if not provided
      const challengeId = customChallengeId || 
        `${parseInt(address.slice(0, 10), 16)}_${Math.floor(Date.now() / 1000)}`;
      
      // Call the create_challenge function
      const response = await createChallenge({
        contractAddress: contract.address,
        entrypoint: "create_challenge",
        calldata: [
          challengeId, // challenge_id as felt252
          { type: 'u256', low: duration, high: 0 }, // duration as u256
          { type: 'u256', low: minActivities, high: 0 }, // min_activities as u256
        ],
      });

      console.log("Challenge created successfully:", response);
      return { success: true, challengeId, response };
    } catch (err) {
      console.error("Error creating challenge:", err);
      setError(`Failed to create challenge: ${err.message || err}`);
      return { success: false, error: err };
    } finally {
      setIsLoading(false);
    }
  };

  // Join a challenge
  const joinFitnessChallenge = async (
    challengeId: string, 
    stakeAmount: number // amount in smallest units
  ) => {
    if (!contract || !address) {
      setError("Contract not loaded or wallet not connected");
      return false;
    }

    try {
      setIsLoading(true);
      setError(null);
      
      // Call the join_challenge function
      const response = await joinChallenge({
        contractAddress: contract.address,
        entrypoint: "join_challenge",
        calldata: [
          challengeId, // challenge_id as felt252
          { type: 'u256', low: stakeAmount, high: 0 }, // stake_amount as u256
        ],
      });

      console.log("Joined challenge successfully:", response);
      return { success: true, challengeId, response };
    } catch (err) {
      console.error("Error joining challenge:", err);
      setError(`Failed to join challenge: ${err.message || err}`);
      return { success: false, error: err };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    createFitnessChallenge,
    joinFitnessChallenge,
    isLoading,
    error,
  };
}