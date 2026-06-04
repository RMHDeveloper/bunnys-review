
import React, { useState } from 'react';
import { Step, ReviewData, SourcePlatform, VisualTone } from './types';
import Splash from './components/Splash';
import BrandIdentity from './components/BrandIdentity';
import ReviewDetails from './components/ReviewDetails';
import VisualOutput from './components/VisualOutput';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>(1);
  const [data, setData] = useState<ReviewData>({
    companyName: '',
    reviewerName: '',
    reviewDate: new Date().toLocaleDateString('en-GB'),
    logoUrl: null,
    platform: SourcePlatform.GOOGLE,
    reviewText: '',
    rating: 5,
    tone: VisualTone.MINIMALIST,
    envelopeColor: '#FF8A3D',
    handle: ''
  });

  const nextStep = () => setStep((prev) => (prev < 4 ? (prev + 1) as Step : prev));
  const prevStep = () => setStep((prev) => (prev > 1 ? (prev - 1) as Step : prev));

  const updateData = (newData: Partial<ReviewData>) => {
    setData((prev) => ({ ...prev, ...newData }));
  };

  return (
    <div className="min-h-screen bg-[#2B4353] flex flex-col items-center justify-center p-4 sm:p-6 pt-16 sm:pt-20 font-sans selection:bg-orange-500/30 overflow-x-hidden">
      <div className="w-full max-w-[420px] relative flex flex-col items-center">
        {/* Global Back Button - Positioned with enough clearance */}
        {step > 1 && (
          <button 
            onClick={prevStep}
            className="absolute -top-12 right-0 sm:-right-4 flex items-center gap-1 text-white font-bold transition-all group z-50 bg-white/15 px-4 py-2 rounded-full backdrop-blur-md border border-white/20 shadow-xl active:scale-95"
          >
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            BACK
          </button>
        )}

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              className="w-full"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
            >
              <Splash onStart={nextStep} />
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              className="w-full"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <BrandIdentity 
                data={data} 
                onUpdate={updateData} 
                onNext={nextStep} 
              />
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              className="w-full"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <ReviewDetails 
                data={data} 
                onUpdate={updateData} 
                onNext={nextStep} 
              />
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              className="w-full"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
            >
              <VisualOutput 
                data={data} 
                onUpdate={updateData}
                onReset={() => {
                   setData({
                    companyName: '',
                    reviewerName: '',
                    reviewDate: new Date().toLocaleDateString('en-GB'),
                    logoUrl: null,
                    platform: SourcePlatform.GOOGLE,
                    reviewText: '',
                    rating: 5,
                    tone: VisualTone.MINIMALIST,
                    envelopeColor: '#FF8A3D',
                    handle: ''
                  });
                  setStep(1);
                }} 
                onBack={prevStep}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default App;
