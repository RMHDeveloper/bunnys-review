
import React, { useRef, useState } from 'react';
import { Download, RefreshCw, CheckCircle, Palette } from 'lucide-react';
import { ReviewData } from '../types';
import SocialProofCard from './SocialProofCard';
import { ENVELOPE_COLORS } from '../constants';
import * as htmlToImage from 'html-to-image';

interface VisualOutputProps {
  data: ReviewData;
  onUpdate: (data: Partial<ReviewData>) => void;
  onReset: () => void;
  onBack: () => void;
}

const VisualOutput: React.FC<VisualOutputProps> = ({ data, onUpdate, onReset, onBack }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const downloadImage = async () => {
    if (!cardRef.current) return;
    
    setIsGenerating(true);
    try {
      await new Promise(r => setTimeout(r, 800));
      
      const dataUrl = await htmlToImage.toPng(cardRef.current, {
        quality: 1.0,
        pixelRatio: 3,
        skipAutoScale: true,
      });
      
      const link = document.createElement('a');
      link.download = `Review-${data.reviewerName.replace(/\s+/g, '-') || 'Card'}.png`;
      link.href = dataUrl;
      link.click();
      
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (err) {
      console.error('Download failed', err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full max-h-[92vh]">
      <div className="mb-1 text-center">
        <h2 className="text-2xl font-black text-white tracking-tight">Preview Your Design</h2>
        <p className="text-white/60 text-xs uppercase font-bold tracking-widest">Fine-tune the color and download.</p>
      </div>

      {/* Scaled Preview */}
      <div className="w-full flex justify-center overflow-hidden rounded-[40px] border border-white/20 shadow-2xl bg-white/5 backdrop-blur-md p-2">
        <div className="scale-[0.42] sm:scale-[0.52] origin-top mb-[-430px] sm:mb-[-360px]">
          <SocialProofCard ref={cardRef} data={data} />
        </div>
      </div>

      {/* Real-time Color Customization */}
      <div className="bg-white/95 backdrop-blur-xl p-4 rounded-[32px] shadow-xl border border-white/10 w-full mt-2">
        <div className="flex items-center gap-2 mb-3 text-[#2B4353] font-black text-[10px] uppercase tracking-[0.3em]">
          <Palette className="w-3.5 h-3.5 text-orange-500" /> Theme Color
        </div>
        <div className="flex justify-between px-1">
          {ENVELOPE_COLORS.map((color) => (
            <button
              key={color.name}
              onClick={() => onUpdate({ envelopeColor: color.value })}
              className={`w-9 h-9 rounded-full transition-all border-4 flex items-center justify-center shadow-inner
                ${data.envelopeColor === color.value ? 'border-orange-500 scale-110 shadow-lg' : 'border-transparent hover:scale-105'}`}
              style={{ backgroundColor: color.value }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full space-y-2 mt-2">
        <button
          onClick={downloadImage}
          disabled={isGenerating}
          className={`w-full py-4 rounded-2xl font-black text-white uppercase tracking-widest shadow-xl transition-all flex items-center justify-center gap-3 border-b-4
            ${isSuccess 
              ? 'bg-green-500 border-green-700' 
              : 'bg-orange-500 border-orange-700 hover:bg-orange-600 active:scale-95 active:border-b-0'}`}
        >
          {isGenerating ? (
             <>
               <RefreshCw className="w-5 h-5 animate-spin" /> 
               Saving...
             </>
          ) : isSuccess ? (
            <>
               <CheckCircle className="w-5 h-5" />
               Saved!
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              Download PNG
            </>
          )}
        </button>

        <button
          onClick={onReset}
          className="w-full py-3 rounded-2xl font-bold text-white/70 bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center gap-2 border border-white/10 text-sm uppercase tracking-widest"
        >
          <RefreshCw className="w-4 h-4" /> CREATE ANOTHER
        </button>
      </div>

      <div className="mt-2 text-white/40 text-[10px] font-bold uppercase tracking-widest">
        Developed by Rabbit Marketing House
      </div>
    </div>
  );
};

export default VisualOutput;
