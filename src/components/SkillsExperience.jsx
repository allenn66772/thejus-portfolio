import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Wrench, Award, CheckCircle, Layout, Zap, Code2, BarChart3, Image, Sparkles } from 'lucide-react';
import { FigmaIcon as Figma } from './BrandIcons';
import { skillsData, experiences } from '../data/portfolioData';

export default function SkillsExperience() {
  const [activeTab, setActiveTab] = useState('skills');

  const toolIconMap = {
    Figma: Figma,
    Layout: Layout,
    Zap: Zap,
    Code2: Code2,
    BarChart3: BarChart3,
    Image: Image
  };

  return (
    <section id="experience" className="py-24 relative z-10 bg-slate-950/30">
      
      {/* Background Accent */}
      <div className="glow-blob w-[400px] h-[400px] bg-indigo-600/10 bottom-10 right-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-pill border border-indigo-500/30 text-indigo-400 text-xs font-semibold">
            <Briefcase className="w-3.5 h-3.5" />
            Proficiency & Background
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Skills, Tools & <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Combining deep UX strategy, pixel-perfect visual design, modern design tools, and proven product execution history.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-12">
          <div className="flex bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800 backdrop-blur-md">
            <button
              onClick={() => setActiveTab('skills')}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                activeTab === 'skills'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Wrench className="w-4 h-4" />
              Design Skills & Tools
            </button>
            <button
              onClick={() => setActiveTab('experience')}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                activeTab === 'experience'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              Career Timeline
            </button>
          </div>
        </div>

        {/* Skills View */}
        {activeTab === 'skills' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            
            {/* Core Competencies (Left) */}
            <div className="lg:col-span-6 rounded-3xl glass-panel p-6 sm:p-8 border border-slate-800 space-y-6 text-left">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-4">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                Core UX Capabilities
              </h3>

              <div className="space-y-5">
                {skillsData.coreSkills.map((skill, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between text-xs sm:text-sm font-medium">
                      <span className="text-slate-200">{skill.name}</span>
                      <span className="text-indigo-400 font-mono font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: idx * 0.1 }}
                        className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Design Tooling Stack (Right) */}
            <div className="lg:col-span-6 rounded-3xl glass-panel p-6 sm:p-8 border border-slate-800 space-y-6 text-left">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-4">
                <Wrench className="w-5 h-5 text-cyan-400" />
                Design Tooling & Software Stack
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skillsData.tools.map((tool, idx) => {
                  const IconComp = toolIconMap[tool.icon] || Wrench;
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center gap-3.5 hover:border-indigo-500/40 transition-colors"
                    >
                      <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">{tool.name}</h4>
                        <span className="text-[11px] text-slate-400 block">{tool.category}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

          </motion.div>
        )}

        {/* Experience Timeline View */}
        {activeTab === 'experience' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-4xl mx-auto space-y-8 text-left"
          >
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="relative pl-8 sm:pl-10 border-l-2 border-slate-800 hover:border-indigo-500 transition-colors pb-8 last:pb-0"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-indigo-500" />

                <div className="rounded-3xl glass-panel p-6 sm:p-8 border border-slate-800 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-mono font-semibold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                        {exp.period}
                      </span>
                      <h3 className="text-xl font-bold text-white mt-2">{exp.role}</h3>
                      <p className="text-sm text-slate-300 font-medium">{exp.company} — <span className="text-slate-400">{exp.location}</span></p>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="space-y-2 pt-2 border-t border-slate-800/80">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Key Achievements:</span>
                    <div className="flex flex-wrap gap-2">
                      {exp.highlights.map((h, hIdx) => (
                        <span key={hIdx} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900 border border-slate-700/80 text-xs text-emerald-300 font-medium">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </motion.div>
        )}

      </div>
    </section>
  );
}
