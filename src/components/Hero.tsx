import { ArrowDownRight, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/profile';

interface HeroProps {
  onExploreWork: () => void;
}

export function Hero({ onExploreWork }: HeroProps) {
  return (
    <section id="home" className="pt-8 sm:pt-12 lg:pt-14 pb-14 lg:pb-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Oversized Swiss Typographic Name */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="font-display font-extrabold tracking-[-0.04em] leading-[0.94] text-[#080808] text-[clamp(2.8rem,8.8vw,7.75rem)] text-balance">
            {PROFILE.fullName}
          </h1>
        </motion.div>

        {/* Three-Column Metadata Strip inspired by Reference */}
        <div className="mt-8 lg:mt-10 pt-5 border-t border-[#E6E6E6] grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 text-xs sm:text-sm">
          <div>
            <span className="block font-mono text-[11px] text-[#858585]">Location</span>
            <span className="mt-1 block font-medium text-[#080808]">{PROFILE.location}</span>
          </div>
          <div className="sm:text-center">
            <span className="block font-mono text-[11px] text-[#858585]">Specialization</span>
            <span className="mt-1 block font-medium text-[#080808]">{PROFILE.expertise}</span>
          </div>
          <div className="sm:text-right">
            <span className="block font-mono text-[11px] text-[#858585]">Availability</span>
            <span className="mt-1 block font-medium text-[#315EFF]">{PROFILE.availability}</span>
          </div>
        </div>

        {/* Editorial Identity & Introduction Statement */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 lg:mt-16 max-w-4xl mx-auto text-center"
        >
          <p className="font-mono text-xs sm:text-sm text-[#858585] tracking-tight">
            {PROFILE.roleLine}
          </p>
          <p className="mt-4 font-display font-semibold text-[#080808] text-[clamp(1.5rem,3.3vw,2.65rem)] leading-[1.18] tracking-[-0.025em] text-balance">
            {PROFILE.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onExploreWork}
              className="inline-flex items-center gap-2 bg-[#080808] text-white text-sm font-medium px-6 py-3 hover:bg-[#315EFF] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315EFF]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={PROFILE.cvDownloadUrl}
              download="Istiak_Ahmed_Alin_CV.pdf"
              className="inline-flex items-center gap-2 bg-white text-[#080808] border border-[#E6E6E6] hover:border-[#080808] text-sm font-medium px-6 py-3 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315EFF]"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
