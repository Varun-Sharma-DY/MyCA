import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { AuthTextField } from './AuthTextField';
import { AuthPasswordField } from './AuthPasswordField';
import { UseLoginFormResult } from '../../hooks/useLoginForm';
import { Button } from '../ui/Button';

interface LoginFormProps {
  form: UseLoginFormResult;
  onForgotPassword: (currentEmail: string) => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ form, onForgotPassword }) => {
  return (
    <form className="space-y-4" onSubmit={form.handleSubmit} noValidate aria-label="Log in">
      <AuthTextField
        id="login-email"
        label="Email address"
        icon={Mail}
        type="email"
        inputMode="email"
        autoComplete="email"
        value={form.loginEmail}
        onChange={form.updateLoginEmail}
        onBlur={() => form.validateOnBlur('loginEmail')}
        placeholder="e.g. director@company.in"
        error={form.fieldErrors.loginEmail}
      />

      <AuthPasswordField
        id="login-password"
        label="Password"
        autoComplete="current-password"
        value={form.loginPassword}
        onChange={form.updateLoginPassword}
        placeholder="Your password"
        error={form.fieldErrors.loginPassword}
        toggleAriaLabel={visible => (visible ? 'Hide password' : 'Show password')}
        headerRight={
          <button
            type="button"
            onClick={() => onForgotPassword(form.loginEmail)}
            className="rounded text-[11.5px] font-semibold text-teal-300 transition-colors hover:text-teal-200"
          >
            Forgot password?
          </button>
        }
      />

      <label className="flex cursor-pointer select-none items-center gap-2.5 pt-1 text-xs text-slate-300">
        <input
          type="checkbox"
          checked={form.rememberMe}
          onChange={e => form.setRememberMe(e.target.checked)}
          className="h-4 w-4 rounded border-white/20 bg-slate-950/60 accent-indigo-500"
        />
        <span>Keep me signed in on this device</span>
      </label>

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          magnetic
          status={form.isLoading ? 'pending' : 'idle'}
          pendingLabel="Signing you in…"
          trailingIcon={<ArrowRight size={16} aria-hidden="true" />}
        >
          Log in
        </Button>
      </div>
    </form>
  );
};
