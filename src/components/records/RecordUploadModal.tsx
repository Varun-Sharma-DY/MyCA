import React from 'react';
import { Modal } from '../common/Modal';
import { RecordCategory, RecordPeriod, BusinessRecordItem } from '../../types';
import { AlertTriangle } from 'lucide-react';
import { useRecordUploadWizard } from '../../hooks/useRecordUploadWizard';
import { UploadStepIndicator } from './upload/UploadStepIndicator';
import { RecordTypeStep } from './upload/RecordTypeStep';
import { RecordPeriodStep } from './upload/RecordPeriodStep';
import { RecordSourceStep } from './upload/RecordSourceStep';
import { RecordFileStep } from './upload/RecordFileStep';
import { RecordReviewStep } from './upload/RecordReviewStep';

interface RecordUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: (record: BusinessRecordItem) => void;
  initialCategory?: RecordCategory;
  initialPeriod?: RecordPeriod;
}

export const RecordUploadModal: React.FC<RecordUploadModalProps> = ({
  isOpen,
  onClose,
  onUploadSuccess,
  initialCategory,
  initialPeriod
}) => {
  const wizard = useRecordUploadWizard({ isOpen, initialCategory, initialPeriod, onUploadSuccess, onClose });

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Upload Business Record"
      description="Provide authoritative company records, statements, registers, and receipts"
      maxWidth="lg"
      id="record-upload-modal"
    >
      <div className="space-y-4 text-xs">
        <UploadStepIndicator step={wizard.step} />

        {wizard.errorMessage && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 flex items-center gap-2">
            <AlertTriangle size={14} className="shrink-0 text-rose-600" />
            <span>{wizard.errorMessage}</span>
          </div>
        )}

        {wizard.step === 1 && (
          <RecordTypeStep
            selectedCategory={wizard.selectedCategory}
            onSelectCategory={wizard.setSelectedCategory}
            selectedSubcategory={wizard.selectedSubcategory}
            onSelectSubcategory={wizard.setSelectedSubcategory}
            currentCategoryMeta={wizard.currentCategoryMeta}
            onContinue={() => wizard.setStep(2)}
          />
        )}

        {wizard.step === 2 && (
          <RecordPeriodStep
            selectedPeriod={wizard.selectedPeriod}
            onSelectPeriod={wizard.setSelectedPeriod}
            isCustomPeriod={wizard.isCustomPeriod}
            onToggleCustomPeriod={wizard.setIsCustomPeriod}
            customStartDate={wizard.customStartDate}
            onChangeCustomStartDate={wizard.setCustomStartDate}
            customEndDate={wizard.customEndDate}
            onChangeCustomEndDate={wizard.setCustomEndDate}
            onBack={() => wizard.setStep(1)}
            onContinue={() => wizard.setStep(3)}
          />
        )}

        {wizard.step === 3 && (
          <RecordSourceStep
            selectedCategory={wizard.selectedCategory}
            bankName={wizard.bankName}
            onChangeBankName={wizard.setBankName}
            accountType={wizard.accountType}
            onChangeAccountType={wizard.setAccountType}
            maskedAccountLast4={wizard.maskedAccountLast4}
            onChangeMaskedAccountLast4={wizard.setMaskedAccountLast4}
            customSource={wizard.customSource}
            onChangeCustomSource={wizard.setCustomSource}
            onBack={() => wizard.setStep(2)}
            onContinue={() => wizard.setStep(4)}
          />
        )}

        {wizard.step === 4 && (
          <RecordFileStep
            selectedFile={wizard.selectedFile}
            isExtracting={wizard.isExtracting}
            onFileSelected={wizard.handleProcessFile}
            onBack={() => wizard.setStep(3)}
          />
        )}

        {wizard.step === 5 && wizard.selectedFile && (
          <RecordReviewStep
            selectedFile={wizard.selectedFile}
            extractedData={wizard.extractedData}
            existingVersionNotice={wizard.existingVersionNotice}
            notes={wizard.notes}
            onChangeNotes={wizard.setNotes}
            confirmedAccuracy={wizard.confirmedAccuracy}
            onChangeConfirmedAccuracy={wizard.setConfirmedAccuracy}
            isSubmitting={wizard.isSubmitting}
            onBack={() => wizard.setStep(4)}
            onSubmit={wizard.handleSubmitFinal}
          />
        )}
      </div>
    </Modal>
  );
};
