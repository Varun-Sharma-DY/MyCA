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
  // Entering a child element fires leave on the parent: count enters and
  // leaves so the highlight doesn't flicker while the file moves over it.
  const depth = useRef(0);

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    depth.current += 1;
    setIsDragging(true);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDragLeave = () => {
    depth.current = Math.max(0, depth.current - 1);
    if (depth.current === 0) setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    depth.current = 0;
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
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-[border-color,background-color,scale] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          isDragging
            ? 'scale-[1.01] border-indigo-500 bg-indigo-50/60'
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
            <p className="font-bold text-slate-900">Reading your file…</p>
            <p className="text-[11px] text-slate-500">
              Computing its fingerprint so later changes can be spotted.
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
            {/* The cloud lifts toward the file being dragged in */}
            <div className={`w-12 h-12 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3 transition-[translate,scale] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${isDragging ? '-translate-y-[3px] scale-[1.06]' : ''}`}>
              <UploadCloud size={24} aria-hidden="true" />
            </div>
            <p className="text-sm font-bold text-slate-800">
              {isDragging ? 'Drop the file to add it' : 'Click to browse or drag and drop record file'}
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
