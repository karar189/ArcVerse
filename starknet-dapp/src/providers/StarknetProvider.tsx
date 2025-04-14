//@ts-nocheck
//@ts-ignore
import React from 'react';
import { StarknetConfig } from '@starknet-react/core';

// Import connectors from the correct path
import { InjectedConnector } from 'starknetkit/injected';
import { WebWalletConnector } from 'starknetkit/webwallet';

// Create a simple provider factory function
const createProvider = () => {
  return {
    getChainId: async () => BigInt('0x534e5f5345504f4c4941'), // Sepolia chain ID
    getBlock: async () => ({}),
    getTransaction: async () => ({}),
    getTransactionReceipt: async () => ({}),
    waitForTransaction: async () => ({}),
    getClassAt: async () => ({}),
    getContractVersion: async () => ({}),
    // Add other required provider methods as needed
  };
};

// Simple chain definitions
const mainnet = {
  id: BigInt('0x534e5f4d41494e'),
  name: 'Mainnet',
  network: 'mainnet',
};

const sepolia = {
  id: BigInt('0x534e5f5345504f4c4941'),
  name: 'Sepolia',
  network: 'sepolia',
};

// Define your provider component
export function StarknetProvider({ children }: { children: React.ReactNode }) {
  // Define the connectors for StarknetKit
  const connectors = [
    new InjectedConnector({ options: { id: "argentX", name: "Argent X" } }),
    new InjectedConnector({ options: { id: "braavos", name: "Braavos" } }),
    new WebWalletConnector({ url: "https://web.argent.xyz" })
  ];

  return (
    <StarknetConfig
      chains={[mainnet, sepolia]}
      provider={createProvider}
      connectors={connectors}
    >
      {children}
    </StarknetConfig>
  );
}

export default StarknetProvider;