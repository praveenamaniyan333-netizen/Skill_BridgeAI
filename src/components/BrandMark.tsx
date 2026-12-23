import React from 'react';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  subtitle?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ size = 'md', showText = true, subtitle }) => {
  const iconDim = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const titleSize = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-[15px]';

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`${iconDim} relative flex shrink-0 items-center justify-center rounded-lg border border-sky-400/30 bg-gradient-to-br from-navy-800 to-navy-950 shadow-inner`}
      >
        <svg viewBox="0 0 28 28" className="h-[62%] w-[62%]" fill="none" aria-hidden="true">
          <path
            d="M5 18.5L11.5 9.5L16.5 16L23 8.5"
            stroke="#38bdf8"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="5" cy="18.5" r="2.2" fill="#e0f2fe" />
          <circle cx="11.5" cy="9.5" r="2.2" fill="#38bdf8" />
          <circle cx="16.5" cy="16" r="2.2" fill="#7dd3fc" />
          <circle cx="23" cy="8.5" r="2.2" fill="#10b981" />
          <path
            d="M5 22.5H23"
            stroke="rgba(184,209,235,0.28)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`font-display font-bold tracking-tight text-white ${titleSize}`}>
            SkillBridge <span className="font-semibold text-sky-400">AI</span>
          </span>
          {subtitle ? (
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-steel-300">
              {subtitle}
            </span>
          ) : null}
        </div>
      )}
    </div>
  );
};
