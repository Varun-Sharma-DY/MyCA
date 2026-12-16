import React from 'react';
import { UPLOAD_STEP_LABELS } from '../../../constants/recordUpload';
import { StepProgress } from '../../ui/StepProgress';

interface UploadStepIndicatorProps {
  step: 1 | 2 | 3 | 4 | 5;
}

/** Five-step upload progress: done steps are checked, the current one is named, the rest are counted. */
export const UploadStepIndicator: React.FC<UploadStepIndicatorProps> = ({ step }) => (
  <StepProgress steps={UPLOAD_STEP_LABELS.map(s => s.label)} current={step - 1} compact className="pb-1" />
);
