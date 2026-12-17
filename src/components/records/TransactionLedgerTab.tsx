import React, { useState, useMemo } from 'react';
import { 
  RecordTransaction, 
  TransactionLedgerCategory 
} from '../../types';
import { 
  Search, 
  Filter, 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  HelpCircle, 
  ArrowUpRight, 
  ArrowDownLeft,
  ShieldCheck,
  Tag
} from 'lucide-react';
import { SourceTraceabilityModal } from './SourceTraceabilityModal';
import { recordsService } from '../../services';
import { useAuth } from '../../context/AuthContext';
import { ScrollArea } from '../ui/ScrollArea';

interface TransactionLedgerTabProps {
  transactions: RecordTransaction[];
  onTransactionUpdated: (updated: RecordTransaction) => void;
}

const CATEGORIES: TransactionLedgerCategory[] = [
  'Sales / Revenue',
  'Purchase',
  'Expense',
  'Salary',
  'Tax payment',
  'Loan received',
  'Loan repayment',
  'Capital introduced',
  'Owner withdrawal',
  'Inter-account transfer',
  'Refund',
  'Investment',
  'Interest',
  'Dividend',
  'Other',
  'Unknown / Needs Review'
];

export const TransactionLedgerTab: React.FC<TransactionLedgerTabProps> = ({
  transactions,
  onTransactionUpdated
}) => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'CREDIT' | 'DEBIT'>('ALL');
  const [selectedTxnForTrace, setSelectedTxnForTrace] = useState<RecordTransaction | null>(null);
  const [isUpdatingId, setIsUpdatingId] = useState<string | null>(null);

  const filteredTxns = useMemo(() => {
    return transactions.filter(t => {
      if (typeFilter !== 'ALL' && t.type !== typeFilter) return false;
      if (selectedCategory !== 'ALL' && t.category !== selectedCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesDesc = t.description.toLowerCase().includes(q);
        const matchesRef = t.referenceNumber.toLowerCase().includes(q);
        const matchesSource = t.sourceTraceability.sourceName.toLowerCase().includes(q);
        return matchesDesc || matchesRef || matchesSource;
      }
      return true;
    });
  }, [transactions, typeFilter, selectedCategory, searchQuery]);

  const handleCategoryChange = async (txnId: string, newCategory: TransactionLedgerCategory) => {
    setIsUpdatingId(txnId);
    try {
      const updated = await recordsService.reclassifyTransaction(
        txnId, 
        newCategory, 
        user?.fullName || 'Business User'
      );
      if (updated) {
        onTransactionUpdated(updated);
      }
    } finally {
      setIsUpdatingId(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Search & Filter Bar */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 max-w-md">
          <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search transaction description, UTR, or reference..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 bg-white"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Credit/Debit Toggle */}
          <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-100">
            <button
              type="button"
              onClick={() => setTypeFilter('ALL')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                typeFilter === 'ALL' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setTypeFilter('CREDIT')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                typeFilter === 'CREDIT' ? 'bg-emerald-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Credits (+)
            </button>
            <button
              type="button"
              onClick={() => setTypeFilter('DEBIT')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                typeFilter === 'DEBIT' ? 'bg-rose-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Debits (-)
            </button>
          </div>

          {/* Category Dropdown */}
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 font-medium"
          >
            <option value="ALL">All Categories ({transactions.length})</option>
            {CATEGORIES.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <ScrollArea>
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-mono text-[11px]">
              <tr>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Description & Ref</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Source Account</th>
                <th className="py-3 px-4">Classification</th>
                <th className="py-3 px-4">Reconciliation</th>
                <th className="py-3 px-4 text-right">Evidence Chain</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTxns.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500">
                    No transactions match the selected filters.
                  </td>
                </tr>
              ) : (
                filteredTxns.map(t => {
                  const isCredit = t.type === 'CREDIT';

                  return (
                    <tr key={t.id} className="hover:bg-slate-50/70 transition-colors">
                      {/* Date */}
                      <td className="py-3 px-4 font-mono font-medium text-slate-700 whitespace-nowrap">
                        {t.date}
                      </td>

                      {/* Description & Reference */}
                      <td className="py-3 px-4 max-w-xs">
                        <div className="font-semibold text-slate-900 line-clamp-2 leading-snug">
                          {t.description}
                        </div>
                        <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                          Ref: {t.referenceNumber}
                        </div>
                      </td>

                      {/* Amount */}
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className={`font-mono font-bold text-sm ${
                          isCredit ? 'text-emerald-700' : 'text-rose-700'
                        }`}>
                          {isCredit ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
                        </span>
                        <div className="text-[10px] font-mono text-slate-400 uppercase">
                          {t.type}
                        </div>
                      </td>

                      {/* Source Account */}
                      <td className="py-3 px-4 max-w-[180px]">
                        <div className="font-medium text-slate-800 truncate" title={t.sourceTraceability.sourceName}>
                          {t.sourceTraceability.sourceName}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate" title={t.recordName}>
                          {t.recordName}
                        </div>
                      </td>

                      {/* Classification Dropdown */}
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <select
                            value={t.category}
                            disabled={isUpdatingId === t.id}
                            onChange={e => handleCategoryChange(t.id, e.target.value as TransactionLedgerCategory)}
                            className={`px-2 py-1 rounded border text-[11px] font-semibold focus:ring-1 focus:ring-indigo-500 ${
                              t.category === 'Unknown / Needs Review'
                                ? 'border-amber-300 bg-amber-50 text-amber-900 font-bold'
                                : t.reclassificationStatus === 'USER_RECLASSIFIED'
                                ? 'border-indigo-300 bg-indigo-50/70 text-indigo-900'
                                : 'border-slate-200 bg-white text-slate-700'
                            }`}
                          >
                            {CATEGORIES.map(cat => (
                              <option key={cat} value={cat}>{cat}</option>
                            ))}
                          </select>

                          {t.reclassificationStatus === 'USER_RECLASSIFIED' && (
                            <span 
                              className="text-[10px] text-indigo-600 font-bold" 
                              title="Reclassified by user"
                            >
                              ★
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Reconciliation Status */}
                      <td className="py-3 px-4 whitespace-nowrap">
                        {t.reconciliationStatus === 'MATCHED' ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-emerald-100 text-emerald-800">
                            <CheckCircle2 size={11} />
                            <span>Matched</span>
                          </span>
                        ) : t.reconciliationStatus === 'NEEDS_REVIEW' ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-amber-100 text-amber-800">
                            <AlertTriangle size={11} />
                            <span>Needs Review</span>
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono text-slate-500 bg-slate-100">
                            Unmatched
                          </span>
                        )}
                      </td>

                      {/* Traceability Link */}
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setSelectedTxnForTrace(t)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 hover:border-indigo-300 text-slate-600 hover:text-indigo-600 bg-white hover:bg-slate-50 transition-colors font-semibold text-[11px]"
                        >
                          <Layers size={12} className="text-indigo-600" />
                          <span>Trace Source</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </ScrollArea>
      </div>

      {/* Traceability Modal */}
      <SourceTraceabilityModal
        isOpen={Boolean(selectedTxnForTrace)}
        onClose={() => setSelectedTxnForTrace(null)}
        transaction={selectedTxnForTrace}
      />
    </div>
  );
};
