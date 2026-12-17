import React, { useEffect, useRef, useState } from 'react';
import { FileText, ShieldAlert, ShieldCheck, HardDrive, Users, Link2 } from 'lucide-react';
import { useBusiness } from '../../context/BusinessContext';
import { usePermissions } from '../../context/PermissionContext';
import { auditService } from '../../services/auditService';
import type { ChainVerification } from '../../types';
import { Button } from '../ui/Button';

const FACTS = [
  { icon: HardDrive, label: 'Where data lives', value: 'This browser only. Nothing is sent to a server.' },
  { icon: Users, label: 'Who can see what', value: 'Each member sees only what their role allows.' },
  { icon: Link2, label: 'Activity history', value: 'Entries are chained with SHA-256, so edits can be detected.' }
];

/** Plain statements about what this build really does with data, with a live integrity check. */
export const DataHandlingCard: React.FC<{ onOpenTerms: () => void }> = ({ onOpenTerms }) => {
  const { activeBusiness } = useBusiness();
  const { can } = usePermissions();
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<ChainVerification | null>(null);
  const [error, setError] = useState<string | null>(null);
  // The button itself confirms the outcome for a moment ("Intact" / "Broken").
  const [flash, setFlash] = useState<'success' | 'error' | null>(null);
  const flashTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(flashTimer.current), []);
  const canCheck = can('audit.view') && !!activeBusiness;

  const check = async () => {
    if (!activeBusiness) return;
    setChecking(true);
    setError(null);
    try {
      const verification = await auditService.verifyChain(activeBusiness.id);
      setResult(verification);
      setFlash(verification.ok ? 'success' : 'error');
      window.clearTimeout(flashTimer.current);
      flashTimer.current = window.setTimeout(() => setFlash(null), 1800);
    } catch (e) {
      setResult(null);
      setError((e as Error)?.message || 'The history could not be checked.');
    } finally {
      setChecking(false);
    }
  };

  return (
    <section aria-label="How your data is handled" className="glass space-y-3 rounded-2xl p-5 sm:p-6">
      <h3 className="flex items-center gap-2 border-b border-slate-900/[0.06] pb-3 text-[15px] font-bold text-slate-900">
        <ShieldCheck size={16} className="text-teal-600" aria-hidden="true" />
        How your data is handled
      </h3>
      <dl className="space-y-2.5">
        {FACTS.map(f => (
          <div key={f.label} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200/70">
              <f.icon size={15} aria-hidden="true" />
            </span>
            <div>
              <dt className="text-xs font-bold text-slate-900">{f.label}</dt>
              <dd className="text-xs text-slate-600">{f.value}</dd>
            </div>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        {canCheck && (
          <Button
            size="sm"
            variant="soft"
            onClick={check}
            status={checking ? 'pending' : flash ?? 'idle'}
            pendingLabel="Checking…"
            successLabel="Intact"
            errorLabel="Broken"
            leadingIcon={<ShieldCheck size={14} aria-hidden="true" />}
          >
            Check integrity
          </Button>
        )}
        <Button size="sm" variant="ghost" onClick={onOpenTerms} leadingIcon={<FileText size={14} aria-hidden="true" />}>
          Terms and privacy
        </Button>
      </div>
      {result && (result.ok ? (
        <p role="status" className="flex items-center gap-1.5 text-xs font-semibold text-teal-800">
          <ShieldCheck size={13} aria-hidden="true" />
          Intact: {result.checked} {result.checked === 1 ? 'entry' : 'entries'} checked.
        </p>
      ) : (
        <p role="alert" className="flex items-start gap-1.5 text-xs font-semibold text-rose-700">
          <ShieldAlert size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
          Broken at entry {result.brokenAtSequence}: {result.reason}
        </p>
      ))}
      {error && <p role="alert" className="text-xs font-medium text-rose-700">{error}</p>}
    </section>
  );
};
