import React from 'react';
import { motion } from 'motion/react';
import { EXPERIENCES } from '../data/portfolioData';
import { Briefcase, Building2, Wrench, Target } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAFAFA]">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-[#F97316] text-xs font-semibold uppercase tracking-wider border border-orange-200/60"
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Work & Simulations</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight"
          >
            Experience
          </motion.h2>
        </div>

        {/* Experience Cards - Concise layout showing Role, Organization, Tools Used, Key Outcome */}
        <div className="space-y-6">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.12 }}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-200/90 hover:border-[#F97316] hover:shadow-lg transition-all space-y-5 relative overflow-hidden"
            >
              {/* Subtle Card Accent Top Border */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F97316] to-amber-500" />

              {/* Role & Organization */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-gray-100">
                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
                    <Building2 className="w-4 h-4 text-[#F97316]" />
                    <span>{exp.company}</span>
                    <span className="text-gray-300">•</span>
                    <span className="text-xs text-gray-400 font-semibold">{exp.period}</span>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full bg-orange-50 text-[#F97316] font-bold text-xs border border-orange-200/60 w-fit self-start sm:self-auto">
                  {exp.badge}
                </span>
              </div>

              {/* Tools Used */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-gray-400 uppercase tracking-wider">
                  <Wrench className="w-3.5 h-3.5 text-[#F97316]" />
                  <span>Tools Used</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {exp.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded-lg bg-gray-100 text-gray-800 text-xs font-bold"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Outcome */}
              <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-100 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-black text-[#F97316] uppercase tracking-wider">
                  <Target className="w-3.5 h-3.5" />
                  <span>Key Outcome</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-800 font-semibold leading-relaxed">
                  {exp.keyOutcome}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
