import React from 'react';
import { motion } from 'motion/react';
import { FULL_RESUME_CONTENT, PERSONAL_INFO } from '../data/portfolioData';
import { FileText, Download, Eye, CheckCircle2, Sparkles, GraduationCap, Briefcase, Award } from 'lucide-react';

interface ResumeSectionProps {
  onOpenResume: () => void;
}

export const ResumeSection: React.FC<ResumeSectionProps> = ({ onOpenResume }) => {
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

  return (
    <section id="resume" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAFAFA]">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-[#F97316] text-xs font-semibold uppercase tracking-wider border border-orange-200/60"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Recruiter Document</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight"
          >
            Curriculum Vitae / Resume
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-gray-600 max-w-lg mx-auto"
          >
            View the full structured resume directly in the browser without navigating away.
          </motion.p>
        </div>

        {/* Resume Preview Box */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-xl space-y-8 relative overflow-hidden"
        >
          {/* Subtle Top Accent */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#F97316] to-amber-500" />

          {/* Action Bar Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-gray-100">
            <div>
              <h3 className="text-xl font-extrabold text-gray-900">
                Taryn P — Resume Overview
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Bachelor of Engineering in CS (8.81 CGPA) • Coimbatore, India
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenResume}
                id="resume-section-view-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#F97316] hover:bg-[#ea580c] active:scale-[0.98] transition-all shadow-sm cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>View Full Resume</span>
              </button>

              <button
                onClick={handleDownload}
                id="resume-section-download-btn"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-800 bg-gray-100 hover:bg-gray-200 active:scale-[0.98] transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#F97316]" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

          {/* Mini Preview Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            
            {/* Education Highlight */}
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
              <div className="flex items-center gap-2 text-gray-900 font-bold">
                <GraduationCap className="w-4 h-4 text-[#F97316]" />
                <span>Education</span>
              </div>
              <p className="font-extrabold text-gray-900">B.E. Computer Science</p>
              <p className="text-gray-600">CGPA: <strong className="text-[#F97316]">8.81 / 10.0</strong></p>
              <p className="text-gray-400 text-[11px]">2021 – 2025</p>
            </div>

            {/* Experience Highlight */}
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
              <div className="flex items-center gap-2 text-gray-900 font-bold">
                <Briefcase className="w-4 h-4 text-[#F97316]" />
                <span>Key Experience</span>
              </div>
              <p className="font-extrabold text-gray-900">Deloitte Job Simulation</p>
              <p className="text-gray-600">Code Alpha Data Analyst Intern</p>
              <p className="text-gray-400 text-[11px]">Python, SQL, Tableau, Power BI</p>
            </div>

            {/* Core Competencies */}
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-2">
              <div className="flex items-center gap-2 text-gray-900 font-bold">
                <Award className="w-4 h-4 text-[#F97316]" />
                <span>Core Competencies</span>
              </div>
              <p className="text-gray-700 leading-relaxed font-medium">
                Data Wrangling, RAG AI Systems, SQL Optimization, Power BI Dashboards, React Applications.
              </p>
            </div>

          </div>

          {/* Embedded Resume Preview Mock */}
          <div className="p-6 rounded-2xl border border-gray-200 bg-[#FAFAFA] space-y-3">
            <div className="flex items-center justify-between text-xs text-gray-400 border-b border-gray-200/60 pb-2">
              <span>DOCUMENT PREVIEW</span>
              <span className="text-[#F97316] font-semibold">1-Page Recruiter Standard</span>
            </div>

            <div className="space-y-2 text-gray-800 text-xs sm:text-sm">
              <p className="font-bold text-gray-900">Summary:</p>
              <p className="text-gray-600 text-xs leading-relaxed">
                {FULL_RESUME_CONTENT.summary}
              </p>
            </div>

            <div className="pt-2 flex justify-center">
              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 text-xs font-bold text-[#F97316] hover:underline cursor-pointer"
              >
                <span>Click here to launch full interactive modal preview →</span>
              </button>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
