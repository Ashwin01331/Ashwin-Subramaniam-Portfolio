import React from 'react';
import { Mail, Linkedin, ArrowRight } from 'lucide-react';
import { StatusPill } from './StatusPill';
import { TubesBackground } from './TubesBackground';
import { RESUME_DATA } from '../constants';

export const CollaborationSection: React.FC = () => {
  return (
    <TubesBackground
      className="py-20 sm:py-28 md:py-32 min-h-[500px] sm:min-h-[550px]"
      enableClickInteraction={true}
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center h-full min-h-[500px] sm:min-h-[550px] px-4 sm:px-6">
        {/* Status pill */}
        <div className="mb-8">
          <StatusPill
            text="Open to work"
            dotColor="bg-green-500"
            variant="dark"
          />
        </div>

        {/* Heading */}
        <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tighter leading-[0.95] mb-6">
          <span className="text-white">Ready to</span>
          <br />
          <span className="text-nikeGray">Collaborate?</span>
        </h2>

        {/* Description */}
        <p className="text-base sm:text-lg text-gray-300 max-w-xl mx-auto mb-10 md:mb-12 leading-relaxed">
          Bridging project orchestration and cybersecurity expertise. Available for freelance and full-time roles.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto justify-center">
          <a
            href={`mailto:${RESUME_DATA.email}`}
            className="group flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-white text-nikeBlack rounded-full font-heading font-bold uppercase tracking-wider text-sm hover:bg-nikeLightGray transition-all duration-300 w-full sm:w-auto min-h-[44px] touch-manipulation shadow-lg"
          >
            <Mail size={18} className="shrink-0" />
            Email Me
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform shrink-0" />
          </a>
          <a
            href={RESUME_DATA.linkedin}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-nikeGray/80 hover:bg-nikeGray text-white rounded-full font-heading font-bold uppercase tracking-wider text-sm transition-all duration-300 w-full sm:w-auto min-h-[44px] touch-manipulation border border-white/10"
          >
            <Linkedin size={18} className="shrink-0" />
            LinkedIn
          </a>
        </div>
      </div>
    </TubesBackground>
  );
};
