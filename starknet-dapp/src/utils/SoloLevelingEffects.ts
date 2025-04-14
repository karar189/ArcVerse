//@ts-nocheck
//@ts-ignore
// SoloLevelingEffects.js - Add to your project
// This script adds dynamic Solo Leveling effects to your application

// Create scanline effect
function createScanlines() {
    const scanlines = document.createElement('div');
    scanlines.className = 'scanlines';
    document.body.appendChild(scanlines);
    return scanlines;
  }
  
  // Create particles container
  function createParticlesContainer() {
    const container = document.createElement('div');
    container.className = 'particles-container';
    document.body.appendChild(container);
    return container;
  }
  
  // Create magical particles
  function createParticles(container, count = 50) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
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
        const isBlue = Math.random() > 0.3;
        const hue = isBlue ? 220 : 260; // Blue or purple
        particle.style.backgroundColor = `hsla(${hue}, 70%, 60%, ${opacity})`;
        
        // Random animation duration and delay
        const duration = Math.random() * 5 + 3;
        const delay = Math.random() * 5;
        particle.style.animation = `float ${duration}s ${delay}s infinite ease-in-out`;
        
        container.appendChild(particle);
        
        // Remove and recreate after animation completes
        setTimeout(() => {
          particle.remove();
          createParticle(container);
        }, (duration + delay) * 1000);
      }, Math.random() * 2000); // Stagger particle creation
    }
  }
  
  // Create a single particle
  function createParticle(container) {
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
    const isBlue = Math.random() > 0.3;
    const hue = isBlue ? 220 : 260; // Blue or purple
    particle.style.backgroundColor = `hsla(${hue}, 70%, 60%, ${opacity})`;
    
    // Random animation duration and delay
    const duration = Math.random() * 5 + 3;
    particle.style.animation = `float ${duration}s 0s infinite ease-in-out`;
    
    container.appendChild(particle);
    
    // Remove and recreate after animation completes
    setTimeout(() => {
      particle.remove();
      createParticle(container);
    }, duration * 1000);
  }
  
  // Set background image
  function setBackgroundImage() {
    document.documentElement.style.backgroundImage = "url('https://images.unsplash.com/photo-1563342295-1981d04731fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')";
    document.documentElement.style.backgroundSize = "cover";
    document.documentElement.style.backgroundPosition = "center";
    document.documentElement.style.backgroundAttachment = "fixed";
  }
  
  // Initialize all effects
  function initSoloLevelingEffects() {
    setBackgroundImage();
    const scanlines = createScanlines();
    const particlesContainer = createParticlesContainer();
    createParticles(particlesContainer);
    
    // Add keyframes for animations if not already added
    if (!document.querySelector('#solo-leveling-keyframes')) {
      const style = document.createElement('style');
      style.id = 'solo-leveling-keyframes';
      style.innerHTML = `
        @keyframes scanlines {
          0% { transform: translateY(0) }
          100% { transform: translateY(4px) }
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
        @keyframes shimmer {
          from { transform: translateX(-100%); }
          to { transform: translateX(100%); }
        }
      `;
      document.head.appendChild(style);
    }
    
    // Return cleanup function
    return () => {
      if (scanlines) document.body.removeChild(scanlines);
      if (particlesContainer) document.body.removeChild(particlesContainer);
    };
  }
  
  // Export function to initialize effects
  export default initSoloLevelingEffects;