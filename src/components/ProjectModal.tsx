import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import {
  X,
  Github,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Layers,
  Cpu,
  Target
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm cursor-pointer"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
          id={`project-modal-${project.id}`}
          className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 border border-gray-100 my-8 max-h-[90vh] flex flex-col"
        >
          {/* Top Bar with Accent & Close */}
          <div className="relative h-48 sm:h-56 w-full overflow-hidden shrink-0">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-white/80 hover:bg-white text-gray-900 backdrop-blur-md transition-all shadow-md cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header info over image */}
            <div className="absolute bottom-4 left-6 right-6 text-white space-y-1">
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#F97316] text-[11px] font-bold uppercase tracking-wider text-white">
                {project.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {project.title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-200 line-clamp-1">
                {project.subtitle}
              </p>
            </div>
          </div>

          {/* Body Content (Scrollable) */}
          <div className="p-6 sm:p-8 space-y-6 overflow-y-auto custom-scrollbar">
            
            {/* Tech Badges */}
            <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-gray-100">
              <span className="text-xs font-semibold text-gray-400 mr-2">Technologies:</span>
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-orange-50 text-[#F97316] font-bold text-xs border border-orange-200/60"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Problem & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Problem */}
              <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/60 space-y-2">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                  <span>The Problem</span>
                </div>
                <p className="text-xs sm:text-sm text-amber-950/80 leading-relaxed">
                  {project.problem}
                </p>
              </div>

              {/* Solution */}
              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200/60 space-y-2">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>The Solution</span>
                </div>
                <p className="text-xs sm:text-sm text-emerald-950/80 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Technologies Detail */}
            <div className="space-y-3">
              <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#F97316]" />
                <span>Technology Implementation</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.technologies.map((t, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-xs">
                    <span className="font-bold text-gray-900 block">{t.name}</span>
                    <span className="text-gray-500 font-medium">{t.role}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <div className="space-y-3">
              <h3 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#F97316]" />
                <span>Key Features</span>
              </h3>
              <ul className="grid grid-cols-1 gap-2">
                {project.keyFeatures.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Impact */}
            <div className="space-y-3 p-4 rounded-2xl bg-orange-50/40 border border-orange-100">
              <h3 className="text-sm font-extrabold text-[#F97316] uppercase tracking-wider flex items-center gap-2">
                <Target className="w-4 h-4 text-[#F97316]" />
                <span>Measurable Impact</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.impact.map((imp, idx) => (
                  <div key={idx} className="p-3 bg-white rounded-xl border border-orange-200/60 text-xs text-gray-800 font-semibold shadow-2xs">
                    {imp}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
