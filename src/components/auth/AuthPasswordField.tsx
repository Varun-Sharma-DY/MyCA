import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Eye, EyeOff, Lock, Check } from 'lucide-react';
import { AUTH_INPUT, AuthFieldError } from './AuthTextField';
import { ICON_SWAP } from '../ui/motionTokens';

interface AuthPasswordFieldProps {
  id: string;
  label: string;
  autoComplete?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  error?: string;
  /** Optional helper text shown under the field when there is no error (e.g. "Must be at least 8 characters"). */
  helperText?: string;
  /** When set, the helper turns into a live check once the value has at least this many characters. */
  minLength?: number;
  /** Optional content rendered to the right of the label (e.g. the "Forgot password?" link). */
  headerRight?: React.ReactNode;
  toggleAriaLabel?: (visible: boolean) => string;
}

/**
 * Labelled password input with show/hide toggle (icon cross-fades between
 * states), progressive validation on blur, and live length feedback.
 */
export const AuthPasswordField: React.FC<AuthPasswordFieldProps> = ({
  id,
  label,
  autoComplete,
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  helperText,
  minLength,
  headerRight,
  toggleAriaLabel
}) => {
  const [visible, setVisible] = useState(false);
  const meetsLength = minLength !== undefined && value.length >= minLength;

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label htmlFor={id} className="block text-xs font-semibold text-slate-200">
          {label} <span className="text-rose-300" aria-hidden="true">*</span>
        </label>
        {headerRight}
      </div>
      <div className="relative">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          value={value}
          onChange={e => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          required
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : helperText ? `${id}-help` : undefined}
          className={`${AUTH_INPUT} pl-10 pr-11 ${error ? 'border-rose-400/70' : 'border-white/10 hover:border-white/20'}`}
        />
        <Lock size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          aria-label={toggleAriaLabel ? toggleAriaLabel(visible) : visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={visible ? 'off' : 'on'} {...ICON_SWAP} className="flex">
              {visible ? <EyeOff size={15} /> : <Eye size={15} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
      {error ? (
        <AuthFieldError id={`${id}-error`} error={error} />
      ) : helperText ? (
        <p id={`${id}-help`} className={`mt-1.5 flex items-center gap-1.5 text-[11.5px] transition-colors ${meetsLength ? 'text-teal-300' : 'text-slate-400'}`}>
          {minLength !== undefined && (
            <span className={`flex h-3.5 w-3.5 items-center justify-center rounded-full transition-colors ${meetsLength ? 'bg-teal-400 text-slate-950' : 'ring-1 ring-slate-500'}`} aria-hidden="true">
              {meetsLength && <Check size={10} strokeWidth={3.5} />}
            </span>
          )}
          {helperText}
        </p>
      ) : null}
    </div>
  );
};
