import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#03060f] border-t border-amber-500/20 py-4 px-4 mt-6">
      <div className="max-w-[1920px] mx-auto flex flex-col items-center justify-center text-center gap-2.5">
        
        {/* Decorative Temple Mandala Border */}
        <div className="flex items-center justify-center gap-3 w-full max-w-xl text-amber-500/40">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
          <svg viewBox="0 0 40 20" className="w-8 h-4 fill-current text-amber-400/70">
            <path d="M20 2 L22 7 L18 7 Z" />
            <path d="M16 7 H24 L26 13 H14 Z" />
            <path d="M10 13 H30 L32 18 H8 Z" />
          </svg>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
        </div>

        {/* Philosophy Core Message */}
        <div className="space-y-1">
          <p className="font-cinzel text-xs sm:text-sm font-bold tracking-widest text-amber-200 uppercase">
            WE DON&rsquo;T INCREASE THE TEMPLE&rsquo;S PHYSICAL CAPACITY.
          </p>
          <p className="font-cinzel text-xs sm:text-sm font-bold tracking-widest text-amber-400 uppercase">
            WE USE INTELLIGENCE TO USE EXISTING CAPACITY MORE EFFICIENTLY.
          </p>
        </div>

        {/* Tagline */}
        <p className="font-outfit text-xs text-amber-100/80 italic">
          &ldquo;Don&rsquo;t Just Manage the Queue. <span className="font-semibold text-amber-300 not-italic">Manage the Flow.</span>&rdquo;
        </p>

        {/* Disclaimer */}
        <div className="pt-2 border-t border-slate-900 w-full max-w-2xl text-[10px] text-slate-500 font-outfit">
          <p>
            Prototype concept inspired by real-world pilgrim-flow challenges. Designed for hackathon demonstration. Not affiliated with TTD or Tirumala Tirupati Devasthanams. Illustrative simulation data only.
          </p>
        </div>

      </div>
    </footer>
  );
};
