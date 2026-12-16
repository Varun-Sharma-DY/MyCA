import React, { useRef, useState } from 'react';
import { ArrowLeft, UploadCloud, FileText } from 'lucide-react';
import { SelectedUploadFile } from '../../../hooks/useRecordUploadWizard';

interface RecordFileStepProps {
  selectedFile: SelectedUploadFile | null;
  isExtracting: boolean;
  onFileSelected: (file: File) => void;
  onBack: () => void;
}

export const RecordFileStep: React.FC<RecordFileStepProps> = ({
  selectedFile,
  isExtracting,
  onFileSelected,
  onBack
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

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
      onFileSelected(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelected(e.target.files[0]);
    }
  };

  return (
    <div className="space-y-4">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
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
          onChange={handleFileSelect}
          className="hidden"
          accept=".pdf,.csv,.xlsx,.xls,.xml,.json,.zip,.png,.jpg"
        />

        {isExtracting ? (
          <div className="flex flex-col items-center py-4 space-y-2">
            <div className="w-10 h-10 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin" />
            <p className="font-bold text-slate-900">Parsing and extracting records...</p>
            <p className="text-[11px] text-slate-500">
              Running optical and columnar structure extraction algorithms.
            </p>
          </div>
        ) : selectedFile ? (
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <FileText size={20} />
            </div>
            <div className="text-left">
              <p className="font-bold text-slate-900">{selectedFile.name}</p>
              <p className="text-[11px] text-slate-500">{selectedFile.sizeFormatted} • Click to select another</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
              <UploadCloud size={24} />
            </div>
            <p className="text-sm font-bold text-slate-800">
              Click to browse or drag and drop record file
            </p>
            <p className="text-[11px] text-slate-500 mt-1">
              Supports PDF, Excel (.xlsx/.xls), CSV, XML, JSON (max 25 MB)
            </p>
          </div>
        )}
      </div>

      <div className="pt-2 flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg font-semibold"
        >
          <ArrowLeft size={13} />
          <span>Back</span>
        </button>
      </div>
    </div>
  );
};
