import React from 'react';
import { AccountingProviderId } from '../../types/integrations';

interface AccountingPlatformLogoProps {
  provider: AccountingProviderId;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const AccountingPlatformLogo: React.FC<AccountingPlatformLogoProps> = ({
  provider,
  size = 'md',
  className = ''
}) => {
  const sizeClasses = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-13 h-13 text-base'
  };

  switch (provider) {
    case 'tally':
      return (
        <div 
          className={`theme-fixed ${sizeClasses[size]} rounded-xl bg-gradient-to-br from-[#003e6d] to-[#005a9c] flex items-center justify-center font-bold text-white shadow-xs border border-blue-900/20 shrink-0 ${className}`}
          title="TallyPrime"
        >
          <div className="flex flex-col items-center leading-none">
            <span className="font-extrabold tracking-tighter text-[11px] sm:text-[13px] text-amber-300">T</span>
            <span className="text-[7px] tracking-widest font-mono text-cyan-200 uppercase -mt-0.5">Prime</span>
          </div>
        </div>
      );

    case 'zoho':
      return (
        <div 
          className={`theme-fixed ${sizeClasses[size]} rounded-xl bg-gradient-to-br from-[#e42528] to-[#c71e22] flex items-center justify-center font-bold text-white shadow-xs border border-red-800/20 shrink-0 ${className}`}
          title="Zoho Books"
        >
          <div className="flex flex-col items-center leading-none">
            <span className="font-extrabold tracking-tighter text-[12px] sm:text-[14px]">Z</span>
            <span className="text-[6px] tracking-tight font-mono text-red-100 uppercase">Books</span>
          </div>
        </div>
      );

    case 'quickbooks':
      return (
        <div 
          className={`theme-fixed ${sizeClasses[size]} rounded-xl bg-gradient-to-br from-[#2ca01c] to-[#1f7b13] flex items-center justify-center font-bold text-white shadow-xs border border-green-800/20 shrink-0 ${className}`}
          title="Intuit QuickBooks"
        >
          <span className="font-black tracking-tight text-[11px] sm:text-[13px]">qb</span>
        </div>
      );

    case 'busy':
      return (
        <div 
          className={`theme-fixed ${sizeClasses[size]} rounded-xl bg-gradient-to-br from-[#f37021] to-[#cf550c] flex items-center justify-center font-bold text-white shadow-xs border border-orange-800/20 shrink-0 ${className}`}
          title="Busy Accounting"
        >
          <span className="font-black text-[12px] sm:text-[14px]">B</span>
        </div>
      );

    case 'marg':
      return (
        <div 
          className={`theme-fixed ${sizeClasses[size]} rounded-xl bg-gradient-to-br from-[#1a5276] to-[#12364e] flex items-center justify-center font-bold text-white shadow-xs border border-slate-700/20 shrink-0 ${className}`}
          title="Marg ERP"
        >
          <span className="font-black text-[12px] sm:text-[14px]">M</span>
        </div>
      );

    default:
      return (
        <div 
          className={`${sizeClasses[size]} rounded-xl bg-slate-800 flex items-center justify-center font-bold text-white shadow-xs shrink-0 ${className}`}
        >
          <span>ACC</span>
        </div>
      );
  }
};
