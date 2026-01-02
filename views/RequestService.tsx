
import React, { useState } from 'react';
import { ServiceCategory, Provider, Offer } from '../types';
import { getPriceSuggestion, generateMockProviders } from '../services/geminiService';

interface RequestServiceProps {
  onBack: () => void;
}

export const RequestService: React.FC<RequestServiceProps> = ({ onBack }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [category, setCategory] = useState<ServiceCategory>(ServiceCategory.DELIVERY);
  const [description, setDescription] = useState('');
  const [suggestedPrice, setSuggestedPrice] = useState<number | null>(null);
  const [offerPrice, setOfferPrice] = useState('');
  const [loading, setLoading] = useState(false);
  const [offers, setOffers] = useState<Offer[]>([]);

  const handleNext = async () => {
    if (step === 1) {
      setLoading(true);
      const suggestion = await getPriceSuggestion(category, description);
      setSuggestedPrice(suggestion.fairPrice);
      setOfferPrice(suggestion.fairPrice.toString());
      setLoading(false);
      setStep(2);
    } else if (step === 2) {
      setLoading(true);
      const mockProviders = await generateMockProviders(category);
      const newOffers: Offer[] = mockProviders.map((p, i) => ({
        id: `offer-${i}-${Date.now()}`,
        requestId: 'req-123',
        provider: p,
        price: parseFloat(offerPrice) + (Math.random() * 8 - 4),
        message: `I can help you with this right now. I'm near your location.`
      }));
      setOffers(newOffers);
      setLoading(false);
      setStep(3);
    }
  };

  const renderStep1 = () => (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-2 gap-3">
        {Object.values(ServiceCategory).map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`flex items-center gap-3 p-4 rounded-3xl border-2 transition-all ${category === cat ? 'border-black bg-black text-white' : 'border-gray-100 hover:border-gray-200 text-gray-500 font-medium'}`}
          >
             <span className="text-lg">
                <i className={`fa-solid ${getCategoryIcon(cat)}`}></i>
             </span>
             <span className="text-sm font-bold tracking-tight">{cat}</span>
          </button>
        ))}
      </div>
      <div>
        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Service Details</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="E.g. Deliver 5 documents from the library to the Law office. Needs to be careful with handling."
          className="w-full p-6 rounded-[32px] bg-gray-50 border-2 border-transparent focus:bg-white focus:border-black outline-none transition-all h-40 font-medium text-lg placeholder:text-gray-300"
        />
      </div>
      <button
        disabled={!description || loading}
        onClick={handleNext}
        className="w-full bg-black text-white py-5 rounded-full font-black text-lg hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-30 disabled:hover:scale-100"
      >
        {loading ? <i className="fa-solid fa-spinner animate-spin"></i> : 'Continue'}
      </button>
    </div>
  );

  const getCategoryIcon = (cat: ServiceCategory) => {
    switch(cat) {
        case ServiceCategory.DELIVERY: return 'fa-truck';
        case ServiceCategory.PET_CARE: return 'fa-paw';
        case ServiceCategory.ELDERLY_ASSISTANCE: return 'fa-heart';
        case ServiceCategory.CLEANING: return 'fa-broom';
        case ServiceCategory.TUTORING: return 'fa-graduation-cap';
        case ServiceCategory.REPAIRS: return 'fa-hammer';
        case ServiceCategory.FURNITURE: return 'fa-couch';
        default: return 'fa-ellipsis';
    }
  };

  const renderStep2 = () => (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-[#F5F5F7] p-8 rounded-[40px] text-center">
        <p className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-3">AI Price Suggestion</p>
        <div className="flex items-center justify-center gap-1 mb-2">
            <span className="text-5xl font-black text-black">${suggestedPrice}</span>
        </div>
        <p className="text-gray-500 font-medium text-sm px-4">Based on local market data for {category.toLowerCase()} services.</p>
      </div>
      
      <div className="relative">
        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Your Offer Price ($)</label>
        <div className="flex items-center">
            <input
            type="number"
            value={offerPrice}
            onChange={(e) => setOfferPrice(e.target.value)}
            className="w-full p-6 text-4xl font-black rounded-[32px] bg-gray-50 border-2 border-transparent focus:bg-white focus:border-black outline-none transition-all text-center"
            />
        </div>
        <p className="text-center text-gray-400 text-xs mt-4 font-medium">Providers will see this price and can counter-offer.</p>
      </div>

      <button
        disabled={loading}
        onClick={handleNext}
        className="w-full bg-black text-white py-5 rounded-full font-black text-lg hover:scale-[1.02] active:scale-95 transition-all"
      >
        {loading ? <i className="fa-solid fa-spinner animate-spin"></i> : 'Post Request'}
      </button>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-black">Live Offers</h3>
        <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Searching Pros...</span>
        </div>
      </div>
      {offers.map((offer) => (
        <div key={offer.id} className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl transition-all">
          <div className="flex gap-5">
            <div className="relative">
                <img src={offer.provider.avatar} className="w-14 h-14 rounded-2xl object-cover shadow-sm" alt="" />
                <div className="absolute -bottom-1 -right-1 bg-white p-0.5 rounded-full">
                    <div className="bg-green-500 w-3 h-3 rounded-full border-2 border-white"></div>
                </div>
            </div>
            <div className="flex-grow">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-extrabold text-lg text-black">{offer.provider.name}</h4>
                  <div className="flex items-center gap-3 text-[11px] font-bold text-gray-400 mt-1 uppercase tracking-wider">
                    <span className="flex items-center gap-1 text-black bg-yellow-400 px-1.5 py-0.5 rounded">
                      <i className="fa-solid fa-star text-[8px]"></i> {offer.provider.rating}
                    </span>
                    <span>•</span>
                    <span>{offer.provider.completedJobs} JOBS</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-black">${offer.price.toFixed(0)}</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-4 leading-relaxed font-medium italic opacity-70">"Available immediately. I have a vehicle and can be there in 15 mins."</p>
              <div className="flex gap-2 mt-6">
                <button className="flex-1 bg-black text-white py-3 rounded-2xl text-sm font-bold hover:scale-[1.02] active:scale-95 transition-all">Accept</button>
                <button className="px-5 py-3 bg-gray-100 rounded-2xl text-sm font-bold hover:bg-gray-200 transition-all">Chat</button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="max-w-xl mx-auto pb-10">
      <div className="flex items-center gap-4 mb-10">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition">
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        <h2 className="text-3xl font-black">Request Help</h2>
      </div>

      <div className="mb-12">
        <div className="flex justify-between items-center px-4">
          {[1, 2, 3].map((s) => (
            <div 
              key={s} 
              className={`h-1.5 flex-1 rounded-full mx-1 transition-all ${step >= s ? 'bg-black' : 'bg-gray-100'}`} 
            />
          ))}
        </div>
      </div>

      {step === 1 && renderStep1()}
      {step === 2 && renderStep2()}
      {step === 3 && renderStep3()}
    </div>
  );
};
