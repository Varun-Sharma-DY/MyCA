import React from 'react';
import { ComplianceCategory, ComplianceStatus } from '../../types';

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

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  statusFilter,
  onSelectStatus,
  categoryFilter,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  counts
}) => {
  const statusTabs: { id: 'ALL' | ComplianceStatus; label: string; count?: number }[] = [
    { id: 'ALL', label: 'All', count: counts.all },
    { id: 'DUE_SOON', label: 'Due Soon', count: counts.dueSoon },
    { id: 'OVERDUE', label: 'Overdue', count: counts.overdue },
    { id: 'UPCOMING', label: 'Upcoming', count: counts.upcoming },
    { id: 'COMPLETED', label: 'Completed', count: counts.completed },
    { id: 'NEEDS_INFO', label: 'Needs Information', count: counts.needsInfo },
    { id: 'NOT_APPLICABLE', label: 'Not Applicable', count: counts.notApplicable },
  ];

  const categories: { id: 'ALL' | ComplianceCategory; label: string }[] = [
    { id: 'ALL', label: 'All Sectors' },
    { id: 'GST', label: 'GST' },
    { id: 'INCOME_TAX', label: 'Income Tax' },
    { id: 'MCA', label: 'MCA' },
    { id: 'PAYROLL', label: 'Payroll' },
    { id: 'OTHER', label: 'Other' },
  ];

  return (
    <div className="space-y-3 bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 shadow-2xs">
      {/* Top row: Search input & Status Filter pills */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Status Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {statusTabs.map(tab => {
            const isActive = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectStatus(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? 'bg-slate-800 text-slate-200'
                        : tab.id === 'OVERDUE' && tab.count > 0
                        ? 'bg-rose-100 text-rose-700 font-bold'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[220px]">
          <input
            type="text"
            placeholder="Search by code, procedure, rule..."
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pt-1 border-t border-slate-100 scrollbar-none">
        <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mr-1">
          Category:
        </span>
        {categories.map(cat => {
          const isCatActive = categoryFilter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                isCatActive
                  ? 'bg-indigo-50 text-indigo-700 font-semibold border border-indigo-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
