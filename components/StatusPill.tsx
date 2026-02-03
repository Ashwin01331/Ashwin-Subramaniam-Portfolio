import React from 'react';

interface StatusPillProps {
  icon?: React.ReactNode;
  text: string;
  dotColor?: string;
  variant?: 'light' | 'dark';
}

export const StatusPill: React.FC<StatusPillProps> = ({ icon, text, dotColor, variant = 'light' }) => {
  const isDark = variant === 'dark';
  return (
    <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full transition-colors duration-300 ${
      isDark 
        ? 'bg-white/10 border border-white/20 hover:border-white/40' 
        : 'bg-white border border-[#E5E5E5] hover:border-nikeBlack'
    }`}>
      {dotColor && (
        <span className="relative flex h-2.5 w-2.5">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dotColor}`}></span>
          <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${dotColor}`}></span>
        </span>
      )}
      {icon && <span className={isDark ? 'text-white' : 'text-nikeBlack'}>{icon}</span>}
      <span className={`text-xs font-bold uppercase tracking-wide ${isDark ? 'text-white' : 'text-nikeBlack'}`}>{text}</span>
    </div>
  );
};