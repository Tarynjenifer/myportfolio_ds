import React from 'react';
import { motion } from 'motion/react';
import {
  GraduationCap,
  BookOpen,
  Code2,
  BarChart3,
  BrainCircuit,
  Layout,
  Database,
  ArrowDown
} from 'lucide-react';

const STAGES = [
  { id: 1, title: "School", icon: GraduationCap },
  { id: 2, title: "Computer Science", icon: BookOpen },
  { id: 3, title: "Coding", icon: Code2 },
  { id: 4, title: "Data Analytics", icon: BarChart3 },
  { id: 5, title: "Machine Learning", icon: BrainCircuit },
  { id: 6, title: "Building Applications", icon: Layout },
  { id: 7, title: "Data Engineering", icon: Database }
];

export const Journey: React.FC = () => {
  return (
    <section id="journey" className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-gray-100">
      <div className="max-w-3xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-[#F97316] text-xs font-semibold uppercase tracking-wider border border-orange-200/60"
          >
            Evolution & Progression
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight"
          >
            My Journey
          </motion.h2>
        </div>

        {/* Animated Timeline */}
        <div className="relative py-4">
          {/* Central Connecting Line */}
          <div className="absolute left-1/2 top-6 bottom-6 -translate-x-1/2 w-0.5 bg-gradient-to-b from-orange-200 via-[#F97316] to-amber-500 opacity-50" />

          <div className="space-y-8 relative">
            {STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="relative flex items-center justify-between"
                >
                  {/* Left Box (even steps) */}
                  <div className="w-5/12 text-right pr-6 sm:pr-8">
                    {isEven && (
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="inline-block bg-[#FAFAFA] hover:bg-white px-4 py-3 rounded-2xl border border-gray-200/80 hover:border-[#F97316] hover:shadow-md transition-all"
                      >
                        <h3 className="text-sm sm:text-base font-extrabold text-gray-900">
                          {stage.title}
                        </h3>
                      </motion.div>
                    )}
                  </div>

                  {/* Central Node Badge */}
                  <div className="z-10 w-11 h-11 rounded-2xl bg-white border-2 border-[#F97316] shadow-md flex items-center justify-center shrink-0 hover:scale-110 transition-transform cursor-default">
                    <Icon className="w-5 h-5 text-[#F97316]" />
                  </div>

                  {/* Right Box (odd steps) */}
                  <div className="w-5/12 text-left pl-6 sm:pl-8">
                    {!isEven && (
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="inline-block bg-[#FAFAFA] hover:bg-white px-4 py-3 rounded-2xl border border-gray-200/80 hover:border-[#F97316] hover:shadow-md transition-all"
                      >
                        <h3 className="text-sm sm:text-base font-extrabold text-gray-900">
                          {stage.title}
                        </h3>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
