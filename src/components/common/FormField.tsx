import React, { useState } from 'react';
import { HelpCircle, AlertTriangle } from 'lucide-react';

interface FormFieldProps {
  id: string;
  label: string;
  description?: string;
  whyWeAsk?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  description,
  whyWeAsk,
  error,
  required,
  children
}) => {
  const [showWhy, setShowWhy] = useState(false);

  return (
    <div className="space-y-1.5" id={`field-container-${id}`}>
      <div className="flex items-center justify-between">
        <label
          htmlFor={id}
          className="block text-sm font-semibold text-slate-800"
        >
          {label}
          {required && <span className="text-rose-500 ml-1" aria-hidden="true">*</span>}
        </label>

        {whyWeAsk && (
          <button
            type="button"
            onClick={() => setShowWhy(!showWhy)}
            className="inline-flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800 font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500 rounded px-1"
            aria-expanded={showWhy}
            aria-controls={`why-desc-${id}`}
          >
            <HelpCircle size={13} className="shrink-0" />
            <span>Why ask this?</span>
          </button>
        )}
      </div>

      {description && (
        <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
      )}

      {showWhy && whyWeAsk && (
        <div
          id={`why-desc-${id}`}
          className="p-2.5 rounded-lg bg-indigo-50/80 border border-indigo-100 text-xs text-indigo-900 flex items-start gap-2"
        >
          <HelpCircle size={15} className="shrink-0 text-indigo-600 mt-0.5" />
          <div>
            <span className="font-semibold text-indigo-950">Statutory Compliance Impact: </span>
            {whyWeAsk}
          </div>
        </div>
      )}

      <div>{children}</div>

      {error && (
        <p
          id={`error-${id}`}
          className="text-xs text-rose-600 font-medium flex items-center gap-1 pt-0.5"
          role="alert"
        >
          <AlertTriangle size={12} className="shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};
