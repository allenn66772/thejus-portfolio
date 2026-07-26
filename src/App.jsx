import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CaseStudies from './components/CaseStudies';
import DesignProcess from './components/DesignProcess';
import UxPlayground from './components/UxPlayground';
import SkillsExperience from './components/SkillsExperience';
import Testimonials from './components/Testimonials';
import ContactFooter from './components/ContactFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-300 overflow-x-hidden">
      {/* Fixed Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <CaseStudies />
        <DesignProcess />
        <UxPlayground />
        <SkillsExperience />
        <Testimonials />
      </main>

      {/* Footer & Direct Contact Form */}
      <ContactFooter />
    </div>
  );
}
