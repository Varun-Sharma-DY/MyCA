import React from 'react';
import { AlertCircle, type LucideIcon } from 'lucide-react';

interface AuthTextFieldProps {
  id: string;
  label: string;
  icon: LucideIcon;
  type?: string;
  autoComplete?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
}

/**
 * Labeled text input with a leading icon and inline error, matching the
 * auth-form field pattern from the original LoginPage.tsx exactly.
 */
export const AuthTextField: React.FC<AuthTextFieldProps> = ({
  id,
  label,
  icon: Icon,
  type = 'text',
  autoComplete,
  value,
  onChange,
  placeholder,
  error,
  required = true
}) => {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-slate-300 mb-1">
        {label} {required && <span className="text-rose-400">*</span>}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
          autoComplete={autoComplete}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full pl-9 pr-3 py-2.5 text-xs rounded-lg bg-slate-900 border ${
            error ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-700 focus:ring-indigo-500'
          } text-white placeholder:text-slate-500 focus:outline-none focus:ring-2`}
        />
        <Icon size={14} className="absolute left-3 top-3 text-slate-500" />
      </div>
      {error && (
        <p className="mt-1 text-[11px] text-rose-400 flex items-center gap-1">
          <AlertCircle size={12} />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};
