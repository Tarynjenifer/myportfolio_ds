import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { ArrowRight, ExternalLink, Sparkles, FolderKanban } from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-[#F97316] text-xs font-semibold uppercase tracking-wider border border-orange-200/60"
            >
              <FolderKanban className="w-3.5 h-3.5" />
              <span>Featured Work</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight"
            >
              Featured Projects
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-sm sm:text-base text-gray-600"
            >
              Real solutions engineered across Data Analytics, Machine Learning RAG pipelines, and Full-Stack web platforms.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs text-gray-400 font-medium hidden md:block"
          >
            Click any project card to view technical deep-dive
          </motion.div>
        </div>

        {/* 3 Large Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelectedProject(project)}
              className="bg-white rounded-3xl border border-gray-200/90 hover:border-orange-300 hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col group relative"
            >
              {/* Card Banner Image */}
              <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-gray-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-gray-900 font-extrabold text-[11px] shadow-sm">
                    0{idx + 1}
                  </span>
                </div>

                <div className="absolute top-4 right-4">
                  <span className="px-2.5 py-1 rounded-lg bg-gray-900/80 backdrop-blur-md text-white text-[11px] font-semibold border border-white/20">
                    {project.category}
                  </span>
                </div>

                {/* Title inside Banner */}
                <div className="absolute bottom-4 left-5 right-5 text-white space-y-1">
                  <h3 className="text-xl font-extrabold tracking-tight group-hover:text-orange-200 transition-colors">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                
                {/* One liner */}
                <p className="text-xs sm:text-sm text-gray-600 line-clamp-3 leading-relaxed">
                  {project.oneLiner}
                </p>

                {/* Tech Stack Badges */}
                <div className="space-y-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-gray-100 text-gray-700 text-[11px] font-semibold group-hover:bg-orange-50 group-hover:text-[#F97316] transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Click trigger CTA */}
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#F97316] group-hover:translate-x-1 transition-transform">
                    <span>View Problem, Solution & Impact</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
