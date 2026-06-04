
import React from 'react';

interface SplashProps {
  onStart: () => void;
}

const Splash: React.FC<SplashProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="text-center bg-white p-10 sm:p-12 rounded-[40px] shadow-2xl border border-white/20 w-full">
        <div className="relative inline-block mb-8">
          <div className="absolute inset-0 bg-orange-100 rounded-full animate-ping opacity-30"></div>
          <div className="relative w-28 h-28 bg-white rounded-full shadow-2xl flex items-center justify-center overflow-hidden border-4 border-white">
            <img 
              src="https://rabbitmarketinghouse.in/webinar/assets/ChatGPT%20Image%20Jan%205,%202026,%2004_32_42%20PM.png" 
              alt="Bunny's Review Logo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <h1 className="text-4xl font-black text-[#2B4353] mb-4 flex flex-col items-center justify-center uppercase tracking-tighter leading-[0.9]">
          <span>Bunny's Review</span>
          <span className="text-orange-500 mt-2">Generator</span>
        </h1>
        <p className="text-[#2B4353]/60 mb-10 text-lg font-medium max-w-sm mx-auto leading-relaxed">
          Transform your customer feedback into premium, high-converting social proof cards.
        </p>

        <button
          onClick={onStart}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-black py-5 px-12 rounded-[24px] transition-all shadow-[0_10px_30px_rgba(249,115,22,0.3)] hover:shadow-[0_15px_40px_rgba(249,115,22,0.4)] active:scale-95 text-xl uppercase tracking-widest border-b-4 border-orange-700 active:border-b-0"
        >
          Get Started
        </button>

        <div className="mt-10 flex flex-wrap justify-center gap-6 text-[#2B4353]/40">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></span>
              PRO TEMPLATES
          </div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.5)]"></span>
              1-CLICK SAVE
          </div>
        </div>
      </div>
      <div className="mt-6 text-white/40 text-xs font-bold uppercase tracking-widest">
        Developed by Rabbit Marketing House
      </div>
    </div>
  );
};

export default Splash;
