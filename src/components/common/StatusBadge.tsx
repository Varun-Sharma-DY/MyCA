import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AlertCircle, Clock, CheckCircle2, Calendar, FileQuestion, MinusCircle } from 'lucide-react';
import { ComplianceStatus } from '../../types';

interface StatusBadgeProps {
  status: ComplianceStatus;
  size?: 'sm' | 'md';
  className?: string;
}

const STATUS: Record<ComplianceStatus, { label: string; tone: string; icon: React.ElementType; iconTone: string }> = {
  OVERDUE: { label: 'Overdue', tone: 'bg-rose-50 text-rose-700 ring-rose-200/80', icon: AlertCircle, iconTone: 'text-rose-600' },
  DUE_SOON: { label: 'Due soon', tone: 'bg-amber-50 text-amber-800 ring-amber-200/80', icon: Clock, iconTone: 'text-amber-600' },
  COMPLETED: { label: 'Completed', tone: 'bg-emerald-50 text-emerald-800 ring-emerald-200/80', icon: CheckCircle2, iconTone: 'text-emerald-600' },
  NEEDS_INFO: { label: 'Needs information', tone: 'bg-violet-50 text-violet-700 ring-violet-200/80', icon: FileQuestion, iconTone: 'text-violet-600' },
  NOT_APPLICABLE: { label: 'Not applicable', tone: 'bg-slate-100 text-slate-500 ring-slate-200', icon: MinusCircle, iconTone: 'text-slate-400' },
  UPCOMING: { label: 'Upcoming', tone: 'bg-slate-100 text-slate-700 ring-slate-200', icon: Calendar, iconTone: 'text-slate-500' }
};

/**
 * The one status pill. When the status changes while it is on screen (after
 * recording a filing, say) the colour cross-fades and the new label rolls in
 * as the old one rolls out, instead of switching in a single frame.
 */
export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md', className = '' }) => {
  const reduce = useReducedMotion();
  const s = STATUS[status] ?? STATUS.UPCOMING;
  const Icon = s.icon;
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs font-medium';
  const iconSize = size === 'sm' ? 12 : 14;

  return (
    <span
      className={`relative inline-flex items-center overflow-hidden rounded-full ring-1 ring-inset transition-[background-color,color,box-shadow] duration-200 ${s.tone} ${sizeClasses} ${className}`}
      role="status"
      aria-label={`Status: ${s.label}`}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={status}
          className="inline-flex items-center gap-1.5"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: [0.23, 1, 0.32, 1] } }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, transition: { duration: 0.12, ease: [0.55, 0, 1, 0.45] } }}
        >
          <Icon size={iconSize} className={`shrink-0 ${s.iconTone}`} aria-hidden="true" />
          <span className="whitespace-nowrap">{s.label}</span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
};
