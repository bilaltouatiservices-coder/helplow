
import React, { useState, useEffect } from 'react';
import { ServiceCategory, ServiceRequest } from '../types';

interface BrowseServicesProps {
  onBack: () => void;
}

export const BrowseServices: React.FC<BrowseServicesProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<ServiceCategory | 'All'>('All');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [requests, setRequests] = useState<ServiceRequest[]>([]);

  useEffect(() => {
    const mock = [
      { id: '1', category: ServiceCategory.DELIVERY, description: 'Pickup large package from Harbor Station', suggestedPrice: 18, location: 'Downtown', lat: 40.7128, lng: -74.0060, status: 'pending', createdAt: Date.now() },
      { id: '2', category: ServiceCategory.CLEANING, description: 'Deep house cleaning - 3BR', suggestedPrice: 85, location: 'Queens', lat: 40.7282, lng: -73.7949, status: 'pending', createdAt: Date.now() - 100000 },
      { id: '3', category: ServiceCategory.PET_CARE, description: 'Overnight cat sitting (2 cats)', suggestedPrice: 40, location: 'Brooklyn', lat: 40.6782, lng: -73.9442, status: 'pending', createdAt: Date.now() - 300000 },
      { id: '4', category: ServiceCategory.ELDERLY_ASSISTANCE, description: 'Help walking to the park and pharmacy', suggestedPrice: 22, location: 'Manhattan', lat: 40.7831, lng: -73.9712, status: 'pending', createdAt: Date.now() - 500000 },
      { id: '5', category: ServiceCategory.REPAIRS, description: 'Fix a leaky kitchen faucet', suggestedPrice: 35, location: 'Bronx', lat: 40.8448, lng: -73.8648, status: 'pending', createdAt: Date.now() - 1000000 },
    ] as ServiceRequest[];
    setRequests(mock);
  }, []);

  const filtered = activeTab === 'All' ? requests : requests.filter(r => r.category === activeTab);

  const MapPlaceholder = () => (
    <div className="w-full h-[60vh] bg-gray-50 rounded-[40px] border border-gray-100 map-grid relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <p className="text-gray-300 font-bold uppercase tracking-[0.2em] text-sm">Map View Prototype</p>
      </div>
      {filtered.map(req => (
        <div 
          key={req.id} 
          className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition-transform"
          style={{ 
            top: `${30 + (Math.random() * 40)}%`, 
            left: `${30 + (Math.random() * 40)}%` 
          }}
        >
          <div className="bg-black text-white px-3 py-2 rounded-full font-bold text-xs shadow-xl flex items-center gap-2">
            <i className="fa-solid fa-location-dot text-indigo-400"></i>
            ${req.suggestedPrice}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto pb-10">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition">
            <i className="fa-solid fa-chevron-left"></i>
          </button>
          <h2 className="text-3xl font-black">Browse</h2>
        </div>
        <div className="bg-gray-100 rounded-full p-1 flex">
          <button 
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-full px-4 text-xs font-bold uppercase tracking-wider transition ${viewMode === 'list' ? 'bg-white shadow-sm' : 'text-gray-400'}`}
          >
            <i className="fa-solid fa-list-ul mr-2"></i> List
          </button>
          <button 
            onClick={() => setViewMode('map')}
            className={`p-2 rounded-full px-4 text-xs font-bold uppercase tracking-wider transition ${viewMode === 'map' ? 'bg-white shadow-sm' : 'text-gray-400'}`}
          >
            <i className="fa-solid fa-map-marked-alt mr-2"></i> Map
          </button>
        </div>
      </div>

      <div className="flex overflow-x-auto pb-4 gap-2 no-scrollbar mb-6">
        <button 
          onClick={() => setActiveTab('All')}
          className={`px-5 py-2.5 rounded-full whitespace-nowrap text-sm font-bold transition ${activeTab === 'All' ? 'bg-black text-white' : 'bg-gray-100 text-gray-400 hover:text-black hover:bg-gray-200'}`}
        >
          All Requests
        </button>
        {Object.values(ServiceCategory).map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-5 py-2.5 rounded-full whitespace-nowrap text-sm font-bold transition ${activeTab === cat ? 'bg-black text-white' : 'bg-gray-100 text-gray-400 hover:text-black hover:bg-gray-200'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {viewMode === 'list' ? (
        <div className="space-y-4">
          {filtered.length > 0 ? filtered.map((req) => (
            <div key={req.id} className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl transition-all group cursor-pointer active:scale-[0.99]">
              <div className="flex justify-between items-start mb-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500">
                    {req.category}
                  </span>
                  <p className="text-xl font-extrabold text-black leading-tight">{req.description}</p>
                </div>
                <div className="bg-gray-50 px-4 py-2 rounded-2xl text-center">
                  <span className="text-2xl font-black text-black">${req.suggestedPrice}</span>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">OFFER</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-50">
                <div className="flex items-center gap-4 text-xs font-medium text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <i className="fa-solid fa-location-dot"></i>
                    <span>{req.location}</span>
                  </div>
                  <span>•</span>
                  <span>Just now</span>
                </div>
                <button className="bg-black text-white px-8 py-3 rounded-full font-bold text-sm transition-transform group-hover:scale-105">
                  Make an Offer
                </button>
              </div>
            </div>
          )) : (
            <div className="text-center py-20 bg-gray-50 rounded-[40px] border border-dashed border-gray-200">
              <i className="fa-solid fa-face-meh text-4xl text-gray-200 mb-4"></i>
              <p className="text-gray-400 font-bold">Nothing found here yet.</p>
            </div>
          )}
        </div>
      ) : (
        <MapPlaceholder />
      )}
    </div>
  );
};
