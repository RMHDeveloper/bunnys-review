
import React, { forwardRef } from 'react';
import { Star, CheckCircle2 } from 'lucide-react';
import { ReviewData, SourcePlatform } from '../types';
import { PLATFORM_CONFIG } from '../constants';

interface SocialProofCardProps {
  data: ReviewData;
}

const SocialProofCard = forwardRef<HTMLDivElement, SocialProofCardProps>(({ data }, ref) => {
  const themeColor = data.envelopeColor || '#FF8A3D';
  const platformInfo = PLATFORM_CONFIG[data.platform];
  const displayReview = data.reviewText.slice(0, 100);

  return (
    <div 
      ref={ref}
      id="capture-card"
      className="w-[800px] h-[800px] flex flex-col items-center justify-center relative overflow-hidden select-none bg-white"
      style={{ minWidth: '800px', minHeight: '800px' }}
    >
      {/* 1. Top Left Branding */}
      <div className="absolute top-12 left-12 z-50 flex items-center gap-3">
        {data.logoUrl ? (
          <img src={data.logoUrl} alt="Company Logo" className="h-12 w-auto object-contain drop-shadow-sm" />
        ) : (
          <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center border border-gray-200">
            <div className="w-5 h-5 bg-gray-300 rounded-sm"></div>
          </div>
        )}
        <span className="text-xl font-black text-[#425563] tracking-tight uppercase">
          {data.companyName || "Your Brand"}
        </span>
      </div>

      {/* 2. The Organic Orange Blob Background */}
      <div 
        className="absolute w-[650px] h-[550px] opacity-90 transition-all duration-700"
        style={{
          backgroundColor: themeColor,
          borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%',
          transform: 'rotate(-10deg)',
          filter: 'blur(2px)',
          boxShadow: `inset -20px -20px 60px rgba(0,0,0,0.1), inset 20px 20px 60px rgba(255,255,255,0.2)`
        }}
      ></div>

      {/* 3. The Main Testimonial Card (Claymorphism Style) */}
      <div 
        className="relative w-[500px] h-[500px] bg-[#FEFEF2] rounded-[80px] z-10 p-12 flex flex-col justify-center shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border border-white/50"
        style={{
          boxShadow: `
            0 40px 80px -20px rgba(0,0,0,0.1),
            inset 0 4px 8px rgba(255,255,255,1),
            inset 0 -10px 20px rgba(0,0,0,0.02)
          `
        }}
      >
        {/* Card Content */}
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="mb-6">
             <div className="flex gap-1 mb-2">
               {[1, 2, 3, 4, 5].map((s) => (
                 <Star 
                   key={s} 
                   className={`w-6 h-6 ${s <= data.rating ? 'text-[#FFD700] fill-[#FFD700]' : 'text-gray-200'}`} 
                 />
               ))}
             </div>
             <h4 className="text-[32px] font-black text-[#425563] tracking-tighter uppercase leading-tight">
               CLIENT REVIEW
             </h4>
          </div>

          {/* Review Text */}
          <div className="flex-1 flex items-center">
            <p className="text-[22px] text-[#425563]/90 font-medium leading-[1.6] italic">
              "{displayReview || "Your review content goes here..."}"
            </p>
          </div>

          {/* Footer / Client Info & Source Logo */}
          <div className="mt-8 pt-6 border-t border-black/5 flex justify-between items-end">
            <div>
              <p className="font-black text-[24px] tracking-tight uppercase" style={{ color: themeColor }}>
                {data.reviewerName || "NAME"}
              </p>
              <div className="flex items-center gap-1.5 mt-1">
                <p className="text-xs font-bold text-[#425563]/40 uppercase tracking-widest">
                  Verified Feedback
                </p>
                <CheckCircle2 className="w-4 h-4 text-green-500 fill-green-500" />
              </div>
            </div>
            
            {/* Review Source Logo */}
            {data.platform !== SourcePlatform.NONE && (
              <div className="flex flex-col items-center gap-1">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center justify-center p-2.5">
                  <img src={platformInfo.logoUrl} alt={data.platform} className="w-full h-full object-contain" />
                </div>
                <span className="text-[10px] font-bold text-[#425563]/30 uppercase tracking-tighter">
                  via {data.platform}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* 4. The 3D Bell Icon */}
        <div className="absolute -top-12 -right-12 w-44 h-44 z-20 pointer-events-none">
          <div className="absolute top-4 left-6 flex gap-2 rotate-[-45deg]">
             <div className="w-2 h-8 bg-[#FFB37C] rounded-full"></div>
             <div className="w-2 h-5 bg-[#FFB37C] rounded-full mt-3"></div>
          </div>

          <div className="relative w-full h-full flex flex-col items-center justify-center">
            <div className="w-7 h-7 rounded-full border-[6px] border-[#D65D00] -mb-2 z-0"></div>
            
            <div 
              className="w-28 h-28 rounded-t-full relative z-10"
              style={{
                backgroundColor: themeColor,
                backgroundImage: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4), transparent)',
                boxShadow: 'inset 0 -10px 20px rgba(0,0,0,0.2), 0 15px 30px rgba(0,0,0,0.2)'
              }}
            >
              <div 
                className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-[112%] h-7 rounded-full"
                style={{
                  backgroundColor: '#D65D00',
                  boxShadow: '0 5px 10px rgba(0,0,0,0.1)'
                }}
              ></div>
              
              <div 
                className="absolute bottom-[-22px] left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#FFE2CC] z-0"
                style={{ boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}
              ></div>

              <div 
                className="absolute -top-2 -right-4 w-11 h-11 rounded-full bg-[#FFE2CC] border-4 border-white flex items-center justify-center font-black text-[#D65D00] text-xl shadow-lg"
              >
                1
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Small Branding Watermark on Image */}
      <div className="absolute bottom-10 w-full text-center z-50 opacity-40">
        <p className="text-[#425563] font-bold tracking-[0.2em] text-[10px] lowercase">
          made with review-generator.thermh.in
        </p>
      </div>

      <div className="absolute top-24 left-44 w-5 h-5 bg-orange-200 rounded-full animate-pulse"></div>
      <div className="absolute bottom-48 right-44 w-4 h-4 bg-blue-100 rounded-full animate-bounce"></div>
    </div>
  );
});

SocialProofCard.displayName = 'SocialProofCard';

export default SocialProofCard;
