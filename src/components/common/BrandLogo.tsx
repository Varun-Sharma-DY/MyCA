import React from 'react';

/** The full raster logo in /public (kept for documents and external use). */
export const BRAND_LOGO_SRC = '/MyCA%20logo.jpg';

interface BrandLogoProps {
  size?: number;
  /** Rounding / border / shadow classes for this placement. */
  className?: string;
  /** 'ink' = navy tile with a white mark (default); 'light' = white tile with a navy mark. */
  tone?: 'ink' | 'light';
}

/**
 * MyCA mark: the triangular "A" from the wordmark with its teal signal dot,
 * drawn as crisp SVG so it stays sharp at every size and on glass.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 32, className = 'rounded-xl', tone = 'ink' }) => {
  const ink = tone === 'ink';
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${className}`}
      style={{
        width: size,
        height: size,
        background: ink
          ? 'linear-gradient(150deg, oklch(0.36 0.1 262) 0%, oklch(0.26 0.08 263) 60%, oklch(0.22 0.065 264) 100%)'
          : 'linear-gradient(150deg, #ffffff, oklch(0.95 0.015 262))',
        boxShadow: ink
          ? 'inset 0 1px 0 rgb(255 255 255 / 0.22), inset 0 -1px 0 rgb(0 0 0 / 0.25), 0 4px 12px -4px rgb(10 20 60 / 0.5)'
          : 'inset 0 1px 0 #fff, 0 0 0 1px rgb(30 48 110 / 0.12), 0 4px 12px -6px rgb(10 20 60 / 0.35)'
      }}
      role="img"
      aria-label="MyCA"
    >
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M11.2 2.6 L22 21.4 H2 Z M11.2 10.4 L6.9 18 H15.5 Z"
          fill={ink ? '#ffffff' : 'oklch(0.3 0.094 263)'}
        />
        <circle cx="20.2" cy="4.2" r="2.6" fill="oklch(0.66 0.13 178)" />
      </svg>
    </span>
  );
};

/** Mark plus the MyCA wordmark, for headers. */
export const BrandWordmark: React.FC<{ size?: number; tone?: 'on-dark' | 'on-light'; subtitle?: string }> = ({ size = 32, tone = 'on-dark', subtitle }) => (
  <span className="inline-flex items-center gap-2.5">
    <BrandLogo size={size} />
    <span className="leading-tight">
      <span className={`block font-display text-lg font-semibold tracking-tight ${tone === 'on-dark' ? 'text-white' : 'text-slate-900'}`}>MyCA</span>
      {subtitle && <span className={`block text-[11px] font-medium ${tone === 'on-dark' ? 'text-slate-400' : 'text-slate-500'}`}>{subtitle}</span>}
    </span>
  </span>
);
