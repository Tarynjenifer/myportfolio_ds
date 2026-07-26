import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Heart, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-gray-200/80 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left branding */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#F97316] text-white flex items-center justify-center font-bold text-xs">
            T
          </div>
          <span className="text-xs font-bold text-gray-900">
            {PERSONAL_INFO.name} — Portfolio
          </span>
          <span className="text-xs text-gray-400">
            © {new Date().getFullYear()}
          </span>
        </div>

        {/* Center Tagline */}
        <div className="text-xs text-gray-500 font-medium text-center">
          Turning Data Into Decisions.
        </div>

        {/* Right Scroll Back Button */}
        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-orange-50 hover:text-[#F97316] transition-colors cursor-pointer"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>

      </div>
    </footer>
  );
};
