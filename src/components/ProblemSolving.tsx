import React from 'react';
import { motion } from 'motion/react';
import { PROBLEM_SOLVING_STEPS } from '../data/portfolioData';
import {
  AlertCircle,
  HelpCircle,
  Search,
  Compass,
  Cpu,
  Sliders,
  CheckCircle2,
  ArrowRight,
  Brain,
  Quote
} from 'lucide-react';

export const ProblemSolving: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'AlertCircle':
        return <AlertCircle className="w-5 h-5 text-[#F97316]" />;
      case 'HelpCircle':
        return <HelpCircle className="w-5 h-5 text-[#F97316]" />;
      case 'Search':
        return <Search className="w-5 h-5 text-[#F97316]" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-[#F97316]" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-[#F97316]" />;
      case 'Sliders':
        return <Sliders className="w-5 h-5 text-[#F97316]" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-5 h-5 text-[#F97316]" />;
      default:
        return <Brain className="w-5 h-5 text-[#F97316]" />;
    }
  };

  return (
    <section id="problem-solving" className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-[#F97316] text-xs font-semibold uppercase tracking-wider border border-orange-200/60"
          >
            <Brain className="w-3.5 h-3.5" />
            <span>Problem-Solving Methodology</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight"
          >
            How I Solve Problems
          </motion.h2>

          {/* Statement required by prompt */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-5 rounded-2xl bg-[#FAFAFA] border border-orange-200/60 max-w-2xl mx-auto relative text-center shadow-2xs"
          >
            <Quote className="w-6 h-6 text-[#F97316]/30 absolute top-3 left-4" />
            <p className="text-base sm:text-lg font-bold text-gray-900 tracking-tight px-4">
              "I don't start with code. I start with understanding the problem."
            </p>
          </motion.div>
        </div>

        {/* Visual Scroll-Triggered Sequence Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3.5 relative">
          {PROBLEM_SOLVING_STEPS.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="bg-[#FAFAFA] hover:bg-white p-4 sm:p-4 rounded-2xl border border-gray-200/90 hover:border-[#F97316] hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-3 relative group"
            >
              {/* Step Badge */}
              <div className="flex items-center justify-between">
                <span className="w-7 h-7 rounded-lg bg-white border border-gray-200 text-gray-900 font-extrabold text-xs flex items-center justify-center group-hover:bg-[#F97316] group-hover:text-white group-hover:border-[#F97316] transition-colors">
                  0{step.step}
                </span>

                <div className="p-2 rounded-xl bg-orange-50 border border-orange-100 group-hover:scale-110 transition-transform">
                  {getIcon(step.iconName)}
                </div>
              </div>

              {/* Title & Action */}
              <div className="space-y-1 pt-1">
                <h3 className="text-sm sm:text-base font-extrabold text-gray-900 group-hover:text-[#F97316] transition-colors">
                  {step.title}
                </h3>
                <p className="text-[11px] font-bold text-[#F97316]">
                  {step.action}
                </p>
              </div>

              {/* Details */}
              <p className="text-[11px] text-gray-600 leading-relaxed pt-1 border-t border-gray-100">
                {step.details}
              </p>

              {/* Arrow linking to next step (desktop) */}
              {idx < PROBLEM_SOLVING_STEPS.length - 1 && (
                <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-white border border-gray-200 text-gray-400 items-center justify-center shadow-2xs">
                  <ArrowRight className="w-3 h-3 text-[#F97316]" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
