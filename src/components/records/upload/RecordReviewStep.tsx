import React from 'react';
import { ArrowLeft, Layers, Sparkles, ShieldCheck } from 'lucide-react';
import { ExtractedSummary } from '../../../types';
import { SelectedUploadFile } from '../../../hooks/useRecordUploadWizard';

interface RecordReviewStepProps {
  selectedFile: SelectedUploadFile;
  extractedData: ExtractedSummary | null;
  existingVersionNotice: string | null;
  duplicateNotice?: string | null;
  notes: string;
  onChangeNotes: (value: string) => void;
  confirmedAccuracy: boolean;
  onChangeConfirmedAccuracy: (value: boolean) => void;
  isSubmitting: boolean;
  onBack: () => void;
  onSubmit: () => void;
}

export const RecordReviewStep: React.FC<RecordReviewStepProps> = ({
  selectedFile,
  extractedData,
  existingVersionNotice,
  duplicateNotice,
  notes,
  onChangeNotes,
  confirmedAccuracy,
  onChangeConfirmedAccuracy,
  isSubmitting,
  onBack,
  onSubmit
}) => {
  return (
    <div className="space-y-4">
      {/* Version Collision Notice if applicable */}
      {existingVersionNotice && (
        <div className="p-3 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-950 flex items-start gap-2.5">
          <Layers size={16} className="text-indigo-600 shrink-0 mt-0.5" />
          <div className="text-[11px] leading-relaxed">
            <strong>Version Control Notice:</strong> {existingVersionNotice}
          </div>
        </div>
      )}

      {duplicateNotice && (
        <p role="alert" className="rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-950 ring-1 ring-amber-200">{duplicateNotice}</p>
      )}

      {/* File fingerprint */}
      <div className="rounded-xl bg-slate-900/[0.035] p-3.5 ring-1 ring-slate-900/[0.06]">
        <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">File fingerprint (SHA-256)</p>
        {selectedFile.sha256
          ? <p className="mt-1 break-all font-mono text-[11.5px] text-slate-800">{selectedFile.sha256}</p>
          : <p className="mt-1 text-xs text-slate-600">Not available: this browser can only compute it over a secure (https or localhost) connection.</p>}
      </div>

      {/* Extracted Preview Banner */}
      <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-indigo-600" />
            <span className="font-bold text-slate-900 uppercase tracking-wider font-mono text-[11px]">
              Extracted values (sample)
            </span>
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-100 text-purple-800 font-bold">
            Demo: not read from your file
          </span>
        </div>

        {extractedData && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
            {extractedData.transactionCount !== undefined && (
              <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                <div className="text-[10px] text-slate-500 font-semibold">Transactions Detected</div>
                <div className="font-mono font-bold text-slate-900 text-sm">
                  {extractedData.transactionCount} entries
                </div>
              </div>
            )}

            {extractedData.totalCredits !== undefined && (
              <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                <div className="text-[10px] text-slate-500 font-semibold">Total Credits Detected</div>
                <div className="font-mono font-bold text-emerald-700 text-sm">
                  ₹{extractedData.totalCredits.toLocaleString('en-IN')}
                </div>
              </div>
            )}

            {extractedData.totalDebits !== undefined && (
              <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                <div className="text-[10px] text-slate-500 font-semibold">Total Debits Detected</div>
                <div className="font-mono font-bold text-rose-700 text-sm">
                  ₹{extractedData.totalDebits.toLocaleString('en-IN')}
                </div>
              </div>
            )}

            {extractedData.invoiceCount !== undefined && (
              <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                <div className="text-[10px] text-slate-500 font-semibold">Invoices Parsed</div>
                <div className="font-mono font-bold text-slate-900 text-sm">
                  {extractedData.invoiceCount} invoices
                </div>
              </div>
            )}

            {extractedData.totalInvoiceValue !== undefined && (
              <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                <div className="text-[10px] text-slate-500 font-semibold">Total Invoice Value</div>
                <div className="font-mono font-bold text-slate-900 text-sm">
                  ₹{extractedData.totalInvoiceValue.toLocaleString('en-IN')}
                </div>
              </div>
            )}

            {extractedData.taxAmountDetected !== undefined && (
              <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                <div className="text-[10px] text-slate-500 font-semibold">Tax Liability Detected</div>
                <div className="font-mono font-bold text-indigo-700 text-sm">
                  ₹{extractedData.taxAmountDetected.toLocaleString('en-IN')}
                </div>
              </div>
            )}
          </div>
        )}

        <p className="text-[10px] text-slate-500 italic">
          This demonstration build does not parse files. The figures above are sample values, so check them against your own document.
        </p>
      </div>

      {/* Notes / Remarks */}
      <div>
        <label htmlFor="recordrevi-remarks-or-internal-audit-notes-" className="block font-semibold text-slate-700 mb-1">Remarks or Internal Audit Notes (Optional)</label>
        <input id="recordrevi-remarks-or-internal-audit-notes-"
          type="text"
          value={notes}
          onChange={e => onChangeNotes(e.target.value)}
          placeholder="e.g. Statement includes year-end interest credit and export LUT receipts"
          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
        />
      </div>

      {/* User Confirmation Checkbox */}
      <div className="p-3.5 rounded-xl border-2 border-indigo-200 bg-indigo-50/50 space-y-2">
        <div className="flex items-start gap-2.5">
          <input
            type="checkbox"
            id="confirm-accuracy-check"
            checked={confirmedAccuracy}
            onChange={e => onChangeConfirmedAccuracy(e.target.checked)}
            className="mt-0.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          <label htmlFor="confirm-accuracy-check" className="font-bold text-slate-900 cursor-pointer text-xs leading-relaxed">
            I confirm that this record belongs to my business, covers the specified period, and that the information provided is accurate to the best of my knowledge.
          </label>
        </div>
        <p className="text-[10px] text-slate-500 pl-6">
          This confirmation is timestamped and recorded in the activity history.
        </p>
      </div>

      {/* Actions */}
      <div className="pt-2 flex justify-between items-center">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg font-semibold"
        >
          <ArrowLeft size={13} />
          <span>Back</span>
        </button>

        <button
          type="button"
          disabled={!confirmedAccuracy || isSubmitting}
          onClick={onSubmit}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg font-bold shadow-xs transition-colors"
        >
          <ShieldCheck size={14} />
          <span>{isSubmitting ? 'Saving record…' : 'Confirm & Save Record'}</span>
        </button>
      </div>
    </div>
  );
};
