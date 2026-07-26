import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Filter, Layers, ExternalLink } from 'lucide-react';
import { caseStudies } from '../data/portfolioData';
import CaseStudyModal from './CaseStudyModal';

export default function CaseStudies() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);

  const categories = ['All', 'Mobile Apps', 'SaaS & Web', 'Design Systems', 'AI & Spatial'];

  const filteredProjects = activeCategory === 'All'
    ? caseStudies
    : caseStudies.filter(project => project.category === activeCategory);

  return (
    <section id="work" className="py-24 relative z-10">
      
      {/* Background Subtle Accent */}
      <div className="glow-blob w-[400px] h-[400px] bg-indigo-600/15 top-1/2 left-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-left">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-pill border border-indigo-500/30 text-indigo-400 text-xs font-semibold">
              <Layers className="w-3.5 h-3.5" />
              Selected Portfolio
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Featured <span className="text-gradient-accent">Case Studies</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Explore in-depth product design case studies highlighting UX research, wireframing, high-fidelity UI, and business metrics.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap gap-2 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800 backdrop-blur-md">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setSelectedCaseStudy(project)}
              className="group cursor-pointer rounded-3xl glass-panel glass-panel-hover border border-slate-800 overflow-hidden text-left flex flex-col justify-between"
            >
              
              {/* Image Container with Zoom effect */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-900">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-transparent to-transparent opacity-90" />

                {/* Category Pill */}
                <div className="absolute top-4 left-4">
                  <span className="px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-indigo-300 text-xs font-semibold backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                {/* Top Right Quick Action Icon */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-900/80 border border-slate-700 text-white flex items-center justify-center group-hover:bg-indigo-600 group-hover:border-indigo-500 transition-colors backdrop-blur-md">
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>

              {/* Card Content Info */}
              <div className="p-6 sm:p-8 space-y-4">
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/50">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                  {project.title}
                </h3>

                {/* Summary */}
                <p className="text-slate-300 text-sm line-clamp-2 leading-relaxed">
                  {project.summary}
                </p>

                {/* Bottom Metric Strip */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    {project.metrics.slice(0, 2).map((m, mIdx) => (
                      <div key={mIdx}>
                        <span className="text-xs text-slate-400 block">{m.label}</span>
                        <span className="text-sm font-extrabold text-cyan-400">{m.value}</span>
                      </div>
                    ))}
                  </div>

                  <span className="text-xs font-semibold text-indigo-400 group-hover:text-indigo-300 flex items-center gap-1">
                    Read Case Study →
                  </span>
                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Modal Detailed View */}
      <CaseStudyModal
        caseStudy={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
      />

    </section>
  );
}
