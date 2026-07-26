import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ExternalLink, Calendar, User, Clock, ArrowUpRight, Lightbulb, Target, Layers } from 'lucide-react';

export default function CaseStudyModal({ caseStudy, onClose }) {
  if (!caseStudy) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#070A10]/80 backdrop-blur-xl transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0B0F17] border border-slate-800 rounded-3xl shadow-2xl z-10 scrollbar-thin scrollbar-thumb-slate-800"
        >
          
          {/* Header Cover Image */}
          <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-t-3xl">
            <img
              src={caseStudy.coverImage}
              alt={caseStudy.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/50 to-transparent" />
            
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-3 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-slate-700/80 transition-all backdrop-blur-md"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Title Badge on Header */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
                  {caseStudy.category}
                </span>
                {caseStudy.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-slate-300 text-xs font-medium backdrop-blur-sm">
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                {caseStudy.title}
              </h2>
            </div>
          </div>

          {/* Modal Content Details */}
          <div className="p-6 sm:p-10 space-y-10 text-left">
            
            {/* Project Quick Meta Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-slate-900/60 border border-slate-800">
              <div>
                <span className="text-xs text-slate-400 font-medium block">Client</span>
                <span className="text-sm font-semibold text-white">{caseStudy.client}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 font-medium block">Role</span>
                <span className="text-sm font-semibold text-indigo-300">{caseStudy.role}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 font-medium block">Duration</span>
                <span className="text-sm font-semibold text-white">{caseStudy.duration}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 font-medium block">Year</span>
                <span className="text-sm font-semibold text-white">{caseStudy.year}</span>
              </div>
            </div>

            {/* Key Metrics Grid */}
            <div>
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-indigo-400" />
                Measurable Impact & Results
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {caseStudy.metrics.map((metric, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-indigo-950/20 border border-indigo-500/20 text-center space-y-1">
                    <div className="text-3xl font-extrabold text-cyan-400">{metric.value}</div>
                    <div className="text-xs font-medium text-slate-300">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Overview & Problem */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-400 inline-block" />
                  The Problem
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {caseStudy.problem}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                  The Solution
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {caseStudy.solution}
                </p>
              </div>
            </div>

            {/* Research Insights */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-400" />
                UX Research & Key Findings
              </h3>
              <ul className="space-y-3">
                {caseStudy.researchInsights.map((insight, idx) => (
                  <li key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
                    <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-200">{insight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Wireframe Preview */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-purple-400" />
                Wireframe & Visual Exploration
              </h3>
              <div className="rounded-2xl overflow-hidden border border-slate-800 max-h-96">
                <img
                  src={caseStudy.wireframePreview}
                  alt={`${caseStudy.title} Wireframe`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Deliverables */}
            <div className="space-y-3 pt-4 border-t border-slate-800">
              <h4 className="text-sm font-bold text-slate-300">UX Deliverables Provided:</h4>
              <div className="flex flex-wrap gap-2">
                {caseStudy.deliverables.map((item, idx) => (
                  <span key={idx} className="px-3.5 py-1.5 rounded-xl bg-slate-800 text-xs font-medium text-indigo-300 border border-slate-700">
                    ✓ {item}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
