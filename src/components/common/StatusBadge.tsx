import React from 'react';
import { AlertCircle, Clock, CheckCircle2, Calendar, FileQuestion, MinusCircle } from 'lucide-react';
import { ComplianceStatus } from '../../types';

interface StatusBadgeProps {
  status: ComplianceStatus;
  size?: 'sm' | 'md';
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md', className = '' }) => {
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs font-medium';
  const iconSize = size === 'sm' ? 12 : 14;

  switch (status) {
    case 'OVERDUE':
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200/80 ${sizeClasses} ${className}`}
          role="status"
          aria-label="Status: Overdue"
        >
          <AlertCircle size={iconSize} className="shrink-0 text-rose-600" aria-hidden="true" />
          <span className="whitespace-nowrap">Overdue</span>
        </span>
      );

    case 'DUE_SOON':
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/80 ${sizeClasses} ${className}`}
          role="status"
          aria-label="Status: Due Soon"
        >
          <Clock size={iconSize} className="shrink-0 text-amber-600" aria-hidden="true" />
          <span className="whitespace-nowrap">Due Soon</span>
        </span>
      );

    case 'COMPLETED':
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 ${sizeClasses} ${className}`}
          role="status"
          aria-label="Status: Completed"
        >
          <CheckCircle2 size={iconSize} className="shrink-0 text-emerald-600" aria-hidden="true" />
          <span className="whitespace-nowrap">Completed</span>
        </span>
      );

    case 'NEEDS_INFO':
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full bg-violet-50 text-violet-700 border border-violet-200/80 ${sizeClasses} ${className}`}
          role="status"
          aria-label="Status: Needs Information"
        >
          <FileQuestion size={iconSize} className="shrink-0 text-violet-600" aria-hidden="true" />
          <span className="whitespace-nowrap">Needs Info</span>
        </span>
      );

    case 'NOT_APPLICABLE':
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full bg-slate-100 text-slate-500 border border-slate-200 ${sizeClasses} ${className}`}
          role="status"
          aria-label="Status: Not Applicable"
        >
          <MinusCircle size={iconSize} className="shrink-0 text-slate-400" aria-hidden="true" />
          <span className="whitespace-nowrap">Not Applicable</span>
        </span>
      );

    case 'UPCOMING':
    default:
      return (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 ${sizeClasses} ${className}`}
          role="status"
          aria-label="Status: Upcoming"
        >
          <Calendar size={iconSize} className="shrink-0 text-slate-500" aria-hidden="true" />
          <span className="whitespace-nowrap">Upcoming</span>
        </span>
      );
  }
};
