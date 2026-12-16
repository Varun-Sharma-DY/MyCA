import { useState, useEffect } from 'react';
import {
  RecordCategory,
  RecordPeriod,
  BusinessRecordItem,
  ExtractedSummary
} from '../types';
import { RECORD_CATEGORIES, RECORD_PERIODS } from '../api/mockData/sampleBusinessRecords';
import { useBusiness } from '../context/BusinessContext';
import { useAuth } from '../context/AuthContext';
import { recordsService } from '../services';
import { documentIntelligenceService } from '../services/documentIntelligenceService';
import { simulateExtraction, normalizeFileFormat, formatFileSize, UploadFileFormat } from '../utils/recordExtraction';

export interface SelectedUploadFile {
  name: string;
  sizeFormatted: string;
  format: UploadFileFormat;
}

interface UseRecordUploadWizardArgs {
  isOpen: boolean;
  initialCategory?: RecordCategory;
  initialPeriod?: RecordPeriod;
  onUploadSuccess: (record: BusinessRecordItem) => void;
  onClose: () => void;
}

/**
 * Owns all step/form state and handlers for the Record Upload wizard,
 * extracted verbatim from RecordUploadModal.tsx.
 */
export function useRecordUploadWizard({
  isOpen,
  initialCategory,
  initialPeriod,
  onUploadSuccess,
  onClose
}: UseRecordUploadWizardArgs) {
  const { activeBusiness } = useBusiness();
  const { user } = useAuth();

  // Stepper: 1: Type -> 2: Period -> 3: Account/Source -> 4: File & Extract -> 5: Confirm
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Form State
  const [selectedCategory, setSelectedCategory] = useState<RecordCategory>(initialCategory || 'BANK_RECORDS');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('Primary Current Account Statement');
  const [selectedPeriod, setSelectedPeriod] = useState<RecordPeriod>(initialPeriod || RECORD_PERIODS[0]);
  const [isCustomPeriod, setIsCustomPeriod] = useState<boolean>(false);
  const [customStartDate, setCustomStartDate] = useState<string>('2026-04-01');
  const [customEndDate, setCustomEndDate] = useState<string>('2026-04-30');

  // Bank Specific Details
  const [bankName, setBankName] = useState<string>('HDFC Bank');
  const [accountType, setAccountType] = useState<string>('Current');
  const [maskedAccountLast4, setMaskedAccountLast4] = useState<string>('4821');

  // Non-bank Source
  const [customSource, setCustomSource] = useState<string>('Tally Invoicing Module / Billing ERP');

  // File & Extraction
  const [selectedFile, setSelectedFile] = useState<SelectedUploadFile | null>(null);
  const [isExtracting, setIsExtracting] = useState<boolean>(false);
  const [extractedData, setExtractedData] = useState<ExtractedSummary | null>(null);
  const [existingVersionNotice, setExistingVersionNotice] = useState<string | null>(null);

  // Confirmation
  const [confirmedAccuracy, setConfirmedAccuracy] = useState<boolean>(false);
  const [notes, setNotes] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Reset or update when modal opens
  useEffect(() => {
    if (isOpen) {
      if (initialCategory) setSelectedCategory(initialCategory);
      if (initialPeriod) setSelectedPeriod(initialPeriod);
      setStep(1);
      setConfirmedAccuracy(false);
      setErrorMessage(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialCategory, initialPeriod]);

  // Update subcategories when category changes
  useEffect(() => {
    const catMeta = RECORD_CATEGORIES.find(c => c.id === selectedCategory);
    if (catMeta && catMeta.subcategories.length > 0) {
      setSelectedSubcategory(catMeta.subcategories[0]);
    }
  }, [selectedCategory]);

  const currentCategoryMeta = RECORD_CATEGORIES.find(c => c.id === selectedCategory);

  const handleProcessFile = (file: File) => {
    const formatNorm = normalizeFileFormat(file.name);
    const formattedSize = formatFileSize(file.size);

    setSelectedFile({
      name: file.name,
      sizeFormatted: formattedSize,
      format: formatNorm
    });

    // Simulate system extraction
    setIsExtracting(true);
    setTimeout(async () => {
      const summary = simulateExtraction(selectedCategory);
      setExtractedData(summary);
      setIsExtracting(false);

      // Check existing version
      const existingRecords = await recordsService.getRecords(activeBusiness?.id || 'demo-b1', selectedPeriod.code);
      const matched = existingRecords.find(r => r.category === selectedCategory && r.isCurrentVersion);
      if (matched) {
        setExistingVersionNotice(
          `Version ${matched.version} already exists for ${selectedPeriod.label} (${matched.name}). Submitting will register Version ${matched.version + 1}, preserving Version ${matched.version} in the audit history.`
        );
      } else {
        setExistingVersionNotice(null);
      }

      setStep(5);
    }, 600);
  };

  const handleSubmitFinal = async () => {
    if (!confirmedAccuracy) {
      setErrorMessage('You must confirm the accuracy declaration before submitting.');
      return;
    }

    if (!selectedFile) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    const accountSourceStr = selectedCategory === 'BANK_RECORDS'
      ? `${bankName} - ${accountType} (XXXX ${maskedAccountLast4})`
      : customSource;

    const periodPayload: RecordPeriod = isCustomPeriod ? {
      id: `period-${customStartDate}`,
      label: `${customStartDate} to ${customEndDate}`,
      code: customStartDate.substring(0, 7),
      financialYear: 'FY 2026-27',
      startDate: customStartDate,
      endDate: customEndDate
    } : selectedPeriod;

    try {
      const { record } = await recordsService.uploadRecord({
        businessId: activeBusiness?.id || 'demo-b1',
        name: selectedFile.name,
        category: selectedCategory,
        subcategory: selectedSubcategory,
        period: periodPayload,
        accountSource: accountSourceStr,
        accountIdentifierMasked: selectedCategory === 'BANK_RECORDS' ? `XXXX ${maskedAccountLast4}` : undefined,
        // The upload picker accepts PNG/JPG, but BusinessRecordItem['format'] only has 'IMAGE'.
        // The original component passed these through untyped (`any`); the cast keeps the
        // exact same stored value while making the mismatch visible for a future type fix.
        format: selectedFile.format as BusinessRecordItem['format'],
        fileSizeFormatted: selectedFile.sizeFormatted,
        notes: notes || undefined,
        extractedSummary: extractedData || undefined,
        userConfirmedAccuracy: true,
        uploadedByUserName: user?.fullName || 'Authorized Signatory'
      });

      // New record gets structured fields immediately; important ones await the user's confirmation.
      await documentIntelligenceService.seedForUploadedRecord(record);
      onUploadSuccess(record);
      onClose();
    } catch (err: any) {
      setErrorMessage(err?.message || 'Failed to complete record storage.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    step,
    setStep,
    selectedCategory,
    setSelectedCategory,
    selectedSubcategory,
    setSelectedSubcategory,
    selectedPeriod,
    setSelectedPeriod,
    isCustomPeriod,
    setIsCustomPeriod,
    customStartDate,
    setCustomStartDate,
    customEndDate,
    setCustomEndDate,
    bankName,
    setBankName,
    accountType,
    setAccountType,
    maskedAccountLast4,
    setMaskedAccountLast4,
    customSource,
    setCustomSource,
    selectedFile,
    isExtracting,
    extractedData,
    existingVersionNotice,
    confirmedAccuracy,
    setConfirmedAccuracy,
    notes,
    setNotes,
    isSubmitting,
    errorMessage,
    currentCategoryMeta,
    handleProcessFile,
    handleSubmitFinal
  };
}

export type UseRecordUploadWizardResult = ReturnType<typeof useRecordUploadWizard>;
