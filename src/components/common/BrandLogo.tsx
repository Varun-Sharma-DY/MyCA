import React from 'react';

/** The brand logo in /public. Replace that file (keeping the name) to update the logo everywhere. */
export const BRAND_LOGO_SRC = '/MyCA%20logo.jpg';

interface BrandLogoProps {
  size?: number;
  /** Rounding / border / shadow classes for this placement. */
  className?: string;
}

/**
 * Renders the brand logo image on a white tile (the logo artwork has a white
 * background). Falls back to the "CA" initials badge if the image can't load.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 32, className = 'rounded-lg shadow-xs' }) => {
  const [logoFailed, setLogoFailed] = React.useState(false);

  return (
    <div
      className={`flex items-center justify-center overflow-hidden shrink-0 font-bold text-white ${
        logoFailed ? 'bg-indigo-600' : 'bg-white'
      } ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      {logoFailed ? (
        'CA'
      ) : (
        <img
          src={BRAND_LOGO_SRC}
          alt="MyCA logo"
          className="w-full h-full object-contain scale-125"
          onError={() => setLogoFailed(true)}
        />
      )}
    </div>
  );
};
