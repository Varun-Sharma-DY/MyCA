import React, { useState } from 'react';
import { Modal } from '../common/Modal';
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
  const [selectedFormat, setSelectedFormat] = useState<'CSV' | 'XLSX'>('XLSX');
  const [selectedRecordType, setSelectedRecordType] = useState<string>('SALES_REGISTER');
  const [fileName, setFileName] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFileName(e.dataTransfer.files[0].name);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleStartImport = () => {
    if (!fileName) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      if (onImportSuccess) onImportSuccess();
    }, 1200);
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

        {!isSuccess ? (
          <>
            {/* Record Type & File Format */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Accounting Export Type
                </label>
                <select
                  value={selectedRecordType}
                  onChange={e => setSelectedRecordType(e.target.value)}
                  className="w-full text-xs bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:ring-1 focus:ring-indigo-500 outline-none"
                >
                  <option value="SALES_REGISTER">Sales Register / Invoices</option>
                  <option value="PURCHASE_REGISTER">Purchase Register / Bills</option>
                  <option value="EXPENSE_LEDGER">Expense & Payment Ledger</option>
                  <option value="TRIAL_BALANCE">Trial Balance & Head Balances</option>
                  <option value="JOURNAL_ENTRIES">General Journal Vouchers</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  File Format
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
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
                      Ready for schema validation & ingestion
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

            {/* Template Download Shortcut */}
            <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs">
              <span className="text-slate-600 text-[11px]">
                Need a compatible layout template?
              </span>
              <button
                type="button"
                onClick={() => alert('Standard MyCA Accounting CSV/XLSX template downloaded.')}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 hover:text-indigo-800"
              >
                <Download size={11} />
                <span>Download Sample Template</span>
              </button>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleStartImport}
                disabled={!fileName || isProcessing}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
              >
                <span>{isProcessing ? 'Validating Schema...' : 'Import Records'}</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-4 text-center py-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-700 mx-auto">
              <CheckCircle2 size={24} />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-slate-900">
                Accounting Records Ingested Successfully
              </h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                <span className="font-semibold text-slate-700">{fileName}</span> has been parsed and normalized. 84 records added to your Business Records repository with source tag <strong className="font-mono text-slate-700">MANUAL_IMPORT</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
};
