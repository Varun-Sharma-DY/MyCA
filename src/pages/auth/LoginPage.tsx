import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useAuth } from '../../context/AuthContext';
import { AlertCircle, X, ShieldCheck, Layers, GitCompareArrows, History } from 'lucide-react';
import { useLoginForm } from '../../hooks/useLoginForm';
import { useSignupForm } from '../../hooks/useSignupForm';
import { LoginForm } from '../../components/auth/LoginForm';
import { SignupForm } from '../../components/auth/SignupForm';
import { DemoAccountsPanel } from '../../components/auth/DemoAccountsPanel';
import { ForgotPasswordModal } from '../../components/auth/ForgotPasswordModal';
import { BrandLogo } from '../../components/common/BrandLogo';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { AuthDocumentFan } from '../../components/ui/Glass3D';
import { EASE } from '../../components/ui/motionTokens';

interface LoginPageProps {
  initialMode?: 'LOGIN' | 'SIGNUP';
  onOpenTerms?: () => void;
  onOpenPrivacy?: () => void;
}

/** What the product actually does — taken from its own feature set, no claims. */
const CAPABILITIES = [
  { icon: ShieldCheck, title: 'Know what applies', text: 'Obligations worked out from your entity, registrations and scale, each with the law it comes from.' },
  { icon: Layers, title: 'Keep records together', text: 'Statements, registers and returns stored by period, with a fingerprint to detect later changes.' },
  { icon: GitCompareArrows, title: 'Catch differences early', text: 'Values from different sources compared side by side before you file.' },
  { icon: History, title: 'Prove what was done', text: 'An append-only history of filings, decisions and changes, and who made them.' }
];

export const LoginPage: React.FC<LoginPageProps> = ({
  initialMode = 'LOGIN',
  onOpenTerms,
  onOpenPrivacy
}) => {
  const { error, clearError } = useAuth();
  const reduce = useReducedMotion();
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
    <div className="login-canvas ink-surface relative min-h-[100dvh] overflow-hidden text-slate-100 selection:bg-teal-400/30 selection:text-white">
      {/* faint ledger grid for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        style={{ backgroundImage: 'linear-gradient(rgb(255 255 255 / 0.04) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.04) 1px, transparent 1px)', backgroundSize: '44px 44px' }}
      />

      <div className="relative mx-auto grid min-h-[100dvh] max-w-6xl items-center gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-8">
        {/* ── Brand story (desktop) ── */}
        <motion.section
          className="hidden lg:block"
          aria-label="About MyCA"
          initial={reduce ? false : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: EASE.out }}
        >
          <div className="flex items-center gap-3">
            <BrandLogo size={44} className="rounded-2xl" />
            <div>
              <p className="font-display text-2xl font-semibold tracking-tight text-white">MyCA</p>
              <p className="text-xs text-slate-400">Compliance workspace for Indian businesses</p>
            </div>
          </div>
          <h2 className="mt-8 max-w-md text-[2.4rem] font-semibold leading-[1.08] text-white">
            Every filing, record and decision — <span className="text-teal-300">in one accountable place.</span>
          </h2>
          <div className="relative -ml-6 mt-2 h-[300px]">
            <AuthDocumentFan className="absolute -left-2 -top-4 scale-[0.92] origin-top-left" />
          </div>
          <ul className="grid max-w-lg grid-cols-2 gap-x-6 gap-y-5">
            {CAPABILITIES.map(c => (
              <li key={c.title} className="flex gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-teal-300 ring-1 ring-white/10">
                  <c.icon size={15} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[13px] font-bold text-white">{c.title}</span>
                  <span className="block text-xs leading-relaxed text-slate-400">{c.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </motion.section>

        {/* ── Auth card ── */}
        <motion.div
          className="mx-auto w-full max-w-md"
          initial={reduce ? false : { opacity: 0, y: 14, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.55, ease: EASE.out, delay: reduce ? 0 : 0.08 }}
        >
          {/* Compact brand for small screens */}
          <div className="mb-6 text-center lg:hidden">
            <div className="inline-flex"><BrandLogo size={48} className="rounded-2xl" /></div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white">Welcome to MyCA</h1>
            <p className="mt-1 text-sm text-slate-400">Compliance, records and evidence for Indian businesses</p>
          </div>

          <div className="glass-ink rounded-[1.75rem] p-5 sm:p-8">
            <div className="mb-6 hidden lg:block">
              <h1 className="text-[1.65rem] font-semibold text-white">{authMode === 'LOGIN' ? 'Welcome back' : 'Create your account'}</h1>
              <p className="mt-1 text-sm text-slate-400">
                {authMode === 'LOGIN' ? 'Sign in to continue to your compliance workspace.' : 'Set up access first; your business details come next.'}
              </p>
            </div>

            <SegmentedControl
              variant="ink"
              fullWidth
              ariaLabel="Choose log in or sign up"
              value={authMode}
              onChange={v => switchTab(v)}
              options={[
                { value: 'LOGIN', label: 'Log in' },
                { value: 'SIGNUP', label: 'Sign up' }
              ]}
              className="mb-6"
            />

            {/* Service error */}
            <AnimatePresence initial={false}>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-xs text-rose-200" role="alert">
                    <AlertCircle size={15} className="mt-0.5 shrink-0 text-rose-300" aria-hidden="true" />
                    <span>{error}{authMode === 'LOGIN' ? ' Check the email and password and try again, or use a demo account below.' : ''}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {signupForm.oauthNotice && (
              <div className="mb-4 flex items-start justify-between gap-2 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-200" role="status">
                <div className="flex items-start gap-2">
                  <AlertCircle size={15} className="mt-0.5 shrink-0 text-amber-300" aria-hidden="true" />
                  <span>{signupForm.oauthNotice}</span>
                </div>
                <button
                  type="button"
                  onClick={signupForm.dismissOauthNotice}
                  className="rounded p-0.5 text-amber-300 hover:text-amber-100"
                  aria-label="Dismiss notice"
                >
                  <X size={14} />
                </button>
              </div>
            )}

            {/* Forms cross-fade with a short directional slide */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={authMode}
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: authMode === 'SIGNUP' ? 16 : -16 }}
                animate={{ opacity: 1, x: 0, transition: { duration: 0.24, ease: EASE.out } }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: authMode === 'SIGNUP' ? -12 : 12, transition: { duration: 0.14, ease: EASE.in } }}
              >
                {authMode === 'LOGIN' ? (
                  <LoginForm
                    form={loginForm}
                    onForgotPassword={currentEmail => {
                      setShowForgotPassword(true);
                      setForgotEmail(currentEmail);
                    }}
                  />
                ) : (
                  <SignupForm form={signupForm} onSwitchToLogin={() => switchTab('LOGIN')} />
                )}
              </motion.div>
            </AnimatePresence>

            <DemoAccountsPanel onSelectDemo={loginForm.handleQuickDemo} busy={loginForm.isLoading} />
          </div>

          <p className="mt-6 text-center text-[11.5px] text-slate-400">
            By continuing, you agree to our{' '}
            <button type="button" onClick={onOpenTerms} className="font-semibold text-slate-200 underline decoration-white/30 underline-offset-2 hover:decoration-white">
              Terms of Use
            </button>{' '}
            and{' '}
            <button type="button" onClick={onOpenPrivacy} className="font-semibold text-slate-200 underline decoration-white/30 underline-offset-2 hover:decoration-white">
              Privacy Policy
            </button>
            .
          </p>
        </motion.div>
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
