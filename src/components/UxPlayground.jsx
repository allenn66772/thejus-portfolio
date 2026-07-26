import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sliders, Palette, Zap, Sparkles, Check, RefreshCw, Eye } from 'lucide-react';

export default function UxPlayground() {
  const [theme, setTheme] = useState('indigo'); // indigo, emerald, cyan
  const [radius, setRadius] = useState(16); // 4px to 24px
  const [wireframeMode, setWireframeMode] = useState(false);
  const [activeTab, setActiveTab] = useState('Overview');
  const [liked, setLiked] = useState(false);

  const themeColors = {
    indigo: {
      accent: 'from-indigo-500 to-purple-500',
      badgeBg: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
      buttonBg: 'bg-indigo-600 hover:bg-indigo-500',
      glow: 'shadow-indigo-500/20',
      text: 'text-indigo-400'
    },
    emerald: {
      accent: 'from-emerald-500 to-teal-400',
      badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
      buttonBg: 'bg-emerald-600 hover:bg-emerald-500',
      glow: 'shadow-emerald-500/20',
      text: 'text-emerald-400'
    },
    cyan: {
      accent: 'from-cyan-500 to-blue-500',
      badgeBg: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
      buttonBg: 'bg-cyan-600 hover:bg-cyan-500',
      glow: 'shadow-cyan-500/20',
      text: 'text-cyan-400'
    }
  };

  const currentTheme = themeColors[theme];

  return (
    <section id="playground" className="py-24 relative z-10">
      
      {/* Background Glow */}
      <div className="glow-blob w-[500px] h-[500px] bg-purple-600/15 top-1/3 left-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-pill border border-purple-500/30 text-purple-300 text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            Live UI/UX Interactive Lab
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Interactive <span className="text-gradient">Design Sandbox</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Test and customize real-time design tokens, corner radiuses, color palettes, and wireframe states live on the component preview below.
          </p>
        </div>

        {/* Playground Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls Panel (Left) */}
          <div className="lg:col-span-5 rounded-3xl glass-panel p-6 sm:p-8 border border-slate-800 space-y-6 text-left flex flex-col justify-between">
            <div className="space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <h3 className="font-bold text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-indigo-400" />
                  Design Token Controls
                </h3>
                <button
                  onClick={() => {
                    setTheme('indigo');
                    setRadius(16);
                    setWireframeMode(false);
                  }}
                  className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" /> Reset
                </button>
              </div>

              {/* 1. Theme Selector */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  Accent Color Theme
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'indigo', label: 'Royal Indigo', color: 'bg-indigo-500' },
                    { id: 'emerald', label: 'Emerald Mint', color: 'bg-emerald-500' },
                    { id: 'cyan', label: 'Cyber Cyan', color: 'bg-cyan-500' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setTheme(item.id)}
                      className={`p-3 rounded-2xl border text-xs font-semibold flex flex-col items-center gap-2 transition-all ${
                        theme === item.id
                          ? 'bg-slate-800 border-indigo-500 text-white shadow-md'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800/40'
                      }`}
                    >
                      <span className={`w-4 h-4 rounded-full ${item.color}`} />
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Corner Radius Slider */}
              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-slate-300 uppercase tracking-wider">Corner Radius</span>
                  <span className="text-indigo-400 font-mono font-bold">{radius}px</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="32"
                  value={radius}
                  onChange={(e) => setRadius(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>4px (Sharp)</span>
                  <span>16px (Rounded)</span>
                  <span>32px (Pill)</span>
                </div>
              </div>

              {/* 3. High-Fi vs Low-Fi Wireframe Toggle */}
              <div className="space-y-3 pt-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  Design Fidelity State
                </label>
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
                    <Eye className="w-4 h-4 text-indigo-400" />
                    <span>Low-Fidelity Blueprint Mode</span>
                  </div>
                  <button
                    onClick={() => setWireframeMode(!wireframeMode)}
                    className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 ${
                      wireframeMode ? 'bg-indigo-600' : 'bg-slate-800'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                        wireframeMode ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

            </div>

            {/* Hint Box */}
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 text-xs text-slate-400">
              <span className="font-semibold text-indigo-300">💡 Designer Tip:</span> Real-time token mapping ensures seamless developer handoffs and design system scalability.
            </div>

          </div>

          {/* Live Preview Display (Right) */}
          <div className="lg:col-span-7 rounded-3xl glass-panel p-6 sm:p-8 border border-slate-800 text-left relative overflow-hidden flex flex-col justify-between">
            
            <div>
              {/* Card Bar */}
              <div className="flex items-center justify-between pb-6 border-b border-slate-800 mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs font-mono text-slate-400">
                  {wireframeMode ? 'STATUS: WIREFRAME_BLUEPRINT' : 'STATUS: HIGH_FIDELITY_UI'}
                </span>
              </div>

              {/* Dynamic UI Component Box */}
              <div
                style={{ borderRadius: `${radius}px` }}
                className={`p-6 sm:p-8 transition-all duration-300 border ${
                  wireframeMode
                    ? 'bg-slate-950 border-dashed border-indigo-500/50 text-slate-400'
                    : 'bg-slate-900/90 border-slate-700/80 shadow-2xl'
                }`}
              >
                
                {/* Header inside Preview Component */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div
                      style={{ borderRadius: `${Math.max(4, radius - 4)}px` }}
                      className={`w-12 h-12 flex items-center justify-center font-bold text-white text-lg bg-gradient-to-r ${currentTheme.accent}`}
                    >
                      TP
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base">Thejus UX Widget</h4>
                      <p className="text-xs text-slate-400">Interactive Component Architecture</p>
                    </div>
                  </div>

                  <span
                    style={{ borderRadius: `${Math.max(4, radius - 6)}px` }}
                    className={`px-3 py-1 text-xs font-semibold border ${currentTheme.badgeBg}`}
                  >
                    {theme.toUpperCase()} TOKEN
                  </span>
                </div>

                {/* Sub-tabs inside Preview */}
                <div className="flex gap-2 mb-6 border-b border-slate-800 pb-3">
                  {['Overview', 'Analytics', 'Settings'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                        activeTab === tab
                          ? `${currentTheme.text} font-bold underline underline-offset-8`
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Content preview */}
                <div className="space-y-4">
                  <p className="text-sm text-slate-300">
                    {wireframeMode
                      ? '[WIREFRAME PLACEHOLDER: User engagement metrics and interactive micro-actions]'
                      : 'Experience instant visual feedback, token synchronization, and micro-interactions.'}
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3.5 bg-slate-800/50 rounded-xl border border-slate-700/40">
                      <span className="text-[10px] text-slate-400 block">CONVERSION</span>
                      <span className="text-lg font-bold text-white">+48.2%</span>
                    </div>
                    <div className="p-3.5 bg-slate-800/50 rounded-xl border border-slate-700/40">
                      <span className="text-[10px] text-slate-400 block">LATENCY</span>
                      <span className="text-lg font-bold text-cyan-400">12ms</span>
                    </div>
                  </div>

                  {/* Micro Interaction Test Buttons */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => setLiked(!liked)}
                      style={{ borderRadius: `${Math.max(4, radius - 6)}px` }}
                      className={`px-5 py-2.5 text-xs font-bold text-white transition-all transform active:scale-95 flex items-center gap-2 ${currentTheme.buttonBg}`}
                    >
                      {liked ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                      {liked ? 'Interaction Triggered!' : 'Click Micro-Interaction'}
                    </button>
                  </div>
                </div>

              </div>

            </div>

            {/* Bottom Status */}
            <div className="pt-6 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span>Token Radius: <strong className="text-white">{radius}px</strong></span>
              <span>Theme: <strong className={currentTheme.text}>{theme}</strong></span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
