import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { Projects } from './components/Projects';
import { ProblemSolving } from './components/ProblemSolving';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { ResumeSection } from './components/ResumeSection';
import { ResumeModal } from './components/ResumeModal';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { IntroAnimation } from './components/IntroAnimation';
import { FileText, Mail, Sparkles } from 'lucide-react';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111827] font-sans antialiased selection:bg-[#F97316]/20 selection:text-[#F97316] relative">
      
      {/* Intro sequence animation (Data -> Insights -> Applications -> Impact) */}
      {showIntro && (
        <IntroAnimation onComplete={() => setShowIntro(false)} />
      )}

      {/* Navbar */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Content Sections */}
      <main>
        {/* SECTION 1 — HERO */}
        <Hero onOpenResume={() => setIsResumeOpen(true)} />

        {/* SECTION 2 — JOURNEY */}
        <Journey />

        {/* SECTION 3 — FEATURED WORK */}
        <Projects />

        {/* SECTION 4 — HOW I SOLVE PROBLEMS */}
        <ProblemSolving />

        {/* SECTION 5 — EXPERIENCE */}
        <Experience />

        {/* SECTION 6 — SKILLS */}
        <Skills />

        {/* SECTION 7 — RESUME */}
        <ResumeSection onOpenResume={() => setIsResumeOpen(true)} />

        {/* SECTION 8 — CONTACT */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Resume Modal Viewer */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* Floating Recruiter Dock for quick 20-second access */}
      <div className="fixed bottom-5 right-5 z-40 hidden sm:flex items-center gap-2 bg-gray-900/90 text-white backdrop-blur-md p-1.5 pl-3 rounded-full shadow-2xl border border-gray-700/80">
        <span className="text-[11px] font-semibold text-gray-300 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Recruiter Quick Deck</span>
        </span>

        <button
          onClick={() => setIsResumeOpen(true)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-[#F97316] hover:bg-[#ea580c] text-white transition-colors cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Resume</span>
        </button>

        <a
          href="#contact"
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-gray-800 hover:bg-gray-700 text-gray-200 transition-colors cursor-pointer"
        >
          <Mail className="w-3.5 h-3.5 text-[#F97316]" />
          <span>Contact</span>
        </a>
      </div>

    </div>
  );
}
