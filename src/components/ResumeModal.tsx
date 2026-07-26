import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FULL_RESUME_CONTENT } from '../data/portfolioData';
import { X, Download, Printer, FileText, CheckCircle2, GraduationCap, Briefcase, Award, FolderKanban, Mail, MapPin, Linkedin, Github } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const resumeText = `
TARYN P - RESUME
Data Analyst & AI Builder
Email: ${FULL_RESUME_CONTENT.header.email}
Location: ${FULL_RESUME_CONTENT.header.location}
CGPA: ${FULL_RESUME_CONTENT.header.cgpa}

SUMMARY
${FULL_RESUME_CONTENT.summary}

EDUCATION
${FULL_RESUME_CONTENT.education[0].degree}
${FULL_RESUME_CONTENT.education[0].institution} | ${FULL_RESUME_CONTENT.education[0].period} | ${FULL_RESUME_CONTENT.education[0].gpa}

SKILLS
Languages: ${FULL_RESUME_CONTENT.skills.languages.join(', ')}
Data: ${FULL_RESUME_CONTENT.skills.data.join(', ')}
AI & ML: ${FULL_RESUME_CONTENT.skills.aiml.join(', ')}
Development: ${FULL_RESUME_CONTENT.skills.dev.join(', ')}

EXPERIENCE
${FULL_RESUME_CONTENT.experience.map(e => `${e.role} at ${e.company} (${e.period})\n` + e.points.map(p => ` - ${p}`).join('\n')).join('\n\n')}

PROJECTS
${FULL_RESUME_CONTENT.projects.map(p => `${p.title} (${p.tech})\n` + p.points.map(pt => ` - ${pt}`).join('\n')).join('\n\n')}
`;

    const blob = new Blob([resumeText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Taryn_P_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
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
          ref={modalRef}
          id="resume-modal-window"
          className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl z-10 border border-gray-200 overflow-hidden my-6 max-h-[92vh] flex flex-col"
        >
          {/* Top Bar Controls */}
          <div className="p-4 sm:p-5 bg-gray-900 text-white flex items-center justify-between border-b border-gray-800 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#F97316] text-white flex items-center justify-center font-bold text-sm">
                TP
              </div>
              <div>
                <h3 className="font-bold text-sm text-white leading-none">Taryn P — Official Resume</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Interactive Document Viewer</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-gray-800 hover:bg-gray-700 text-gray-200 transition-colors cursor-pointer"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5 text-[#F97316]" />
                <span>Print / PDF</span>
              </button>

              <button
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#F97316] hover:bg-[#ea580c] text-white transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Resume Printable Canvas */}
          <div
            id="printable-resume"
            className="p-6 sm:p-10 space-y-8 overflow-y-auto custom-scrollbar bg-white text-gray-900 text-xs sm:text-sm font-sans"
          >
            {/* Header */}
            <div className="border-b-2 border-gray-900 pb-6 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight uppercase">
                    {FULL_RESUME_CONTENT.header.name}
                  </h1>
                  <p className="text-base font-bold text-[#F97316]">
                    {FULL_RESUME_CONTENT.header.title}
                  </p>
                </div>
                <div className="text-right text-xs space-y-1 font-medium text-gray-600">
                  <p className="flex items-center sm:justify-end gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#F97316]" />
                    <span>{FULL_RESUME_CONTENT.header.email}</span>
                  </p>
                  <p className="flex items-center sm:justify-end gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#F97316]" />
                    <span>{FULL_RESUME_CONTENT.header.location}</span>
                  </p>
                  <p className="text-gray-900 font-bold">
                    CGPA: {FULL_RESUME_CONTENT.header.cgpa}
                  </p>
                </div>
              </div>

              {/* Summary */}
              <p className="text-xs text-gray-700 leading-relaxed font-normal pt-2">
                {FULL_RESUME_CONTENT.summary}
              </p>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h2 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider border-b border-gray-200 pb-1 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#F97316]" />
                <span>Education</span>
              </h2>
              {FULL_RESUME_CONTENT.education.map((edu, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs">
                  <div>
                    <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                    <p className="text-gray-600">{edu.institution}, {edu.location}</p>
                    <p className="text-[11px] text-gray-500 mt-1">
                      <span className="font-semibold">Coursework:</span> {edu.coursework}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-bold text-[#F97316]">{edu.gpa}</span>
                    <p className="text-gray-500 text-[11px]">{edu.period}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Experience */}
            <div className="space-y-4">
              <h2 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider border-b border-gray-200 pb-1 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#F97316]" />
                <span>Experience & Simulations</span>
              </h2>
              {FULL_RESUME_CONTENT.experience.map((exp, idx) => (
                <div key={idx} className="space-y-1 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between font-bold text-gray-900">
                    <span>{exp.role} — <span className="text-[#F97316]">{exp.company}</span></span>
                    <span className="text-gray-500 text-[11px] font-normal">{exp.period} ({exp.location})</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-gray-700 pl-1">
                    {exp.points.map((pt, pIdx) => (
                      <li key={pIdx} className="leading-relaxed">{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Featured Projects */}
            <div className="space-y-4">
              <h2 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider border-b border-gray-200 pb-1 flex items-center gap-2">
                <FolderKanban className="w-4 h-4 text-[#F97316]" />
                <span>Key Projects</span>
              </h2>
              {FULL_RESUME_CONTENT.projects.map((proj, idx) => (
                <div key={idx} className="space-y-1 text-xs">
                  <div className="flex items-baseline justify-between font-bold text-gray-900">
                    <span>{proj.title}</span>
                    <span className="text-[11px] font-medium text-[#F97316]">{proj.tech}</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-gray-700 pl-1">
                    {proj.points.map((pt, pIdx) => (
                      <li key={pIdx} className="leading-relaxed">{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Skills Summary Grid */}
            <div className="space-y-3">
              <h2 className="text-sm font-extrabold text-gray-900 uppercase tracking-wider border-b border-gray-200 pb-1 flex items-center gap-2">
                <Award className="w-4 h-4 text-[#F97316]" />
                <span>Technical Skills</span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-200/80">
                  <span className="font-bold text-gray-900 block mb-1">Languages</span>
                  <p className="text-gray-600 text-[11px]">{FULL_RESUME_CONTENT.skills.languages.join(', ')}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-200/80">
                  <span className="font-bold text-gray-900 block mb-1">Data Tools</span>
                  <p className="text-gray-600 text-[11px]">{FULL_RESUME_CONTENT.skills.data.join(', ')}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-200/80">
                  <span className="font-bold text-gray-900 block mb-1">AI & ML</span>
                  <p className="text-gray-600 text-[11px]">{FULL_RESUME_CONTENT.skills.aiml.join(', ')}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-200/80">
                  <span className="font-bold text-gray-900 block mb-1">Development</span>
                  <p className="text-gray-600 text-[11px]">{FULL_RESUME_CONTENT.skills.dev.join(', ')}</p>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
