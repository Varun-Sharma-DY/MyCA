import React from 'react';
import { Modal } from './Modal';
import { AlertCircle, ShieldAlert } from 'lucide-react';
import { Button } from '../ui/Button';
import { HoldToConfirmButton } from '../ui/HoldToConfirmButton';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /**
   * Destructive confirmations use press-and-hold (keyboard: hold Space or
   * Enter; assistive technology activates directly), and keep Cancel as the
   * default focus so an accidental Enter does nothing harmful.
   */
  isDestructive?: boolean;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  isDestructive = false
}) => {
  const confirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="sm" id="confirm-dialog">
      <div className="text-center sm:text-left">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start">
          <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ring-1 ${
            isDestructive ? 'bg-rose-50 text-rose-600 ring-rose-200' : 'bg-indigo-50 text-indigo-600 ring-indigo-200'
          }`}>
            {isDestructive ? <ShieldAlert size={22} aria-hidden="true" /> : <AlertCircle size={22} aria-hidden="true" />}
          </div>
          <div className="min-w-0">
            <h3 className="text-base font-bold text-slate-900">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{message}</p>
            {isDestructive && (
              <p className="mt-2 text-xs font-medium text-slate-500">Press and hold the red button to confirm.</p>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={onClose} data-autofocus="">
            {cancelLabel}
          </Button>
          {isDestructive ? (
            <HoldToConfirmButton onConfirm={confirm}>{confirmLabel}</HoldToConfirmButton>
          ) : (
            <Button variant="primary" onClick={confirm}>{confirmLabel}</Button>
          )}
        </div>
      </div>
    </Modal>
  );
};
