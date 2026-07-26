import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  FileText,
  FolderKanban,
  Send,
  MapPin,
  Briefcase,
  GraduationCap,
  Award,
  Sparkles,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % PERSONAL_INFO.rotatingTitles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 bg-[#FAFAFA] overflow-hidden"
    >
      {/* Background Subtle Mesh / Grids */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-orange-200/20 via-amber-100/30 to-transparent blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col space-y-6 text-left"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-orange-950 text-xs font-semibold w-fit shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F97316] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F97316]" />
              </span>
              <span>{PERSONAL_INFO.status}</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-2">
              <h1 id="hero-heading" className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 leading-[1.08]">
                Hi, I'm <span className="text-gray-900">Taryn.</span>
              </h1>

              {/* Rotating Title */}
              <div className="h-12 sm:h-16 flex items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={index}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -30, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="text-2xl sm:text-4xl lg:text-5xl font-bold text-[#F97316] tracking-tight"
                  >
                    {PERSONAL_INFO.rotatingTitles[index]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Tagline — Primary Value Proposition */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-2 py-1"
            >
              <h2 id="hero-tagline" className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-gray-900 leading-snug max-w-2xl">
                <span className="text-[#F97316]">Turning Data Into Decisions,</span><br className="hidden sm:inline" /> And Ideas Into Applications.
              </h2>
            </motion.div>

            {/* Concise Bio */}
            <p className="text-sm sm:text-base text-gray-600 max-w-xl leading-relaxed font-normal">
              Computer Science graduate specializing in data analytics, machine learning, and full-stack AI platform development. Turning complex datasets into actionable business intelligence and functional applications.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                onClick={onOpenResume}
                id="hero-view-resume-btn"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-[#F97316] hover:bg-[#ea580c] active:scale-[0.98] transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>View Resume</span>
              </button>

              <a
                href="#projects"
                id="hero-explore-projects-btn"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-gray-800 bg-white border border-gray-200 hover:bg-gray-50 hover:border-gray-300 active:scale-[0.98] transition-all shadow-2xs cursor-pointer"
              >
                <FolderKanban className="w-4 h-4 text-[#F97316]" />
                <span>Explore Projects</span>
              </a>

              <a
                href="#contact"
                id="hero-contact-me-btn"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200/80 active:scale-[0.98] transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Quick Tech Highlights */}
            <div className="pt-4 flex items-center gap-4 text-xs font-semibold text-gray-400">
              <span>Python</span>
              <span>•</span>
              <span>SQL</span>
              <span>•</span>
              <span>Power BI</span>
              <span>•</span>
              <span>RAG / Ollama</span>
              <span>•</span>
              <span>React</span>
            </div>
          </motion.div>

          {/* Right Column: Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div
              id="hero-profile-card"
              className="w-full max-w-md bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/90 shadow-xl shadow-gray-200/50 space-y-6 relative overflow-hidden"
            >
              {/* Subtle Card Accent */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#F97316] via-amber-500 to-orange-400" />

              {/* Header inside card */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 text-white flex items-center justify-center font-bold text-xl shadow-md">
                    TP
                  </div>
                  <div>
                    <h2 className="font-bold text-gray-900 text-lg leading-tight">Taryn P</h2>
                    <p className="text-xs font-medium text-gray-500">CS Graduate & Data Specialist</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-[11px] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Verified</span>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-3.5">
                {/* CGPA */}
                <div className="p-3.5 rounded-xl bg-gray-50/80 border border-gray-100 hover:border-orange-200 transition-colors">
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-1">
                    <GraduationCap className="w-4 h-4 text-[#F97316]" />
                    <span>CGPA</span>
                  </div>
                  <div className="text-2xl font-extrabold text-gray-900 tracking-tight">8.81</div>
                  <div className="text-[10px] text-gray-400 font-medium">Undergraduate CS</div>
                </div>

                {/* Projects */}
                <div className="p-3.5 rounded-xl bg-gray-50/80 border border-gray-100 hover:border-orange-200 transition-colors">
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-1">
                    <FolderKanban className="w-4 h-4 text-[#F97316]" />
                    <span>Projects</span>
                  </div>
                  <div className="text-2xl font-extrabold text-gray-900 tracking-tight">3+</div>
                  <div className="text-[10px] text-gray-400 font-medium">Full-Stack & Data</div>
                </div>

                {/* Internships */}
                <div className="p-3.5 rounded-xl bg-gray-50/80 border border-gray-100 hover:border-orange-200 transition-colors">
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-1">
                    <Briefcase className="w-4 h-4 text-[#F97316]" />
                    <span>Internships</span>
                  </div>
                  <div className="text-2xl font-extrabold text-gray-900 tracking-tight">2</div>
                  <div className="text-[10px] text-gray-400 font-medium">Data Analyst Roles</div>
                </div>

                {/* Job Simulation */}
                <div className="p-3.5 rounded-xl bg-gray-50/80 border border-gray-100 hover:border-orange-200 transition-colors">
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-1">
                    <Award className="w-4 h-4 text-[#F97316]" />
                    <span>Job Simulation</span>
                  </div>
                  <div className="text-lg font-bold text-gray-900 tracking-tight truncate">Deloitte</div>
                  <div className="text-[10px] text-gray-400 font-medium">Data Analytics</div>
                </div>
              </div>

              {/* Status List */}
              <div className="space-y-2.5 pt-2 border-t border-gray-100 text-xs">
                <div className="flex items-center justify-between text-gray-600">
                  <span className="flex items-center gap-2 text-gray-500 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#F97316]" />
                    <span>Location</span>
                  </span>
                  <span className="font-semibold text-gray-900">Coimbatore, India</span>
                </div>

                <div className="flex items-center justify-between text-gray-600">
                  <span className="flex items-center gap-2 text-gray-500 font-medium">
                    <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
                    <span>Status</span>
                  </span>
                  <span className="font-semibold text-[#F97316] bg-orange-50 px-2.5 py-0.5 rounded-md">
                    Open To Opportunities
                  </span>
                </div>
              </div>

              {/* Recruiter Quick Note */}
              <div className="p-3 rounded-xl bg-orange-50/60 border border-orange-100 text-[11px] text-orange-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#F97316] shrink-0" />
                <span>Ready for Data Analyst, BI, or AI Developer roles!</span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-16 sm:mt-20 flex flex-col items-center justify-center text-gray-400 text-xs gap-1"
        >
          <span>Scroll to explore journey</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4 text-[#F97316]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
