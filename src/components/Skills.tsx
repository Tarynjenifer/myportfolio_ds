import React from 'react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Code, Database, Cpu, LayoutGrid, Sparkles } from 'lucide-react';

export const Skills: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Languages':
        return <Code className="w-4 h-4 text-[#F97316]" />;
      case 'Data':
        return <Database className="w-4 h-4 text-[#F97316]" />;
      case 'AI & ML':
        return <Cpu className="w-4 h-4 text-[#F97316]" />;
      case 'Development':
        return <LayoutGrid className="w-4 h-4 text-[#F97316]" />;
      default:
        return <Sparkles className="w-4 h-4 text-[#F97316]" />;
    }
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-gray-100">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-[#F97316] text-xs font-semibold uppercase tracking-wider border border-orange-200/60"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight"
          >
            Skill Set & Stack
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-gray-600 max-w-lg mx-auto"
          >
            Core toolset grouped by functional domain. Zero vanity progress bars — just concrete production tools.
          </motion.p>
        </div>

        {/* Categorized Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-[#FAFAFA] hover:bg-white p-6 rounded-3xl border border-gray-200/90 hover:border-orange-200 hover:shadow-lg transition-all space-y-4 group"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between pb-3 border-b border-gray-200/80">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-orange-50 border border-orange-100 group-hover:scale-105 transition-transform">
                    {getCategoryIcon(cat.category)}
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-[#F97316] transition-colors">
                      {cat.category}
                    </h3>
                  </div>
                </div>
                <span className="text-xs font-bold text-gray-400 bg-white px-2.5 py-1 rounded-full border border-gray-100">
                  {cat.skills.length} Tools
                </span>
              </div>

              <p className="text-xs text-gray-500 font-medium">
                {cat.description}
              </p>

              {/* Badges Container */}
              <div className="flex flex-wrap gap-2 pt-2">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-gray-200/80 hover:border-[#F97316] hover:bg-orange-50/50 transition-all shadow-2xs group/badge"
                  >
                    <span className="text-xs sm:text-sm font-bold text-gray-900 group-hover/badge:text-[#F97316] transition-colors">
                      {skill.name}
                    </span>
                    {skill.tag && (
                      <span className="text-[10px] font-semibold text-gray-400 bg-gray-100 group-hover/badge:bg-orange-100 group-hover/badge:text-[#F97316] px-1.5 py-0.5 rounded-md transition-colors">
                        {skill.tag}
                      </span>
                    )}
                  </div>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
