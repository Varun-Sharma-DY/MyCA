import React, { useEffect, useState } from 'react';
import { Modal } from '../common/Modal';
import { recordsService } from '../../services/recordsService';
import { sha256Bytes } from '../../utils/hash';
import { useBusiness } from '../../context/BusinessContext';
import { useAuth } from '../../context/AuthContext';
import type { BusinessRecordItem, RecordCategory } from '../../types';
import { Button } from '../ui/Button';
import { 
  UploadCloud, 
  FileSpreadsheet, 
  Download, 
  CheckCircle2, 
  AlertCircle, 
  Info,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import { SELECT } from '../ui/fieldStyles';

interface ManualImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportSuccess?: () => void;
}

export const ManualImportModal: React.FC<ManualImportModalProps> = ({
  isOpen,
  onClose,
  onImportSuccess
}) => {
  const { activeBusiness } = useBusiness();
  const { user } = useAuth();
  const [selectedFormat, setSelectedFormat] = useState<'CSV' | 'XLSX'>('XLSX');
  const [selectedRecordType, setSelectedRecordType] = useState<string>('SALES_REGISTER');
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [stored, setStored] = useState<BusinessRecordItem | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const fileName = file?.name ?? null;

  // A fresh start each time the dialog opens.
  useEffect(() => {
    if (isOpen) { setFile(null); setFileError(null); setStored(null); setImportError(null); }
  }, [isOpen]);

  const acceptFile = (f: File | undefined) => {
    if (!f) return;
    const ext = f.name.split('.').pop()?.toLowerCase();
    if (!ext || !['csv', 'xlsx', 'xls'].includes(ext)) {
      setFile(null);
      setFileError(`“${f.name}” is not a spreadsheet. Choose a .csv, .xlsx or .xls export.`);
      return;
    }
    if (f.size > 25 * 1024 * 1024) {
      setFile(null);
      setFileError(`“${f.name}” is larger than 25 MB. Export a shorter period and import each part.`);
      return;
    }
    setFileError(null);
    setFile(f);
    setSelectedFormat(ext === 'csv' ? 'CSV' : 'XLSX');
  };

  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    acceptFile(e.dataTransfer.files?.[0]);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    acceptFile(e.target.files?.[0]);
  };

  const TYPE_TO_CATEGORY: Record<string, { category: RecordCategory; label: string }> = {
    SALES_REGISTER: { category: 'SALES_RECORDS', label: 'Sales register / invoices' },
    PURCHASE_REGISTER: { category: 'PURCHASE_RECORDS', label: 'Purchase register / bills' },
    EXPENSE_LEDGER: { category: 'EXPENSE_RECORDS', label: 'Expense & payment ledger' },
    TRIAL_BALANCE: { category: 'ACCOUNTING_RECORDS', label: 'Trial balance' },
    JOURNAL_ENTRIES: { category: 'ACCOUNTING_RECORDS', label: 'General journal vouchers' }
  };

  /** Stores the export as a business record for the current period, through the normal record service. */
  const handleStartImport = async () => {
    if (!file) return;
    const type = TYPE_TO_CATEGORY[selectedRecordType] ?? TYPE_TO_CATEGORY.SALES_REGISTER;
    const period = recordsService.getPeriods().find(p => p.isCurrent) ?? recordsService.getPeriods()[0];
    const ext = file.name.split('.').pop()?.toUpperCase();
    const kb = file.size / 1024;
    setIsProcessing(true);
    setImportError(null);
    try {
      const { record } = await recordsService.uploadRecord({
        sha256Hash: await sha256Bytes(await file.arrayBuffer()),
        businessId: activeBusiness?.id || 'demo-b1',
        name: file.name,
        category: type.category,
        subcategory: type.label,
        period,
        accountSource: 'Manual accounting import',
        format: (ext === 'CSV' || ext === 'XLS' ? ext : 'XLSX') as BusinessRecordItem['format'],
        fileSizeFormatted: kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(kb))} KB`,
        notes: 'Imported manually from an accounting software export.',
        userConfirmedAccuracy: false,
        uploadedByUserName: user?.fullName ?? 'You'
      });
      setStored(record);
      onImportSuccess?.();
    } catch (err) {
      setImportError((err as Error)?.message || 'The export could not be stored. Nothing was saved; please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Manual Accounting Data Import"
      description="Structured spreadsheet import fallback for software without a direct API integration"
      maxWidth="md"
      id="manual-import-modal"
    >
      <div className="space-y-4">
        {/* Distinction Banner: Manual Import vs Live API */}
        <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-amber-950">
            <Info size={14} className="text-amber-700 shrink-0" />
            <span>Reliability & Automation Notice</span>
          </div>
          <p className="text-[11px] text-amber-800 leading-relaxed">
            Manual import does not provide the continuous synchronization or automated validation of a live direct API connection. Records imported via this method are explicitly labeled as <strong className="font-semibold">Manual Import</strong> in the audit ledger and requires periodic re-import.
          </p>
        </div>

        {!stored ? (
          <>
            {/* Record Type & File Format */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="import-type" className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Accounting Export Type
                </label>
                <select
                  id="import-type"
                  value={selectedRecordType}
                  onChange={e => setSelectedRecordType(e.target.value)}
                  className={`${SELECT} w-full`}
                >
                  <option value="SALES_REGISTER">Sales Register / Invoices</option>
                  <option value="PURCHASE_REGISTER">Purchase Register / Bills</option>
                  <option value="EXPENSE_LEDGER">Expense & Payment Ledger</option>
                  <option value="TRIAL_BALANCE">Trial Balance & Head Balances</option>
                  <option value="JOURNAL_ENTRIES">General Journal Vouchers</option>
                </select>
              </div>

              <div>
                <p id="manual-import-format" className="block text-[11px] font-semibold text-slate-700 mb-1">
                  File Format
                </p>
                <div className="grid grid-cols-2 gap-1.5" role="group" aria-labelledby="manual-import-format">
                  <button
                    type="button"
                    aria-pressed={selectedFormat === 'XLSX'}
                    onClick={() => setSelectedFormat('XLSX')}
                    className={`py-1.5 px-2 rounded-lg border text-xs font-semibold transition-all ${
                      selectedFormat === 'XLSX'
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-bold'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    Excel (.xlsx)
                  </button>
                  <button
                    type="button"
                    aria-pressed={selectedFormat === 'CSV'}
                    onClick={() => setSelectedFormat('CSV')}
                    className={`py-1.5 px-2 rounded-lg border text-xs font-semibold transition-all ${
                      selectedFormat === 'CSV'
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-bold'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    CSV (.csv)
                  </button>
                </div>
              </div>
            </div>

            {/* Drag & Drop Upload Container */}
            <div
              onDragOver={e => e.preventDefault()}
              onDrop={handleFileDrop}
              className={`p-6 border-2 border-dashed rounded-xl text-center space-y-2.5 transition-colors ${
                fileName 
                  ? 'border-indigo-400 bg-indigo-50/30' 
                  : 'border-slate-300 hover:border-indigo-300 bg-slate-50'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-white shadow-2xs border border-slate-200 flex items-center justify-center mx-auto text-indigo-600">
                <UploadCloud size={20} />
              </div>
              <div>
                {fileName ? (
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-slate-900 block truncate max-w-xs mx-auto">
                      {fileName}
                    </span>
                    <span className="text-[10px] text-indigo-600 font-mono">
                      Ready to store in Business Records
                    </span>
                  </div>
                ) : (
                  <>
                    <p className="text-xs font-medium text-slate-700">
                      Drag & drop your accounting export file here, or{' '}
                      <label className="text-indigo-600 font-bold cursor-pointer hover:underline">
                        browse
                        <input
                          type="file"
                          accept=".xlsx,.xls,.csv"
                          onChange={handleFileInput}
                          className="hidden"
                        />
                      </label>
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Supports Excel (.xlsx, .xls) and UTF-8 CSV exports up to 25MB
                    </p>
                  </>
                )}
              </div>
            </div>

            {fileError && <p role="alert" className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 ring-1 ring-rose-200">{fileError}</p>}
            {importError && <p role="alert" className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 ring-1 ring-rose-200">{importError}</p>}

            <p className="flex items-start gap-2 rounded-xl bg-slate-900/[0.035] p-3 text-[11.5px] leading-relaxed text-slate-600 ring-1 ring-slate-900/[0.06]">
              <Info size={13} className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />
              <span>Export the register from your accounting software as it is. MyCA stores the file in Business Records for the current period, labelled as a manual import, so it can be linked to filings and reviewed later.</span>
            </p>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 border-t border-slate-900/[0.06] pt-3">
              <Button variant="ghost" onClick={onClose} disabled={isProcessing}>Cancel</Button>
              <Button
                variant="primary"
                onClick={handleStartImport}
                disabled={!file}
                disabledReason="Choose an export file first."
                status={isProcessing ? 'pending' : 'idle'}
                pendingLabel="Storing export…"
                trailingIcon={<ArrowRight size={15} aria-hidden="true" />}
              >
                Import export file
              </Button>
            </div>
          </>
        ) : (
          <div className="space-y-4 py-4 text-center animate-in fade-in zoom-in-95" role="status">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-200">
              <CheckCircle2 size={24} aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-slate-900">Export stored in Business Records</h4>
              <p className="mx-auto max-w-sm text-xs leading-relaxed text-slate-600">
                <span className="font-semibold text-slate-800">{stored.name}</span> is saved as {stored.subcategory.toLowerCase()} for {stored.period.label}, labelled <strong>Manual accounting import</strong>. Review and confirm it in Business Records before relying on it for a filing.
              </p>
            </div>
            <Button variant="ink" onClick={onClose}>Done</Button>
          </div>
        )}
      </div>
    </Modal>
  );
};
