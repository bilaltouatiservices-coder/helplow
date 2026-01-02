
import React from 'react';

interface HeaderProps {
  onNavigate: (view: 'home' | 'request' | 'browse' | 'register') => void;
  currentView: string;
  onToggleRole: (role: 'customer' | 'provider') => void;
  role: 'customer' | 'provider';
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, currentView, onToggleRole, role }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onNavigate('home')}
        >
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white text-lg font-black">
            H
          </div>
          <span className="text-xl font-extrabold tracking-tight">Helplow</span>
        </div>

        <nav className="flex items-center gap-3 sm:gap-6">
          <button 
            onClick={() => onNavigate('home')}
            className={`text-sm font-semibold transition ${currentView === 'home' ? 'text-black' : 'text-gray-400 hover:text-black'}`}
          >
            Home
          </button>
          
          <div className="flex bg-gray-100 rounded-full p-1">
            <button
              onClick={() => onToggleRole('customer')}
              className={`px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition ${role === 'customer' ? 'bg-white text-black shadow-sm' : 'text-gray-400'}`}
            >
              Client
            </button>
            <button
              onClick={() => onToggleRole('provider')}
              className={`px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition ${role === 'provider' ? 'bg-white text-black shadow-sm' : 'text-gray-400'}`}
            >
              Pro
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};
