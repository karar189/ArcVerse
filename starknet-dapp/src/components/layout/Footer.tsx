import React from 'react';
import { 
  Twitter, 
  Github, 
  Linkedin, 
  Send 
} from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white shadow-md p-6 mt-8">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        {/* Logo and Description */}
        <div className="mb-4 md:mb-0">
          <h2 className="text-2xl font-bold text-blue-600">Stark Fitness</h2>
          <p className="text-gray-600 mt-2">
            Blockchain-powered fitness tracking and rewards platform
          </p>
        </div>

        {/* Social Links */}
        <div className="flex space-x-4 mb-4 md:mb-0">
          <a 
            href="#" 
            className="text-gray-600 hover:text-blue-600 transition"
          >
            <Twitter />
          </a>
          <a 
            href="#" 
            className="text-gray-600 hover:text-blue-600 transition"
          >
            <Github />
          </a>
          <a 
            href="#" 
            className="text-gray-600 hover:text-blue-600 transition"
          >
            <Linkedin />
          </a>
        </div>

        {/* Newsletter Signup */}
        <div className="flex items-center bg-gray-100 rounded-full p-2">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="bg-transparent px-3 focus:outline-none w-full"
          />
          <button className="bg-blue-500 text-white rounded-full p-2 hover:bg-blue-600 transition">
            <Send size={20} />
          </button>
        </div>
      </div>

      {/* Copyright and Links */}
      <div className="mt-6 border-t pt-4 text-center">
        <p className="text-gray-600">
          © {new Date().getFullYear()} Stark Fitness. All rights reserved.
        </p>
        <div className="mt-2 space-x-4">
          <a href="#" className="text-sm text-gray-600 hover:text-blue-600">Privacy Policy</a>
          <a href="#" className="text-sm text-gray-600 hover:text-blue-600">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;