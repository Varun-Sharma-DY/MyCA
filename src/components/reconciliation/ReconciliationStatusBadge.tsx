import React from 'react';
import { AlertTriangle, CheckCircle2, CircleDashed, Copy, HelpCircle, MinusCircle } from 'lucide-react';
import { ReconciliationItemStatus, RECONCILIATION_STATUS_LABEL } from '../../types';

const META: Record<ReconciliationItemStatus, { className: string; icon: React.ElementType }> = {
  MATCHED: { className: 'bg-emerald-50 text-emerald-800 border-emerald-200', icon: CheckCircle2 },
  PARTIALLY_MATCHED: { className: 'bg-amber-50 text-amber-800 border-amber-200', icon: CircleDashed },
  MISSING: { className: 'bg-rose-50 text-rose-700 border-rose-200', icon: MinusCircle },
  DUPLICATE: { className: 'bg-orange-50 text-orange-800 border-orange-200', icon: Copy },
  CONFLICT: { className: 'bg-rose-50 text-rose-700 border-rose-300', icon: AlertTriangle },
  NEEDS_REVIEW: { className: 'bg-violet-50 text-violet-700 border-violet-200', icon: HelpCircle }
};

export const ReconciliationStatusBadge: React.FC<{ status: ReconciliationItemStatus; className?: string }> = ({ status, className = '' }) => {
  const m = META[status];
  const Icon = m.icon;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-semibold whitespace-nowrap ${m.className} ${className}`}>
      <Icon size={12} aria-hidden="true" />
      <span>{RECONCILIATION_STATUS_LABEL[status]}</span>
    </span>
  );
};
