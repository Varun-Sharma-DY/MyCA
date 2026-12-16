import React, { useState, useRef } from 'react';
import { Modal } from '../common/Modal';
import { FormField } from '../common/FormField';
import { UploadCloud, File, CheckCircle2, AlertTriangle, X } from 'lucide-react';
import { DocumentType } from '../../types';
import { useBusiness } from '../../context/BusinessContext';

interface DocumentUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: (metadata: {
    name: string;
    type: DocumentType;
    category: 'GST' | 'INCOME_TAX' | 'MCA' | 'PAYROLL' | 'CORPORATE';
    associatedComplianceId?: string;
    associatedComplianceName?: string;
    tags: string[];
    fileSizeFormatted: string;
  }) => Promise<void>;
}

export const DocumentUploadModal: React.FC<DocumentUploadModalProps> = ({
  isOpen,
  onClose,
  onUploadSuccess
}) => {
  const { compliances } = useBusiness();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedFile, setSelectedFile] = useState<{ name: string; size: string } | null>(null);
  const [docType, setDocType] = useState<DocumentType>('TAX_RETURN');
  const [category, setCategory] = useState<'GST' | 'INCOME_TAX' | 'MCA' | 'PAYROLL' | 'CORPORATE'>('GST');
  const [complianceId, setComplianceId] = useState<string>('');
  const [tagInput, setTagInput] = useState<string>('Q1 Return, Audited');
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processSelectedFile(e.target.files[0]);
    }
  };

  const processSelectedFile = (file: File) => {
    // Format file size
    const sizeInKb = file.size / 1024;
    const formattedSize = sizeInKb > 1024 
      ? (sizeInKb / 1024).toFixed(1) + ' MB'
      : Math.round(sizeInKb) + ' KB';

    setSelectedFile({
      name: file.name,
      size: formattedSize
    });
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      setError('Please select or drop a file to upload.');
      return;
    }

    setIsUploading(true);
    setError(null);

    const associatedComp = compliances.find(c => c.id === complianceId);
    const tagsArray = tagInput.split(',').map(t => t.trim()).filter(Boolean);

    try {
      await onUploadSuccess({
        name: selectedFile.name,
        type: docType,
        category,
        associatedComplianceId: complianceId || undefined,
        associatedComplianceName: associatedComp?.name || undefined,
        tags: tagsArray,
        fileSizeFormatted: selectedFile.size
      });
      // Reset
      setSelectedFile(null);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Failed to complete cloud document ingestion');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Upload Compliance Document"
      description="Ingest filing returns, challans, or audit certificates to encrypted cloud vault"
      maxWidth="lg"
      id="upload-document-modal"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium flex items-center gap-2">
            <AlertTriangle size={14} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Drag and Drop Zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${
            isDragging
              ? 'border-indigo-500 bg-indigo-50/50'
              : selectedFile
              ? 'border-emerald-300 bg-emerald-50/30'
              : 'border-slate-300 hover:border-slate-400 bg-slate-50/60'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileChange}
            className="hidden"
            accept=".pdf,.json,.xml,.xlsx,.csv,.zip"
          />

          {selectedFile ? (
            <div className="flex items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <File size={20} />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-slate-900 break-words">{selectedFile.name}</p>
                <p className="text-[11px] text-slate-500">{selectedFile.size} • Ready for S3 Ingestion</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mb-2">
                <UploadCloud size={20} />
              </div>
              <p className="text-xs font-semibold text-slate-800">
                Click to browse or drag and drop document
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Supports PDF, Excel, JSON, XML returns (max 25 MB)
              </p>
            </div>
          )}
        </div>

        {/* Metadata Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div>
            <label htmlFor="documentup-document-type" className="block font-semibold text-slate-700 mb-1">Document Type</label>
            <select id="documentup-document-type"
              value={docType}
              onChange={e => setDocType(e.target.value as DocumentType)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
            >
              <option value="TAX_RETURN">Tax Return (GSTR, ITR, Form 11)</option>
              <option value="CHALLAN">Tax / PF Challan Receipt</option>
              <option value="REGISTRATION_CERTIFICATE">Registration Certificate</option>
              <option value="FINANCIAL_STATEMENT">Financial Statement / Balance Sheet</option>
              <option value="GOVERNMENT_NOTICE">Government Notice / Order</option>
              <option value="INVOICE">Tax Invoice Batch</option>
              <option value="SUPPORTING_DOCUMENT">Supporting Document</option>
            </select>
          </div>

          <div>
            <label htmlFor="documentup-compliance-domain" className="block font-semibold text-slate-700 mb-1">Compliance Domain</label>
            <select id="documentup-compliance-domain"
              value={category}
              onChange={e => setCategory(e.target.value as any)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
            >
              <option value="GST">GST</option>
              <option value="INCOME_TAX">Income Tax</option>
              <option value="MCA">MCA (Companies Act)</option>
              <option value="PAYROLL">Payroll (EPFO / ESIC / PT)</option>
              <option value="CORPORATE">Corporate / Legal</option>
            </select>
          </div>
        </div>

        <div className="text-xs">
          <label htmlFor="documentup-map-to-compliance-obligation-opt" className="block font-semibold text-slate-700 mb-1">
            Map to Compliance Obligation (Optional)
          </label>
          <select id="documentup-map-to-compliance-obligation-opt"
            value={complianceId}
            onChange={e => setComplianceId(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
          >
            <option value="">-- No specific procedure mapping --</option>
            {compliances.map(c => (
              <option key={c.id} value={c.id}>
                {c.code} — {c.name} ({c.dueDate})
              </option>
            ))}
          </select>
        </div>

        <div className="text-xs">
          <label htmlFor="documentup-tags-comma-separated" className="block font-semibold text-slate-700 mb-1">Tags (Comma-separated)</label>
          <input id="documentup-tags-comma-separated"
            type="text"
            value={tagInput}
            onChange={e => setTagInput(e.target.value)}
            placeholder="e.g. FY 24-25, Paid Challan, Director Signed"
            className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
          />
        </div>

        {/* Security Note */}
        <p className="text-[11px] text-slate-500 italic">
          * Cloud Object Storage: Documents are stored with AES-256 server-side encryption with strict role-based access control.
        </p>

        {/* Submit Button */}
        <div className="pt-2 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isUploading}
            className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-lg shadow-2xs transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <UploadCloud size={14} />
            <span>{isUploading ? 'Encrypting & Storing...' : 'Upload Document'}</span>
          </button>
        </div>
      </form>
    </Modal>
  );
};
