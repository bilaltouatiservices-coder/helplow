
import React from 'react';
import { ServiceCategory } from '../types';

interface HomeProps {
  onNavigate: (view: 'home' | 'request' | 'browse' | 'register') => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const categories = [
    { icon: 'fa-truck', title: 'Delivery', color: 'text-blue-500' },
    { icon: 'fa-paw', title: 'Pet Care', color: 'text-orange-500' },
    { icon: 'fa-heart', title: 'Elderly Help', color: 'text-red-500' },
    { icon: 'fa-broom', title: 'Cleaning', color: 'text-green-500' },
    { icon: 'fa-graduation-cap', title: 'Tutoring', color: 'text-purple-500' },
    { icon: 'fa-hammer', title: 'Repairs', color: 'text-gray-600' },
    { icon: 'fa-couch', title: 'Moving', color: 'text-amber-700' },
    { icon: 'fa-ellipsis', title: 'Other', color: 'text-gray-400' },
  ];

  return (
    <div className="animate-fade-in pb-10">
      <div className="mb-12">
        <h1 className="text-5xl md:text-7xl font-black text-black leading-tight tracking-tighter mb-4">
          Fair prices.<br/><span className="text-gray-400">Trusted help.</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-xl font-medium">
          Fast, simple, and trusted daily services. Set your own price and negotiate directly.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-16">
        <button 
          onClick={() => onNavigate('request')}
          className="flex-1 bg-black text-white p-6 rounded-3xl shadow-2xl transition-transform active:scale-[0.98] flex flex-col justify-between h-48 group"
        >
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-2xl group-hover:rotate-12 transition-transform">
            <i className="fa-solid fa-bolt-lightning"></i>
          </div>
          <div className="text-left">
            <h3 className="text-2xl font-extrabold">Request a Service</h3>
            <p className="text-white/60 font-medium">Get offers in minutes</p>
          </div>
        </button>

        <button 
          onClick={() => onNavigate('browse')}
          className="flex-1 bg-[#F5F5F7] text-black p-6 rounded-3xl transition-transform active:scale-[0.98] flex flex-col justify-between h-48 group border border-gray-200"
        >
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm group-hover:-rotate-12 transition-transform">
            <i className="fa-solid fa-magnifying-glass"></i>
          </div>
          <div className="text-left">
            <h3 className="text-2xl font-extrabold text-gray-900">Offer a Service</h3>
            <p className="text-gray-500 font-medium">Earn money on your terms</p>
          </div>
        </button>
      </div>

      <div>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-extrabold">Popular categories</h2>
          <button className="text-sm font-bold text-gray-400 hover:text-black transition">See all</button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <div 
              key={i} 
              className="bg-white border border-gray-100 p-5 rounded-3xl hover:border-black transition-colors cursor-pointer group"
              onClick={() => onNavigate('request')}
            >
              <div className={`${cat.color} text-2xl mb-4 group-hover:scale-110 transition-transform inline-block`}>
                <i className={`fa-solid ${cat.icon}`}></i>
              </div>
              <h4 className="font-bold text-sm tracking-tight">{cat.title}</h4>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 bg-[#0F0F0F] rounded-[40px] p-8 md:p-12 text-white overflow-hidden relative">
        <div className="relative z-10">
          <h2 className="text-3xl font-black mb-4">Want to become a pro?</h2>
          <p className="text-white/60 mb-8 max-w-sm font-medium">Join 10,000+ experts earning daily through Helplow. Verified profiles only.</p>
          <button 
            onClick={() => onNavigate('register')}
            className="bg-white text-black px-10 py-4 rounded-full font-bold hover:scale-105 transition active:scale-95"
          >
            Join as Provider
          </button>
        </div>
        <div className="absolute top-1/2 -right-10 -translate-y-1/2 opacity-20 pointer-events-none hidden md:block">
          <i className="fa-solid fa-id-card text-[200px]"></i>
        </div>
      </div>
    </div>
  );
};
