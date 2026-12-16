import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { AuthTextField } from './AuthTextField';
import { AuthPasswordField } from './AuthPasswordField';
import { UseLoginFormResult } from '../../hooks/useLoginForm';

interface LoginFormProps {
  form: UseLoginFormResult;
  onForgotPassword: (currentEmail: string) => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ form, onForgotPassword }) => {
  return (
    <form className="space-y-4" onSubmit={form.handleSubmit} noValidate>
      <AuthTextField
        id="login-email"
        label="Email Address"
        icon={Mail}
        type="email"
        autoComplete="email"
        value={form.loginEmail}
        onChange={form.updateLoginEmail}
        placeholder="director@enterprise.in"
        error={form.fieldErrors.loginEmail}
      />

      <AuthPasswordField
        id="login-password"
        label="Password"
        autoComplete="current-password"
        value={form.loginPassword}
        onChange={form.updateLoginPassword}
        placeholder="••••••••"
        error={form.fieldErrors.loginPassword}
        toggleAriaLabel={visible => (visible ? 'Hide password' : 'Show password')}
        headerRight={
          <button
            type="button"
            onClick={() => onForgotPassword(form.loginEmail)}
            className="text-[11px] text-indigo-400 hover:text-indigo-300 hover:underline transition-colors"
          >
            Forgot password?
          </button>
        }
      />

      {/* Remember Me Checkbox */}
      <div className="flex items-center justify-between pt-1">
        <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-slate-300">
          <input
            type="checkbox"
            checked={form.rememberMe}
            onChange={e => form.setRememberMe(e.target.checked)}
            className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-slate-900"
          />
          <span>Remember me on this device</span>
        </label>
      </div>

      {/* Submit Action */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={form.isLoading}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-semibold text-xs shadow-md shadow-indigo-600/20 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <span>{form.isLoading ? 'Authenticating Workspace...' : 'Log In'}</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </form>
  );
};
