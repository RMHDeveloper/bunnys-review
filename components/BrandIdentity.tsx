
import React, { useRef } from 'react';
import { X, Camera, CheckCircle2 } from 'lucide-react';
import { ReviewData } from '../types';

interface BrandIdentityProps {
  data: ReviewData;
  onUpdate: (data: Partial<ReviewData>) => void;
  onNext: () => void;
}

const BrandIdentity: React.FC<BrandIdentityProps> = ({ data, onUpdate, onNext }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate({ logoUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    onUpdate({ logoUrl: null });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const canProceed = data.companyName.trim().length > 0;

  return (
    <div className="flex flex-col items-center w-full">
      {/* 1. Header */}
      <div className="flex flex-col items-center mb-6">
        <h2 className="text-2xl font-bold text-white tracking-wide">Initializing Studio...</h2>
      </div>

      {/* 2. Form Card */}
      <div className="bg-[#F1F5F9] w-full p-6 sm:p-8 rounded-[32px] shadow-2xl border border-white/10">
        <h3 className="text-[#2B4353] font-black text-xl mb-6 tracking-tight uppercase text-center sm:text-left">
          Create Your Card
        </h3>

        <div className="space-y-5">
          {/* Company Name */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-[#2B4353]/50 uppercase tracking-widest px-1">Company Name</label>
            <input 
              type="text"
              value={data.companyName}
              onChange={(e) => onUpdate({ companyName: e.target.value })}
              placeholder="Enter Company Name"
              className="w-full px-5 py-4 rounded-xl bg-white border border-gray-200 text-[#2B4353] focus:ring-2 focus:ring-orange-500 outline-none transition-all placeholder:text-gray-300 font-medium"
            />
          </div>

          {/* Logo Upload */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-[#2B4353]/50 uppercase tracking-widest px-1">Brand Logo</label>
            <div 
              onClick={() => !data.logoUrl && fileInputRef.current?.click()}
              className={`relative w-full px-5 py-4 rounded-xl bg-white border border-gray-200 flex items-center justify-between cursor-pointer transition-all hover:border-orange-200 group
                ${data.logoUrl ? 'ring-2 ring-orange-500 border-transparent' : ''}`}
            >
              <span className={`font-medium ${data.logoUrl ? 'text-orange-600' : 'text-gray-400'}`}>
                {data.logoUrl ? 'Logo Uploaded' : 'Upload Company Logo'}
              </span>
              <div className="flex items-center gap-2">
                {data.logoUrl ? (
                   <div className="flex items-center gap-2">
                      <img src={data.logoUrl} className="w-8 h-8 object-contain rounded" />
                      <button 
                        onClick={(e) => { e.stopPropagation(); removeLogo(); }}
                        className="p-1 text-red-400 hover:text-red-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                   </div>
                ) : (
                  <Camera className="w-5 h-5 text-gray-300 group-hover:text-orange-400 transition-colors" />
                )}
              </div>
              <input 
                type="file" className="hidden" ref={fileInputRef} 
                onChange={handleFileChange} accept="image/*"
              />
            </div>
          </div>

          {/* Social Handle */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-[#2B4353]/50 uppercase tracking-widest px-1">
              Social Handle / Link <span className="text-gray-400 font-normal lowercase italic">(optional)</span>
            </label>
            <div className="relative">
              <input 
                type="text"
                value={data.handle}
                onChange={(e) => onUpdate({ handle: e.target.value })}
                placeholder="e.g. @yourbrand"
                className="w-full px-5 py-4 rounded-xl bg-white border border-gray-200 text-[#2B4353] focus:ring-2 focus:ring-orange-500 outline-none transition-all placeholder:text-gray-300 font-medium"
              />
              <CheckCircle2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
            </div>
          </div>

          <button
            disabled={!canProceed}
            onClick={onNext}
            className={`w-full mt-2 py-4 rounded-2xl font-black text-white uppercase tracking-wider transition-all shadow-xl
              ${canProceed 
                ? 'bg-orange-500 hover:bg-orange-600 active:scale-95 shadow-orange-500/20' 
                : 'bg-gray-300 cursor-not-allowed shadow-none'}`}
          >
            Next Step
          </button>
        </div>
      </div>
      <div className="mt-6 text-white/40 text-xs font-bold uppercase tracking-widest">
        Developed by Rabbit Marketing House
      </div>
    </div>
  );
};

export default BrandIdentity;
