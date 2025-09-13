
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="px-4 md:px-8 py-4 bg-black bg-opacity-30 border-b border-cyan-500/30 shadow-lg backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
          <h1 className="text-xl md:text-3xl font-bold text-gray-100 font-orbitron tracking-wider">
            AETHERIUM GUARD
          </h1>
        </div>
        <div className="text-sm text-cyan-400 hidden md:block">
          AI-Powered Debris Removal Initiative
        </div>
      </div>
    </header>
  );
};

export default Header;
