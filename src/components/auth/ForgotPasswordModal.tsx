import React, { useEffect, useState } from 'react';
import { Mail, MailCheck } from 'lucide-react';
import { isValidEmail } from '../../utils/validation';
import { authService } from '../../services';
import { isDemoMode } from '../../config/appConfig';
import { Modal } from '../common/Modal';
import { FormField } from '../common/FormField';
import { Button } from '../ui/Button';

interface ForgotPasswordModalProps {
  isOpen: boolean;
  email: string;
  onEmailChange: (email: string) => void;
  onClose: () => void;
}

/**
 * Requests password-reset instructions through the auth service. The
 * confirmation shown is the service's own response, and only appears after
 * the request has completed.
 */
export const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({
  isOpen,
  email,
  onEmailChange,
  onClose
}) => {
  const [status, setStatus] = useState<'idle' | 'pending' | 'sent'>('idle');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (isOpen) { setStatus('idle'); setMessage(null); setError(undefined); }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !isValidEmail(email)) {
      setError('Enter a valid email address, for example name@company.com.');
      return;
    }
    setError(undefined);
    setStatus('pending');
    try {
      const msg = await authService.forgotPassword(email.trim());
      setMessage(msg);
      setStatus('sent');
    } catch (err) {
      setStatus('idle');
      setError((err as Error)?.message || 'We could not request a reset right now. Please try again.');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Reset your password" description="We'll send reset instructions to the email address on your account." maxWidth="sm" id="forgot-password-dialog">
      {status === 'sent' && message ? (
        <div className="text-center animate-in fade-in zoom-in-95">
          <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-200">
            <MailCheck size={22} aria-hidden="true" />
          </span>
          <p className="text-sm font-semibold text-slate-900" role="status">{message}</p>
          {isDemoMode() && (
            <p className="mt-2 text-xs text-slate-500">This is a demonstration build, so no email is actually delivered. Use a demo account to sign in.</p>
          )}
          <div className="mt-5 flex justify-center">
            <Button variant="secondary" onClick={onClose}>Back to sign in</Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <FormField id="forgot-email" label="Email address" required error={error}>
            <div className="relative">
              <input
                id="forgot-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={e => { onEmailChange(e.target.value); if (error) setError(undefined); }}
                placeholder="e.g. name@company.in"
                aria-invalid={!!error}
                aria-describedby={error ? 'error-forgot-email' : undefined}
                className="h-11 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-3 text-[13px] text-slate-900 placeholder:text-slate-400"
              />
              <Mail size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            </div>
          </FormField>
          <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
            <Button variant="ghost" onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="primary" status={status === 'pending' ? 'pending' : 'idle'} pendingLabel="Requesting…">
              Send reset instructions
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};
