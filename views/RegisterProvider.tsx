
import React, { useState } from 'react';
import { ServiceCategory } from '../types';

interface RegisterProviderProps {
  onBack: () => void;
}

export const RegisterProvider: React.FC<RegisterProviderProps> = ({ onBack }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto text-center animate-fade-in py-10">
        <div className="w-24 h-24 bg-green-50 text-green-500 rounded-[32px] flex items-center justify-center text-4xl mx-auto mb-8">
          <i className="fa-solid fa-check"></i>
        </div>
        <h2 className="text-3xl font-black mb-3">Profile Pending</h2>
        <p className="text-gray-500 mb-10 font-medium">Your application is being verified by our safety team. We'll send a notification once you're live on Helplow.</p>
        <button 
          onClick={onBack}
          className="bg-black text-white px-12 py-4 rounded-full font-black hover:scale-105 active:scale-95 transition-all"
        >
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto pb-10">
      <div className="flex items-center gap-4 mb-10">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition">
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        <h2 className="text-3xl font-black">Join as a Pro</h2>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 rounded-[48px] border border-gray-100 shadow-2xl space-y-8">
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Full Name</label>
            <input required type="text" className="w-full p-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-black outline-none transition-all font-semibold" placeholder="e.g. Alex Johnson" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Email</label>
              <input required type="email" className="w-full p-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-black outline-none transition-all font-semibold" placeholder="alex@email.com" />
            </div>
            <div>
              <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Primary Category</label>
              <select className="w-full p-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-black outline-none transition-all font-bold">
                {Object.values(ServiceCategory).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Bio & Experience</label>
            <textarea className="w-full p-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-black outline-none transition-all h-28 font-medium" placeholder="Describe your skills..."></textarea>
          </div>
          <div className="p-6 bg-[#F5F5F7] rounded-[32px]">
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Identity Verification</h4>
            <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 p-8 rounded-[24px] text-center cursor-pointer hover:border-black transition-colors bg-white/50 group">
              <i className="fa-solid fa-camera block mb-3 text-2xl text-gray-300 group-hover:text-black transition-colors"></i>
              <p className="text-sm font-bold text-gray-400 group-hover:text-black">Upload Photo ID</p>
              <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-tighter">Passport or Driver's License</p>
            </div>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-black text-white py-5 rounded-full font-black text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-xl"
        >
          Create Profile
        </button>
      </form>
    </div>
  );
};
