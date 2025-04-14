//@ts-nocheck
//@ts-ignore
import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import Footer from './Footer';
import { Moon, Sun } from 'lucide-react';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Apply Solo Leveling dungeon effects
  useEffect(() => {
    // Add scanlines effect
    const scanlines = document.createElement('div');
    scanlines.classList.add('fixed', 'inset-0', 'pointer-events-none', 'z-50', 'opacity-5');
    scanlines.style.background = 'linear-gradient(to bottom, transparent 50%, rgba(0, 0, 0, 0.5) 51%, transparent 51%)';
    scanlines.style.backgroundSize = '100% 4px';
    scanlines.style.animation = 'scanlines 0.2s linear infinite';
    document.body.appendChild(scanlines);

    // Add keyframes for animations if not already added
    if (!document.querySelector('#solo-leveling-keyframes')) {
      const style = document.createElement('style');
      style.id = 'solo-leveling-keyframes';
      style.innerHTML = `
        @keyframes scanlines {
          0% { transform: translateY(0) }
          100% { transform: translateY(4px) }
        }
        @keyframes glow {
          0% { box-shadow: 0 0 5px rgba(66, 144, 226, 0.5) }
          50% { box-shadow: 0 0 20px rgba(66, 144, 226, 0.8) }
          100% { box-shadow: 0 0 5px rgba(66, 144, 226, 0.5) }
        }
        .glow-effect {
          animation: glow 2s infinite;
        }
        @keyframes float {
          0% {
            transform: translateY(0px);
            opacity: 0;
          }
          50% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(-20px);
            opacity: 0;
          }
        }
        @keyframes pulse {
          0% { opacity: 0.4; }
          50% { opacity: 0.8; }
          100% { opacity: 0.4; }
        }
      `;
      document.head.appendChild(style);
    }

    // Create floating particles
    createParticles();

    // Cleanup function
    return () => {
      document.body.removeChild(scanlines);
      const particles = document.querySelectorAll('.particle');
      particles.forEach(particle => particle.remove());
    };
  }, []);

  // Create particle effects like Solo Leveling magic
  const createParticles = () => {
    const container = document.createElement('div');
    container.className = 'fixed inset-0 pointer-events-none z-0';
    document.body.appendChild(container);

    for (let i = 0; i < 50; i++) {
      createParticle(container);
    }

    function createParticle(parent: HTMLElement) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      
      // Random position
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      
      // Random size
      const size = Math.random() * 3 + 1;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      
      // Random opacity and color
      const opacity = Math.random() * 0.5 + 0.1;
      const hue = Math.random() > 0.7 ? 260 : 220; // Blue or purple
      particle.style.backgroundColor = `hsla(${hue}, 70%, 60%, ${opacity})`;
      
      // Random animation duration and delay
      const duration = Math.random() * 5 + 3;
      const delay = Math.random() * 5;
      particle.style.animation = `float ${duration}s ${delay}s infinite ease-in-out`;
      
      parent.appendChild(particle);
    }
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark', !isDarkMode);
  };

  return (
    <div className="flex min-h-screen relative overflow-hidden">
      {/* Solo Leveling Dungeon Background - Added in CSS */}
      
      {/* Magical Rune Patterns */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 border border-[#4290e2]/10 rounded-full"></div>
        <div className="absolute bottom-1/3 left-1/3 w-96 h-96 border border-[#4290e2]/5 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 border border-[#6a4bc4]/10 rounded-full"></div>
      </div>
      
      {/* Dark Corners */}
      <div className="fixed inset-0 z-0 pointer-events-none" 
           style={{
             background: `
               radial-gradient(circle at top left, transparent 0%, #0d1117 70%),
               radial-gradient(circle at top right, transparent 0%, #0d1117 70%),
               radial-gradient(circle at bottom left, transparent 0%, #0d1117 70%),
               radial-gradient(circle at bottom right, transparent 0%, #0d1117 70%)
             `
           }}>
      </div>

      {/* Theme Toggle Button */}
      <button 
        onClick={toggleDarkMode}
        className="fixed bottom-4 right-4 z-50 p-3 rounded-full 
                bg-[#1c232e] border border-[#4290e2]/30 text-[#4290e2] 
                hover:bg-[#1d3b5f] shadow-lg transition-all duration-300
                glow-effect"
      >
        {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
      </button>

      {/* Sidebar */}
      <Sidebar isDarkMode={isDarkMode} />
      
      {/* Main Content Area */}
      <div className="flex-1 ml-64 flex flex-col bg-[#0d1117]/80 backdrop-blur-sm text-[#e6edf3] border-l border-[#232a36] relative">
        {/* Solo Leveling Style Corner Elements */}
        <div className="absolute top-0 right-0 w-28 h-28 border-t border-r border-[#4290e2]/20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-28 h-28 border-b border-l border-[#4290e2]/20 pointer-events-none"></div>
        
        {/* Animated Rune Corner */}
        <div className="absolute top-0 right-0 w-32 h-32 pointer-events-none opacity-50" 
             style={{
               background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cpath fill='none' stroke='%234290e2' stroke-width='1' d='M90,1 L99,1 L99,10 M1,90 L1,99 L10,99 M50,0 L50,100 M0,50 L100,50'/%3E%3C/svg%3E")`,
               backgroundSize: 'cover',
               animation: 'pulse 4s infinite'
             }}>
        </div>
        
        {/* Header */}
        <Header isDarkMode={isDarkMode} />
        
        {/* Page Content */}
        <main className="p-6 flex-1 min-h-[calc(100vh-64px)] relative z-10">
          {children}
        </main>
        
        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;