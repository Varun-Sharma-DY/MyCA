import React, { useEffect, useMemo, useState } from 'react';
import { Modal } from '../../components/common/Modal';
import { FormField } from '../../components/common/FormField';
import { Check, Info } from 'lucide-react';
import { useBusiness } from '../../context/BusinessContext';
import { Button } from '../../components/ui/Button';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type TxnType = 'TAX_CHALLAN' | 'TDS_DEDUCTION' | 'INVOICE_BATCH';

const FIELD = 'h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-[13px] text-slate-900 placeholder:text-slate-400';

/**
 * Records a tax challan payment against an obligation (stored through the
 * same filing record the guided workflow uses). Entry types that MyCA does
 * not store yet say so plainly instead of pretending to save.
 */
export const AddTransactionModal: React.FC<AddTransactionModalProps> = ({ isOpen, onClose }) => {
  const { compliances, recordFiling } = useBusiness();
  const [txnType, setTxnType] = useState<TxnType>('TAX_CHALLAN');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [referenceNumber, setReferenceNumber] = useState('');
  const [selectedComplianceId, setSelectedComplianceId] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recorded, setRecorded] = useState<{ code: string; name: string; reference: string } | null>(null);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isOpen) {
      setRecorded(null);
      setError(null);
      setTouched({});
    }
  }, [isOpen]);

  const selectable = useMemo(() => compliances.filter(c => c.status !== 'NOT_APPLICABLE'), [compliances]);
  const selected = compliances.find(c => c.id === selectedComplianceId);
  const amountNumber = parseFloat(amount);
  const amountError = amount !== '' && (!Number.isFinite(amountNumber) || amountNumber <= 0) ? 'Enter the amount paid in rupees, for example 84500.' : undefined;

  const blockingReason =
    txnType !== 'TAX_CHALLAN'
      ? 'Saving TDS entries and invoice batches is not available yet. Upload the register as a business record instead.'
      : !selected
      ? 'Choose the obligation this payment belongs to.'
      : !amount || amountError
      ? 'Enter the amount paid.'
      : !referenceNumber.trim()
      ? 'Enter the challan or bank reference.'
      : !date
      ? 'Enter the payment date.'
      : undefined;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (blockingReason || !selected) return;
    setIsSubmitting(true);
    setError(null);
    try {
      await recordFiling({
        complianceId: selected.id,
        filingDate: date,
        acknowledgementNumber: referenceNumber.trim(),
        challanNumber: referenceNumber.trim(),
        challanAmount: amountNumber,
        supportingDocumentIds: [],
        notes: description || undefined
      });
      setRecorded({ code: selected.code, name: selected.name, reference: referenceNumber.trim() });
      setAmount('');
      setReferenceNumber('');
      setDescription('');
      setSelectedComplianceId('');
    } catch (err) {
      setError((err as Error)?.message || 'The payment could not be recorded. Nothing was saved; please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Record a tax payment"
      description="Log a challan you have paid against the obligation it settles"
      maxWidth="md"
      id="add-transaction-modal"
      footer={recorded ? undefined : (
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose} disabled={isSubmitting}>Cancel</Button>
          <Button
            type="submit"
            form="add-transaction-form"
            variant="primary"
            disabled={!!blockingReason}
            disabledReason={blockingReason}
            status={isSubmitting ? 'pending' : 'idle'}
            pendingLabel="Recording…"
          >
            Record payment
          </Button>
        </div>
      )}
    >
      {recorded ? (
        <div className="space-y-3 py-6 text-center animate-in fade-in zoom-in-95" role="status">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-200">
            <Check size={24} aria-hidden="true" />
          </div>
          <h4 className="text-sm font-bold text-slate-900">Payment recorded against {recorded.code}</h4>
          <p className="mx-auto max-w-sm text-xs leading-relaxed text-slate-600">
            {recorded.name} is now marked completed with reference <span className="font-mono font-semibold text-slate-800">{recorded.reference}</span>, and the entry is in your activity history.
          </p>
          <div className="flex justify-center gap-2 pt-2">
            <Button variant="ghost" onClick={() => setRecorded(null)}>Record another</Button>
            <Button variant="ink" onClick={onClose}>Done</Button>
          </div>
        </div>
      ) : (
        <form id="add-transaction-form" onSubmit={handleSubmit} noValidate className="space-y-4 text-xs">
          <FormField id="txn-type" label="What are you recording?">
            <select id="txn-type" value={txnType} onChange={e => setTxnType(e.target.value as TxnType)} className={FIELD}>
              <option value="TAX_CHALLAN">Statutory tax challan (PMT-06 / ITNS 280 / 281 / ECR)</option>
              <option value="TDS_DEDUCTION">TDS withholding entry (Sec 194C / 194J / 194I)</option>
              <option value="INVOICE_BATCH">Sales invoice batch</option>
            </select>
          </FormField>

          {txnType !== 'TAX_CHALLAN' ? (
            <p className="flex items-start gap-2 rounded-xl bg-amber-50/90 p-3 text-xs leading-relaxed text-amber-950 ring-1 ring-amber-200">
              <Info size={14} className="mt-0.5 shrink-0 text-amber-700" aria-hidden="true" />
              <span>MyCA does not store individual TDS entries or invoice batches yet. Upload the TDS register or sales register through <strong>Upload Record</strong> so it is kept with the period's records.</span>
            </p>
          ) : (
            <>
              <FormField id="txn-obligation" label="Obligation this payment is for" required description="Recording the payment marks that obligation as completed.">
                <select id="txn-obligation" value={selectedComplianceId} onChange={e => setSelectedComplianceId(e.target.value)} className={FIELD}>
                  <option value="">Choose an obligation…</option>
                  {selectable.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.code} — {c.name} (due {c.dueDate}){c.status === 'COMPLETED' ? ' · already completed' : ''}
                    </option>
                  ))}
                </select>
              </FormField>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <FormField id="txn-amount" label="Amount paid (₹)" required error={touched.amount ? amountError : undefined}>
                  <input
                    id="txn-amount"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    placeholder="e.g. 84500"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    onBlur={() => setTouched(t => ({ ...t, amount: true }))}
                    className={`${FIELD} tabular-nums`}
                  />
                </FormField>
                <FormField id="txn-date" label="Payment date" required>
                  <input id="txn-date" type="date" value={date} onChange={e => setDate(e.target.value)} className={FIELD} />
                </FormField>
              </div>

              <FormField id="txn-ref" label="Challan CIN / BSR / reference" required>
                <input
                  id="txn-ref"
                  type="text"
                  placeholder="e.g. 02100482025041500034"
                  value={referenceNumber}
                  onChange={e => setReferenceNumber(e.target.value)}
                  className={`${FIELD} font-mono`}
                />
              </FormField>

              <FormField id="txn-notes" label="Remarks / bank">
                <input
                  id="txn-notes"
                  type="text"
                  placeholder="e.g. Paid via HDFC corporate net banking"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className={FIELD}
                />
              </FormField>

              {/* Live preview of exactly what will be stored */}
              {selected && (
                <div className="rounded-xl bg-indigo-50/70 p-3 text-xs leading-relaxed text-indigo-950 ring-1 ring-indigo-200/80" aria-live="polite">
                  <span className="font-semibold">Will record: </span>
                  {selected.code} paid on {date || '—'}
                  {amount && !amountError ? ` · ₹${amountNumber.toLocaleString('en-IN')}` : ''}
                  {referenceNumber.trim() ? ` · ref ${referenceNumber.trim()}` : ''}. {selected.name} will show as completed.
                </div>
              )}
            </>
          )}

          {error && <p role="alert" className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 ring-1 ring-rose-200">{error}</p>}
        </form>
      )}
    </Modal>
  );
};
