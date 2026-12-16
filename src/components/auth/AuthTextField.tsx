import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, type LucideIcon } from 'lucide-react';

interface AuthTextFieldProps {
  id: string;
  label: string;
  icon: LucideIcon;
  type?: string;
  autoComplete?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
}

export const AUTH_INPUT =
  'w-full h-11 rounded-xl border bg-slate-950/50 text-[13px] text-white placeholder:text-slate-500 shadow-[inset_0_1px_2px_rgb(0_0_0/0.3)] transition-[border-color,box-shadow,background-color] focus:bg-slate-950/70';

/** Inline error under an auth field, animated in and linked to the input. */
export const AuthFieldError: React.FC<{ id: string; error?: string }> = ({ id, error }) => (
  <AnimatePresence initial={false}>
    {error && (
      <motion.p
        key={error}
        id={id}
        initial={{ opacity: 0, y: -3 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.16 }}
        className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-rose-300"
        role="alert"
      >
        <AlertCircle size={13} className="mt-px shrink-0" aria-hidden="true" />
        <span>{error}</span>
      </motion.p>
    )}
  </AnimatePresence>
);

/**
 * Labelled auth input: label above, leading icon, progressive validation on
 * blur, and an error linked through aria-describedby.
 */
export const AuthTextField: React.FC<AuthTextFieldProps> = ({
  id,
  label,
  icon: Icon,
  type = 'text',
  autoComplete,
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  required = true,
  inputMode
}) => {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-slate-200">
        {label} {required && <span className="text-rose-300" aria-hidden="true">*</span>}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
          inputMode={inputMode}
          autoComplete={autoComplete}
          value={value}
          onChange={e => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${AUTH_INPUT} pl-10 pr-3 ${error ? 'border-rose-400/70' : 'border-white/10 hover:border-white/20'}`}
        />
        <Icon size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
      </div>
      <AuthFieldError id={`${id}-error`} error={error} />
    </div>
  );
};
