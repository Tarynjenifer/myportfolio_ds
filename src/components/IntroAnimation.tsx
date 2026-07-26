import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface IntroAnimationProps {
  onComplete: () => void;
}

const WORDS = [
  { text: "Data", subtitle: "Raw signals & structures" },
  { text: "Insights", subtitle: "Patterns & analytics" },
  { text: "Applications", subtitle: "Full-stack AI tools" },
  { text: "Impact", subtitle: "Measurable decisions" }
];

export const IntroAnimation: React.FC<IntroAnimationProps> = ({ onComplete }) => {
  const [index, setIndex] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Sequence through 4 words over 1.6s total (400ms each)
    const interval = setInterval(() => {
      setIndex((prev) => {
        if (prev < WORDS.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          return prev;
        }
      });
    }, 400);

    // Fade out screen at 1.7s
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 1700);

    // Call onComplete at 2.0s
    const endTimer = setTimeout(() => {
      onComplete();
    }, 2000);

    return () => {
      clearInterval(interval);
      clearTimeout(fadeTimer);
      clearTimeout(endTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isFadingOut ? 0 : 1 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 bg-[#FAFAFA] text-gray-900 flex flex-col items-center justify-center pointer-events-none select-none px-4"
    >
      {/* Background Subtle Gradient Glow */}
      <div className="absolute w-[400px] h-[400px] bg-gradient-to-tr from-orange-200/30 via-amber-100/20 to-transparent blur-3xl rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center space-y-4">
        {/* Animated Sequence Word */}
        <div className="h-20 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ y: 25, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -25, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-6xl font-black tracking-tight"
            >
              {WORDS[index].text === "Impact" ? (
                <span className="text-[#F97316]">{WORDS[index].text}</span>
              ) : (
                <span className="text-gray-900">{WORDS[index].text}</span>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Minimal Stepper dots */}
        <div className="flex items-center gap-2 pt-2">
          {WORDS.map((_, i) => (
            <motion.div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index
                  ? 'w-8 bg-[#F97316]'
                  : i < index
                  ? 'w-2 bg-gray-400'
                  : 'w-2 bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};
