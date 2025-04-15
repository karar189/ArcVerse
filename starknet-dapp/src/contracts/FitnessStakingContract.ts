//@ts-nocheck
//@ts-ignore
import { Contract } from "starknet";
import { useContract } from "@starknet-react/core";
import { shortString } from "starknet";

// ABI will need to be extracted from your contract
export const CONTRACT_ADDRESS = "0x06dc4db49f1c395fe29fc3fb756c9f73a5ad8a0570b9603a23f3d621707f1434";

// This will be your contract ABI (simplified version for this example)
const ABI = [
    {
      "name": "FitnessStakingContract",
      "type": "impl",
      "interface_name": "stake::IFitnessStakingContract"
    },
    {
      "name": "core::integer::u256",
      "type": "struct",
      "members": [
        {
          "name": "low",
          "type": "core::integer::u128"
        },
        {
          "name": "high",
          "type": "core::integer::u128"
        }
      ]
    },
    {
      "name": "core::bool",
      "type": "enum",
      "variants": [
        {
          "name": "False",
          "type": "()"
        },
        {
          "name": "True",
          "type": "()"
        }
      ]
    },
    {
      "name": "stake::IFitnessStakingContract",
      "type": "interface",
      "items": [
        {
          "name": "set_reward_amount",
          "type": "function",
          "inputs": [
            {
              "name": "amount",
              "type": "core::integer::u256"
            }
          ],
          "outputs": [],
          "state_mutability": "external"
        },
        {
          "name": "set_reward_duration",
          "type": "function",
          "inputs": [
            {
              "name": "duration",
              "type": "core::integer::u256"
            }
          ],
          "outputs": [],
          "state_mutability": "external"
        },
        {
          "name": "set_penalty_percentage",
          "type": "function",
          "inputs": [
            {
              "name": "percentage",
              "type": "core::integer::u256"
            }
          ],
          "outputs": [],
          "state_mutability": "external"
        },
        {
          "name": "create_challenge",
          "type": "function",
          "inputs": [
            {
              "name": "challenge_id",
              "type": "core::felt252"
            },
            {
              "name": "duration",
              "type": "core::integer::u256"
            },
            {
              "name": "min_activities",
              "type": "core::integer::u256"
            }
          ],
          "outputs": [],
          "state_mutability": "external"
        },
        {
          "name": "join_challenge",
          "type": "function",
          "inputs": [
            {
              "name": "challenge_id",
              "type": "core::felt252"
            },
            {
              "name": "stake_amount",
              "type": "core::integer::u256"
            }
          ],
          "outputs": [],
          "state_mutability": "external"
        },
        {
          "name": "record_activity",
          "type": "function",
          "inputs": [
            {
              "name": "challenge_id",
              "type": "core::felt252"
            }
          ],
          "outputs": [],
          "state_mutability": "external"
        },
        {
          "name": "complete_challenge",
          "type": "function",
          "inputs": [
            {
              "name": "challenge_id",
              "type": "core::felt252"
            }
          ],
          "outputs": [],
          "state_mutability": "external"
        },
        {
          "name": "withdraw_stake",
          "type": "function",
          "inputs": [
            {
              "name": "challenge_id",
              "type": "core::felt252"
            }
          ],
          "outputs": [],
          "state_mutability": "external"
        },
        {
          "name": "get_rewards",
          "type": "function",
          "inputs": [
            {
              "name": "account",
              "type": "core::starknet::contract_address::ContractAddress"
            }
          ],
          "outputs": [
            {
              "type": "core::integer::u256"
            }
          ],
          "state_mutability": "view"
        },
        {
          "name": "claim_rewards",
          "type": "function",
          "inputs": [],
          "outputs": [],
          "state_mutability": "external"
        },
        {
          "name": "get_user_challenge_status",
          "type": "function",
          "inputs": [
            {
              "name": "account",
              "type": "core::starknet::contract_address::ContractAddress"
            },
            {
              "name": "challenge_id",
              "type": "core::felt252"
            }
          ],
          "outputs": [
            {
              "type": "(core::bool, core::integer::u256, core::integer::u256)"
            }
          ],
          "state_mutability": "view"
        }
      ]
    },
    {
      "name": "constructor",
      "type": "constructor",
      "inputs": [
        {
          "name": "staking_token_address",
          "type": "core::starknet::contract_address::ContractAddress"
        },
        {
          "name": "reward_token_address",
          "type": "core::starknet::contract_address::ContractAddress"
        },
        {
          "name": "initial_penalty_percentage",
          "type": "core::integer::u256"
        }
      ]
    },
    {
      "kind": "struct",
      "name": "stake::FitnessStakingContract::Deposit",
      "type": "event",
      "members": [
        {
          "kind": "data",
          "name": "user",
          "type": "core::starknet::contract_address::ContractAddress"
        },
        {
          "kind": "data",
          "name": "amount",
          "type": "core::integer::u256"
        }
      ]
    },
    {
      "kind": "struct",
      "name": "stake::FitnessStakingContract::Withdrawal",
      "type": "event",
      "members": [
        {
          "kind": "data",
          "name": "user",
          "type": "core::starknet::contract_address::ContractAddress"
        },
        {
          "kind": "data",
          "name": "amount",
          "type": "core::integer::u256"
        }
      ]
    },
    {
      "kind": "struct",
      "name": "stake::FitnessStakingContract::RewardsFinished",
      "type": "event",
      "members": [
        {
          "kind": "data",
          "name": "msg",
          "type": "core::felt252"
        }
      ]
    },
    {
      "kind": "struct",
      "name": "stake::FitnessStakingContract::ChallengeCreated",
      "type": "event",
      "members": [
        {
          "kind": "data",
          "name": "challenge_id",
          "type": "core::felt252"
        },
        {
          "kind": "data",
          "name": "duration",
          "type": "core::integer::u256"
        },
        {
          "kind": "data",
          "name": "min_activities",
          "type": "core::integer::u256"
        }
      ]
    },
    {
      "kind": "struct",
      "name": "stake::FitnessStakingContract::ChallengeJoined",
      "type": "event",
      "members": [
        {
          "kind": "data",
          "name": "user",
          "type": "core::starknet::contract_address::ContractAddress"
        },
        {
          "kind": "data",
          "name": "challenge_id",
          "type": "core::felt252"
        },
        {
          "kind": "data",
          "name": "stake_amount",
          "type": "core::integer::u256"
        }
      ]
    },
    {
      "kind": "struct",
      "name": "stake::FitnessStakingContract::ActivityRecorded",
      "type": "event",
      "members": [
        {
          "kind": "data",
          "name": "user",
          "type": "core::starknet::contract_address::ContractAddress"
        },
        {
          "kind": "data",
          "name": "challenge_id",
          "type": "core::felt252"
        },
        {
          "kind": "data",
          "name": "activity_count",
          "type": "core::integer::u256"
        }
      ]
    },
    {
      "kind": "struct",
      "name": "stake::FitnessStakingContract::ChallengeCompleted",
      "type": "event",
      "members": [
        {
          "kind": "data",
          "name": "user",
          "type": "core::starknet::contract_address::ContractAddress"
        },
        {
          "kind": "data",
          "name": "challenge_id",
          "type": "core::felt252"
        }
      ]
    },
    {
      "kind": "struct",
      "name": "stake::FitnessStakingContract::PenaltyApplied",
      "type": "event",
      "members": [
        {
          "kind": "data",
          "name": "user",
          "type": "core::starknet::contract_address::ContractAddress"
        },
        {
          "kind": "data",
          "name": "challenge_id",
          "type": "core::felt252"
        },
        {
          "kind": "data",
          "name": "penalty_amount",
          "type": "core::integer::u256"
        }
      ]
    },
    {
      "kind": "enum",
      "name": "stake::FitnessStakingContract::Event",
      "type": "event",
      "variants": [
        {
          "kind": "nested",
          "name": "Deposit",
          "type": "stake::FitnessStakingContract::Deposit"
        },
        {
          "kind": "nested",
          "name": "Withdrawal",
          "type": "stake::FitnessStakingContract::Withdrawal"
        },
        {
          "kind": "nested",
          "name": "RewardsFinished",
          "type": "stake::FitnessStakingContract::RewardsFinished"
        },
        {
          "kind": "nested",
          "name": "ChallengeCreated",
          "type": "stake::FitnessStakingContract::ChallengeCreated"
        },
        {
          "kind": "nested",
          "name": "ChallengeJoined",
          "type": "stake::FitnessStakingContract::ChallengeJoined"
        },
        {
          "kind": "nested",
          "name": "ActivityRecorded",
          "type": "stake::FitnessStakingContract::ActivityRecorded"
        },
        {
          "kind": "nested",
          "name": "ChallengeCompleted",
          "type": "stake::FitnessStakingContract::ChallengeCompleted"
        },
        {
          "kind": "nested",
          "name": "PenaltyApplied",
          "type": "stake::FitnessStakingContract::PenaltyApplied"
        }
      ]
    }
  ]

export function useFitnessStakingContract() {
  return useContract({
    abi: ABI,
    address: CONTRACT_ADDRESS,
  });
}

export function stringToFelt252(str: string): string {
    try {
      return shortString.encodeShortString(str);
    } catch (error) {
      // If the string is too long, generate a numeric id instead
      return BigInt(parseInt(String(Date.now()))).toString();
    }
  }