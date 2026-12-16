import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { AlertCircle, X } from 'lucide-react';
import { useLoginForm } from '../../hooks/useLoginForm';
import { useSignupForm } from '../../hooks/useSignupForm';
import { LoginForm } from '../../components/auth/LoginForm';
import { SignupForm } from '../../components/auth/SignupForm';
import { DemoAccountsPanel } from '../../components/auth/DemoAccountsPanel';
import { ForgotPasswordModal } from '../../components/auth/ForgotPasswordModal';
import { BrandLogo } from '../../components/common/BrandLogo';

interface LoginPageProps {
  initialMode?: 'LOGIN' | 'SIGNUP';
  onOpenTerms?: () => void;
  onOpenPrivacy?: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  initialMode = 'LOGIN',
  onOpenTerms,
  onOpenPrivacy
}) => {
  const { error, clearError } = useAuth();
  const [authMode, setAuthMode] = useState<'LOGIN' | 'SIGNUP'>(initialMode);

  const loginForm = useLoginForm();
  const signupForm = useSignupForm();

  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  const switchTab = (mode: 'LOGIN' | 'SIGNUP') => {
    setAuthMode(mode);
    clearError();
    loginForm.resetFieldErrors();
    signupForm.resetFieldErrors();
    signupForm.dismissOauthNotice();
  };

  return (
    <div className="login-canvas min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-center py-8 sm:py-12 px-4 sm:px-6 lg:px-8 selection:bg-indigo-500 selection:text-white">
      {/* Brand Header */}
      <div className="w-full sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="inline-flex">
          <BrandLogo size={48} className="rounded-xl border border-indigo-400/40 shadow-lg shadow-indigo-600/30" />
        </div>
        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
          MyCA Compliance OS
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-400">
          Compliance, records and evidence for Indian businesses
        </p>
      </div>

      {/* Main Authentication Container */}
      <div className="mt-6 w-full sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-slate-800/95 border border-slate-700/80 rounded-2xl shadow-2xl p-5 sm:p-8 backdrop-blur-sm">

          {/* Segmented Controls: LOGIN vs SIGN UP */}
          <div className="grid grid-cols-2 p-1 bg-slate-900/90 rounded-xl border border-slate-700/80 mb-6" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'LOGIN'}
              onClick={() => switchTab('LOGIN')}
              className={`py-2.5 text-xs font-bold rounded-lg transition-all ${
                authMode === 'LOGIN'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Log In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'SIGNUP'}
              onClick={() => switchTab('SIGNUP')}
              className={`py-2.5 text-xs font-bold rounded-lg transition-all ${
                authMode === 'SIGNUP'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Global API Error Alert */}
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-2">
              <AlertCircle size={15} className="shrink-0 text-rose-400 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* OAuth Status Notification */}
          {signupForm.oauthNotice && (
            <div className="mb-4 p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                <AlertCircle size={15} className="shrink-0 text-amber-400 mt-0.5" />
                <span>{signupForm.oauthNotice}</span>
              </div>
              <button
                type="button"
                onClick={signupForm.dismissOauthNotice}
                className="text-amber-400 hover:text-amber-200"
              >
                <X size={14} />
              </button>
            </div>
          )}

          {authMode === 'LOGIN' && (
            <LoginForm
              form={loginForm}
              onForgotPassword={currentEmail => {
                setShowForgotPassword(true);
                setForgotEmail(currentEmail);
              }}
            />
          )}

          {authMode === 'SIGNUP' && (
            <SignupForm form={signupForm} onSwitchToLogin={() => switchTab('LOGIN')} />
          )}

          <DemoAccountsPanel onSelectDemo={loginForm.handleQuickDemo} />
        </div>

        {/* Footer Legal Disclaimers */}
        <div className="mt-6 text-center text-[11px] text-slate-500 space-y-1">
          <p>
            By continuing, you agree to our{' '}
            <button
              type="button"
              onClick={onOpenTerms}
              className="text-indigo-400 hover:underline"
            >
              Terms of Use
            </button>{' '}
            and{' '}
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-indigo-400 hover:underline"
            >
              Privacy Policy
            </button>
            .
          </p>
        </div>
      </div>

      <ForgotPasswordModal
        isOpen={showForgotPassword}
        email={forgotEmail}
        onEmailChange={setForgotEmail}
        onClose={() => setShowForgotPassword(false)}
      />
    </div>
  );
};
