import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-nikeBlack py-8 md:py-10 px-4 sm:px-6 text-white pb-[calc(2rem+env(safe-area-inset-bottom))] md:pb-10">
      <div className="max-w-7xl mx-auto text-center text-xs text-gray-500 font-bold uppercase tracking-widest">
        © {new Date().getFullYear()} Ashwin Subramaniam. All rights reserved.
        <p className="text-gray-500/80 mt-4 font-normal normal-case tracking-normal">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs">
            Built with 🧡 by WizhyAi 🇲🇾
          </span>
        </p>
      </div>
    </footer>
  );
};