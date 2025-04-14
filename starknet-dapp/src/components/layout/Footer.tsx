import React from 'react';
import { 
  Twitter, 
  Github, 

  Send,
  ArrowUpRight
} from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A1A1C] border-t border-[#102428] p-6 mt-8">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        {/* Logo and Description */}
        <div className="mb-6 md:mb-0">
          <h2 className="text-xl font-bold text-cyan-400 tracking-wider">STARK FITNESS</h2>
          <p className="text-[#7DAEA3] mt-2 text-sm">
            Web3 fitness tracking and rewards platform
          </p>
          <div className="mt-4 flex space-x-2">
            <a href="#" className="text-xs text-[#7DAEA3] hover:text-cyan-400 transition underline flex items-center">
              <span>Documentation</span> 
              <ArrowUpRight size={12} className="ml-1" />
            </a>
            <span className="text-[#7DAEA3]">|</span>
            <a href="#" className="text-xs text-[#7DAEA3] hover:text-cyan-400 transition underline flex items-center">
              <span>Terms of Service</span>
              <ArrowUpRight size={12} className="ml-1" />
            </a>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex space-x-6 mb-6 md:mb-0">
          <a 
            href="#" 
            className="text-[#7DAEA3] hover:text-cyan-400 transition"
          >
            <Twitter size={20} />
          </a>
          <a 
            href="#" 
            className="text-[#7DAEA3] hover:text-cyan-400 transition"
          >
            <Github size={20} />
          </a>
          <a 
            href="#" 
            className="text-[#7DAEA3] hover:text-cyan-400 transition"
          >
            {/* <Discord size={20} /> */}
          </a>
        </div>

        {/* Newsletter Signup */}
        <div className="flex items-center bg-[#132428] border border-[#102428] rounded-lg p-2 w-full md:w-auto">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="bg-transparent px-3 focus:outline-none w-full text-[#7DAEA3] placeholder-[#7DAEA3]/50"
          />
          <button className="bg-cyan-800/50 text-cyan-400 rounded-lg p-2 hover:bg-cyan-800 transition border border-cyan-500/30">
            <Send size={16} />
          </button>
        </div>
      </div>

      {/* Copyright and Links */}
      <div className="mt-8 border-t border-[#102428] pt-4 text-center">
        <p className="text-[#7DAEA3]/50 text-xs">
          © {new Date().getFullYear()} Stark Fitness. All rights reserved.
        </p>
        <div className="mt-4 flex justify-center">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-[#7DAEA3]/20"></div>
            <div className="w-2 h-2 bg-[#7DAEA3]/20"></div>
            <div className="w-2 h-2 bg-[#7DAEA3]/20"></div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;