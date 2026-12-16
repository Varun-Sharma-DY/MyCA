import React, { useRef } from 'react';
import { Search, X } from 'lucide-react';
import { ComplianceCategory, ComplianceStatus } from '../../types';
import { SegmentedControl } from '../ui/SegmentedControl';

interface CategoryFilterProps {
  statusFilter: 'ALL' | ComplianceStatus;
  onSelectStatus: (status: 'ALL' | ComplianceStatus) => void;
  categoryFilter: 'ALL' | ComplianceCategory;
  onSelectCategory: (category: 'ALL' | ComplianceCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  counts: {
    all: number;
    dueSoon: number;
    overdue: number;
    upcoming: number;
    completed: number;
    needsInfo: number;
    notApplicable: number;
  };
}

/** Status tabs, category chips and a search box for the obligation register. */
export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  statusFilter,
  onSelectStatus,
  categoryFilter,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  counts
}) => {
  const searchRef = useRef<HTMLInputElement>(null);

  const statusTabs: { value: 'ALL' | ComplianceStatus; label: string; count: number; countTone?: 'danger' | 'warn' }[] = [
    { value: 'ALL', label: 'All', count: counts.all },
    { value: 'OVERDUE', label: 'Overdue', count: counts.overdue, countTone: 'danger' },
    { value: 'DUE_SOON', label: 'Due Soon', count: counts.dueSoon, countTone: 'warn' },
    { value: 'NEEDS_INFO', label: 'Needs Information', count: counts.needsInfo },
    { value: 'UPCOMING', label: 'Upcoming', count: counts.upcoming },
    { value: 'COMPLETED', label: 'Completed', count: counts.completed },
    { value: 'NOT_APPLICABLE', label: 'Not Applicable', count: counts.notApplicable }
  ];

  const categories: { value: 'ALL' | ComplianceCategory; label: string }[] = [
    { value: 'ALL', label: 'All categories' },
    { value: 'GST', label: 'GST' },
    { value: 'INCOME_TAX', label: 'Income Tax' },
    { value: 'MCA', label: 'MCA' },
    { value: 'PAYROLL', label: 'Payroll' },
    { value: 'OTHER', label: 'Other' }
  ];

  return (
    <div className="glass space-y-3 rounded-2xl p-3 sm:p-4">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <SegmentedControl
          ariaLabel="Filter by status"
          value={statusFilter}
          onChange={onSelectStatus}
          options={statusTabs}
          showCheck
          className="min-w-0"
        />

        <div className="relative xl:w-72 shrink-0">
          <label htmlFor="compliance-search" className="sr-only">Search obligations</label>
          <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            ref={searchRef}
            id="compliance-search"
            type="search"
            placeholder="Search code, name or law, e.g. GSTR-3B"
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            onKeyDown={e => { if (e.key === 'Escape' && searchQuery) { e.stopPropagation(); onSearchChange(''); } }}
            className="h-10 w-full rounded-xl border border-slate-300/80 bg-white/90 pl-9 pr-9 text-[13px] text-slate-900 placeholder:text-slate-400 [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => { onSearchChange(''); searchRef.current?.focus(); }}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-900/5 hover:text-slate-700"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 border-t border-slate-900/[0.06] pt-3">
        <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">Category</span>
        <SegmentedControl
          ariaLabel="Filter by category"
          variant="underline"
          size="sm"
          value={categoryFilter}
          onChange={onSelectCategory}
          options={categories}
          className="min-w-0 [&_[role=tablist]]:border-b-0"
        />
      </div>
    </div>
  );
};
