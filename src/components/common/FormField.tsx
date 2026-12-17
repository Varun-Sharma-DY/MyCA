import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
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

/**
 * Label above the control, optional helper text, an expandable "why we ask",
 * and an inline error that is linked to the control (aria-invalid +
 * aria-describedby) so assistive technology announces it with the field.
 */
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
  const describedBy = [description ? `desc-${id}` : '', error ? `error-${id}` : ''].filter(Boolean).join(' ') || undefined;

  // Link the single control child to its help and error text.
  const isControl = React.isValidElement(children) && typeof children.type === 'string' && ['input', 'select', 'textarea'].includes(children.type);
  const control = isControl && React.isValidElement(children)
    ? React.cloneElement(children as React.ReactElement<Record<string, unknown>>, {
        'aria-invalid': error ? true : (children.props as Record<string, unknown>)['aria-invalid'],
        'aria-describedby': describedBy ?? (children.props as Record<string, unknown>)['aria-describedby'],
        'aria-required': required || undefined
      })
    : children;

  return (
    <div className="space-y-1.5" id={`field-container-${id}`}>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="block text-[13px] font-semibold text-slate-800">
          {label}
          {required && <span className="ml-1 text-rose-600" aria-hidden="true">*</span>}
          {required && <span className="sr-only"> (required)</span>}
        </label>

        {whyWeAsk && (
          <button
            type="button"
            onClick={() => setShowWhy(!showWhy)}
            className="inline-flex items-center gap-1 rounded px-1 text-xs font-semibold text-indigo-700 hover:text-indigo-900"
            aria-expanded={showWhy}
            aria-controls={`why-desc-${id}`}
          >
            <HelpCircle size={13} className="shrink-0" aria-hidden="true" />
            <span>Why we ask</span>
          </button>
        )}
      </div>

      <AnimatePresence initial={false}>
        {showWhy && whyWeAsk && (
          <motion.div
            id={`why-desc-${id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="flex items-start gap-2 rounded-xl border border-indigo-100 bg-indigo-50/80 p-2.5 text-xs text-indigo-950">
              <HelpCircle size={15} className="mt-0.5 shrink-0 text-indigo-600" aria-hidden="true" />
              <div>
                <span className="font-semibold">Why this matters for compliance: </span>
                {whyWeAsk}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div>{control}</div>

      {/* Hints sit under the field, so fields line up across a two-column form */}
      {description && (
        <p id={`desc-${id}`} className="text-xs leading-relaxed text-slate-500">{description}</p>
      )}

      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            key={error}
            id={`error-${id}`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -2 }}
            transition={{ duration: 0.16 }}
            className="flex items-start gap-1.5 pt-0.5 text-xs font-medium text-rose-700"
            role="alert"
          >
            <AlertTriangle size={13} className="mt-px shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};
