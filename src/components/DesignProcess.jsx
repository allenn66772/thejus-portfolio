import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Layout, CheckCircle2, ArrowRight, Sparkles, Compass } from 'lucide-react';
import { FigmaIcon as Figma } from './BrandIcons';
import { designProcess } from '../data/portfolioData';

export default function DesignProcess() {
  const [activeStep, setActiveStep] = useState(0);

  const stepIcons = [Search, Layout, Figma, CheckCircle2];

  return (
    <section id="process" className="py-24 relative z-10 bg-slate-950/40">
      
      {/* Glow Ambient Blob */}
      <div className="glow-blob w-[450px] h-[450px] bg-cyan-600/10 top-20 right-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-pill border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
            <Compass className="w-3.5 h-3.5" />
            UX Design Methodology
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            How I Bring <span className="text-gradient">Ideas to Life</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            A battle-tested 4-step user experience workflow centered around user empathy, data-driven strategy, iterative prototyping, and continuous validation.
          </p>
        </div>

        {/* Step Navigation Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {designProcess.map((proc, index) => {
            const IconComponent = stepIcons[index];
            const isActive = activeStep === index;

            return (
              <button
                key={proc.step}
                onClick={() => setActiveStep(index)}
                className={`p-5 rounded-2xl text-left border transition-all duration-300 relative overflow-hidden ${
                  isActive
                    ? 'bg-slate-900 border-indigo-500 shadow-xl shadow-indigo-500/10'
                    : 'bg-slate-900/40 border-slate-800 hover:bg-slate-900/80 hover:border-slate-700'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeStepIndicator"
                    className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400"
                  />
                )}
                
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md ${
                    isActive ? 'bg-indigo-500/20 text-indigo-300' : 'bg-slate-800 text-slate-400'
                  }`}>
                    STEP {proc.step}
                  </span>
                  <IconComponent className={`w-5 h-5 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                </div>

                <h3 className={`text-sm font-bold ${isActive ? 'text-white' : 'text-slate-300'}`}>
                  {proc.title}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Detailed Step Content View */}
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl glass-panel p-8 sm:p-12 border border-slate-800 relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
            
            {/* Step Left Description */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-4xl font-extrabold font-mono text-indigo-400">
                  {designProcess[activeStep].step}
                </span>
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {designProcess[activeStep].title}
                  </h3>
                  <p className="text-xs text-indigo-300 font-medium">
                    {designProcess[activeStep].subtitle}
                  </p>
                </div>
              </div>

              <p className="text-slate-300 text-base leading-relaxed">
                {designProcess[activeStep].description}
              </p>

              {/* Activities & Deliverables */}
              <div className="space-y-3 pt-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                  Key Artifacts & Activities:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {designProcess[activeStep].activities.map((activity, aIdx) => (
                    <div key={aIdx} className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-sm text-slate-200">
                      <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span>{activity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Step Right Visual Card Representation */}
            <div className="lg:col-span-5">
              <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs font-mono text-slate-400">
                  <span>UX CANVAS // PREVIEW</span>
                  <span className="text-emerald-400 font-semibold">Stage {activeStep + 1} of 4</span>
                </div>

                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/50">
                    <span className="text-[10px] uppercase text-indigo-300 font-semibold block">Primary Goal</span>
                    <p className="text-xs text-slate-200 mt-1">
                      Deliver measurable value through user research & iterative Figma prototypes.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/50 flex justify-between items-center text-xs">
                    <span className="text-slate-400">Validation Checkpoint</span>
                    <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 font-medium">
                      ✓ Approved
                    </span>
                  </div>
                </div>

                <div className="pt-2 text-center">
                  <button
                    onClick={() => setActiveStep((prev) => (prev + 1) % designProcess.length)}
                    className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1"
                  >
                    Next Stage: {designProcess[(activeStep + 1) % designProcess.length].title}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
