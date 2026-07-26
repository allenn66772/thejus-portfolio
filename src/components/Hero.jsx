import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Layers, Eye, Award, CheckCircle } from 'lucide-react';
import { FigmaIcon as Figma } from './BrandIcons';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="about" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="glow-blob w-[500px] h-[500px] bg-indigo-600/25 -top-20 -left-20" />
      <div className="glow-blob w-[450px] h-[450px] bg-cyan-500/20 top-40 -right-20" />
      <div className="glow-blob w-[350px] h-[350px] bg-purple-600/15 bottom-10 left-1/3" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Intro & Copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill border border-indigo-500/30 text-indigo-300 text-xs sm:text-sm font-medium shadow-inner">
              <Sparkles className="w-4 h-4 text-indigo-400 animate-spin" style={{ animationDuration: '8s' }} />
              <span>UI/UX Designer & Product Strategist</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Crafting <span className="text-gradient">Intuitive Interfaces</span> & <span className="text-gradient-accent">Digital Products</span>.
            </h1>

            {/* Sub-text */}
            <p className="text-lg text-slate-300 max-w-2xl font-normal leading-relaxed">
              Hello! I'm <strong className="text-white font-semibold">{personalInfo.name}</strong> — a Senior Product & UI/UX Designer with over <strong className="text-indigo-400 font-semibold">{personalInfo.experienceYears}+ years of experience</strong> crafting seamless mobile apps, complex SaaS dashboards, and scalable design systems.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-indigo-500 via-indigo-600 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white font-semibold text-sm shadow-xl shadow-indigo-500/25 flex items-center gap-2 group transition-all transform hover:-translate-y-0.5"
              >
                Explore Case Studies
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#playground"
                className="px-7 py-3.5 rounded-full glass-panel glass-panel-hover text-slate-200 hover:text-white font-semibold text-sm flex items-center gap-2 border border-slate-700/60 transition-all"
              >
                <Layers className="w-4 h-4 text-cyan-400" />
                Interactive UX Demo
              </a>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-6 max-w-xl">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">6+</div>
                <div className="text-xs text-slate-400 font-medium">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">45+</div>
                <div className="text-xs text-slate-400 font-medium">Projects Delivered</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">99%</div>
                <div className="text-xs text-slate-400 font-medium">Client Satisfaction</div>
              </div>
            </div>

          </motion.div>

          {/* Right Column - Interactive Figma / Wireframe Card Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5 relative"
          >
            {/* Main Interactive Wireframe Card */}
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Decorative Frame Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition duration-1000" />
              
              <div className="relative rounded-3xl glass-panel p-6 border border-slate-700/50 shadow-2xl space-y-6">
                
                {/* Header Widget */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400 font-mono bg-slate-900/80 px-3 py-1 rounded-full border border-slate-800">
                    <Figma className="w-3.5 h-3.5 text-purple-400" />
                    thejus_design_canvas.fig
                  </div>
                </div>

                {/* Profile Card Mockup */}
                <div className="bg-slate-900/90 rounded-2xl p-5 border border-slate-800 relative overflow-hidden space-y-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={personalInfo.avatarUrl}
                      alt="Thejus UI/UX Designer"
                      className="w-16 h-16 rounded-2xl object-cover ring-2 ring-indigo-500/50 shadow-lg"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-1.5">
                        Thejus
                        <CheckCircle className="w-4 h-4 text-cyan-400 inline" />
                      </h3>
                      <p className="text-xs text-indigo-300 font-medium">Senior Product Designer</p>
                      <p className="text-xs text-slate-400 mt-0.5">Figma Master & Design Tokens Expert</p>
                    </div>
                  </div>

                  {/* Wireframe Mock UI Elements */}
                  <div className="space-y-2 pt-2">
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Usability Score</span>
                      <span className="text-emerald-400 font-semibold">98.4 / 100</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                      <div className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-full w-[98%]" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
                    <div className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50">
                      <span className="text-slate-400 block text-[10px]">DESIGN TOOL</span>
                      <span className="font-semibold text-white">Figma & Framer</span>
                    </div>
                    <div className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50">
                      <span className="text-slate-400 block text-[10px]">FOCUS</span>
                      <span className="font-semibold text-cyan-300">WCAG AAA UI</span>
                    </div>
                  </div>
                </div>

                {/* Floating Micro Badge 1 */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute -top-5 -right-5 bg-slate-900/95 border border-indigo-500/40 p-3 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-xl"
                >
                  <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-300">
                    <Award className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">8 Design Awards</span>
                    <span className="text-[10px] text-slate-400">UI/UX Excellence</span>
                  </div>
                </motion.div>

                {/* Floating Micro Badge 2 */}
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-5 -left-5 bg-slate-900/95 border border-cyan-500/40 p-3 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-xl"
                >
                  <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-300">
                    <Eye className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">250K+ Active Users</span>
                    <span className="text-[10px] text-slate-400">Products Designed</span>
                  </div>
                </motion.div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
