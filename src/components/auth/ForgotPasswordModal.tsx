import React, { useState } from 'react';
import { X } from 'lucide-react';
import { isValidEmail } from '../../utils/validation';

interface ForgotPasswordModalProps {
  isOpen: boolean;
  email: string;
  onEmailChange: (email: string) => void;
  onClose: () => void;
}

export const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({
  isOpen,
  email,
  onEmailChange,
  onClose
}) => {
  const [forgotStatus, setForgotStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !isValidEmail(email)) {
      setForgotStatus('Please enter a valid email address to reset your password.');
      return;
    }
    setForgotStatus(`A password reset link has been dispatched to ${email}. Please check your inbox within 5 minutes.`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-sm rounded-2xl bg-slate-800 border border-slate-700 p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-700">
          <h3 className="text-sm font-bold text-white">Reset Password</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleForgotPasswordSubmit} className="mt-4 space-y-4">
          <p className="text-xs text-slate-300">
            Enter your registered corporate or personal email address to receive password recovery instructions.
          </p>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={e => onEmailChange(e.target.value)}
              placeholder="name@company.in"
              className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {forgotStatus && (
            <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs">
              {forgotStatus}
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:bg-slate-700/60"
            >
              Close
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-xs"
            >
              Send Reset Link
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
