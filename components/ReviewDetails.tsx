
import React, { useEffect, useRef } from 'react';
import { Star } from 'lucide-react';
import { ReviewData, SourcePlatform } from '../types';
import { PLATFORM_CONFIG } from '../constants';

interface ReviewDetailsProps {
  data: ReviewData;
  onUpdate: (data: Partial<ReviewData>) => void;
  onNext: () => void;
}

const ReviewDetails: React.FC<ReviewDetailsProps> = ({ data, onUpdate, onNext }) => {
  const canProceed = data.reviewText.trim().length > 5 && data.reviewerName.trim().length > 0;
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const MAX_CHARS = 100;

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [data.reviewText]);

  return (
    <div className="flex flex-col items-center w-full max-h-[95vh]">
      {/* 1. Header with Logo (Loader Removed) */}
      <div className="flex flex-col items-center mb-6">
        <h2 className="text-xl font-bold text-white mb-4 tracking-wide">Finalizing Details...</h2>
        
        {data.logoUrl && (
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center border border-white/20 p-2">
            <img 
              src={data.logoUrl} 
              alt="Brand Logo" 
              className="w-full h-full object-contain" 
            />
          </div>
        )}
      </div>

      {/* 2. Form Card */}
      <div className="bg-[#F1F5F9] w-full p-5 sm:p-6 rounded-[32px] shadow-2xl border border-white/10 overflow-y-auto custom-scrollbar">
        <h3 className="text-[#2B4353] font-black text-lg mb-4 tracking-tight uppercase text-center">
          CREATE YOUR CARD
        </h3>

        <div className="space-y-4">
          {/* Client Name Input */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-[#2B4353]/50 uppercase tracking-widest px-1">Reviewer Name</label>
            <input 
              type="text"
              value={data.reviewerName}
              onChange={(e) => onUpdate({ reviewerName: e.target.value })}
              placeholder="Enter Reviewer's Name"
              className="w-full px-5 py-3 rounded-xl bg-white border-2 border-gray-200 text-[#2B4353] focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all placeholder:text-gray-300 font-medium text-sm shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)]"
            />
          </div>

          {/* Review Text Area */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-end px-1">
              <label className="text-[10px] font-black text-[#2B4353]/50 uppercase tracking-widest">Review Content</label>
              <span className={`text-[9px] font-bold ${data.reviewText.length >= MAX_CHARS ? 'text-red-500' : 'text-[#2B4353]/40'}`}>
                {data.reviewText.length}/{MAX_CHARS}
              </span>
            </div>
            <textarea 
              ref={textareaRef}
              value={data.reviewText}
              onChange={(e) => onUpdate({ reviewText: e.target.value.slice(0, MAX_CHARS) })}
              placeholder="Paste or type customer review here"
              className="w-full px-5 py-4 rounded-2xl bg-white border-2 border-orange-500/80 text-[#2B4353] focus:ring-4 focus:ring-orange-500/20 outline-none transition-all placeholder:text-gray-300 font-medium text-sm min-h-[60px] resize-none overflow-hidden shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)]"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            />
          </div>

          {/* Star Rating Section */}
          <div className="flex items-center justify-between px-2 pt-2">
            <span className="text-xs font-black text-[#2B4353]/50 uppercase tracking-[0.2em]">RATING</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => onUpdate({ rating: star })}
                  className="transition-transform hover:scale-110 active:scale-95"
                >
                  <Star 
                    className={`w-7 h-7 ${star <= data.rating ? 'text-orange-500 fill-orange-500 drop-shadow-[0_2px_4px_rgba(249,115,22,0.3)]' : 'text-gray-300'}`} 
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Source Platforms Selection */}
          <div className="pt-2">
            <label className="text-[10px] font-black text-[#2B4353]/50 uppercase tracking-widest px-1 block mb-2 text-center">Review Service</label>
            <div className="flex flex-wrap gap-2 justify-center">
              {(Object.values(SourcePlatform)).map((platform) => {
                const config = PLATFORM_CONFIG[platform];
                const isSelected = data.platform === platform;
                return (
                  <button
                    key={platform}
                    onClick={() => onUpdate({ platform })}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all border-2 font-bold text-xs
                      ${isSelected 
                        ? 'border-orange-500 bg-white text-orange-600 shadow-[0_4px_12px_rgba(249,115,22,0.15)] scale-105' 
                        : 'border-gray-200 bg-white text-gray-400 hover:border-gray-300 shadow-sm'}`}
                  >
                    {config.logoUrl && <img src={config.logoUrl} className="w-4 h-4 object-contain" alt={platform} />}
                    {platform}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Button */}
          <button
            disabled={!canProceed}
            onClick={onNext}
            className={`w-full mt-4 py-4 rounded-2xl font-black text-white uppercase tracking-wider transition-all shadow-xl
              ${canProceed 
                ? 'bg-orange-500 hover:bg-orange-600 active:scale-95 shadow-[0_8px_16_rgba(249,115,22,0.3)] border-b-4 border-orange-700 active:border-b-0' 
                : 'bg-gray-300 cursor-not-allowed shadow-none border-b-4 border-gray-400'}`}
          >
            GENERATE PREVIEW
          </button>
        </div>
      </div>
      <div className="mt-6 text-white/40 text-xs font-bold uppercase tracking-widest">
        Developed by Rabbit Marketing House
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          display: none;
        }
        textarea::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default ReviewDetails;
