import React, { useState } from 'react';
import { AlertCircle, Eye, EyeOff, Lock } from 'lucide-react';

interface AuthPasswordFieldProps {
  id: string;
  label: string;
  autoComplete?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  /** Optional helper text shown under the field when there is no error (e.g. "Must be at least 8 characters"). */
  helperText?: string;
  /** Optional content rendered to the right of the label (e.g. the "Forgot password?" link). */
  headerRight?: React.ReactNode;
  /** Only the original Login password field exposed an aria-label on its show/hide toggle. */
  toggleAriaLabel?: (visible: boolean) => string;
}

/**
 * Labeled password input with a leading lock icon, show/hide toggle, and
 * inline error/helper text — matches the auth-form password field pattern
 * from the original LoginPage.tsx exactly.
 */
export const AuthPasswordField: React.FC<AuthPasswordFieldProps> = ({
  id,
  label,
  autoComplete,
  value,
  onChange,
  placeholder,
  error,
  helperText,
  headerRight,
  toggleAriaLabel
}) => {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label htmlFor={id} className="block text-xs font-semibold text-slate-300">
          {label} <span className="text-rose-400">*</span>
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
          placeholder={placeholder}
          className={`w-full pl-9 pr-10 py-2.5 text-xs rounded-lg bg-slate-900 border ${
            error ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-700 focus:ring-indigo-500'
          } text-white placeholder:text-slate-500 focus:outline-none focus:ring-2`}
        />
        <Lock size={14} className="absolute left-3 top-3 text-slate-500" />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          className="absolute right-3 top-3 text-slate-400 hover:text-slate-200 transition-colors"
          aria-label={toggleAriaLabel ? toggleAriaLabel(visible) : undefined}
        >
          {visible ? <EyeOff size={14} /> : <Eye size={14} />}
        </button>
      </div>
      {error ? (
        <p className="mt-1 text-[11px] text-rose-400 flex items-center gap-1">
          <AlertCircle size={12} />
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p className="mt-1 text-[10px] text-slate-400">{helperText}</p>
      ) : null}
    </div>
  );
};
