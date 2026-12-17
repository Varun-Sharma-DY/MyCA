import React from 'react';
import { Modal } from '../common/Modal';
import { RecordCategory, RecordPeriod, BusinessRecordItem } from '../../types';
import { AlertTriangle } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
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
  const reduce = useReducedMotion();
  const prev = React.useRef(wizard.step);
  const direction = wizard.step >= prev.current ? 1 : -1;
  React.useEffect(() => { prev.current = wizard.step; }, [wizard.step]);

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
          <div role="alert" className="flex items-center gap-2 rounded-xl bg-rose-50 p-3 text-rose-800 ring-1 ring-rose-200">
            <AlertTriangle size={14} className="shrink-0 text-rose-600" />
            <span>{wizard.errorMessage}</span>
          </div>
        )}

        <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={wizard.step}
          initial={reduce ? { opacity: 0 } : { opacity: 0, x: 16 * direction }}
          animate={{ opacity: 1, x: 0, transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] } }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, x: -10 * direction, transition: { duration: 0.1 } }}
        >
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
            duplicateNotice={wizard.duplicateNotice}
            notes={wizard.notes}
            onChangeNotes={wizard.setNotes}
            confirmedAccuracy={wizard.confirmedAccuracy}
            onChangeConfirmedAccuracy={wizard.setConfirmedAccuracy}
            isSubmitting={wizard.isSubmitting}
            onBack={() => wizard.setStep(4)}
            onSubmit={wizard.handleSubmitFinal}
          />
        )}
        </motion.div>
        </AnimatePresence>
      </div>
    </Modal>
  );
};
