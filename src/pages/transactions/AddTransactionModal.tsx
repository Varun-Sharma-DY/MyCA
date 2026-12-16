import React, { useState } from 'react';
import { Modal } from '../../components/common/Modal';
import { FormField } from '../../components/common/FormField';
import { Receipt, Check, AlertTriangle } from 'lucide-react';
import { useBusiness } from '../../context/BusinessContext';

interface AddTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddTransactionModal: React.FC<AddTransactionModalProps> = ({ isOpen, onClose }) => {
  const { compliances, recordFiling } = useBusiness();
  const [txnType, setTxnType] = useState<'TAX_CHALLAN' | 'TDS_DEDUCTION' | 'INVOICE_BATCH'>('TAX_CHALLAN');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [referenceNumber, setReferenceNumber] = useState('');
  const [selectedComplianceId, setSelectedComplianceId] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !referenceNumber) return;

    setIsSubmitting(true);
    try {
      // If mapped to a compliance obligation, mark/record progress
      if (selectedComplianceId && txnType === 'TAX_CHALLAN') {
        await recordFiling({
          complianceId: selectedComplianceId,
          filingDate: date,
          acknowledgementNumber: referenceNumber,
          challanNumber: referenceNumber,
          challanAmount: parseFloat(amount),
          supportingDocumentIds: [],
          notes: description
        });
      }
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Record Compliance Transaction"
      description="Log statutory tax challan payments, TDS deductions, or invoice batches"
      maxWidth="md"
      id="add-transaction-modal"
    >
      {success ? (
        <div className="py-8 text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
            <Check size={24} />
          </div>
          <h4 className="text-sm font-bold text-slate-900">Transaction Recorded</h4>
          <p className="text-xs text-slate-500">Compliance ledger & health score updated.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Transaction Category</label>
            <select
              value={txnType}
              onChange={e => setTxnType(e.target.value as any)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
            >
              <option value="TAX_CHALLAN">Statutory Tax Challan (PMT-06 / ITNS 280 / 281 / ECR)</option>
              <option value="TDS_DEDUCTION">TDS Withholding Entry (Sec 194C / 194J / 194I)</option>
              <option value="INVOICE_BATCH">Sales Invoice Batch Sync</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Amount (₹) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                required
                placeholder="e.g. 84500"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Date <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={e => setDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Challan CIN / Bank BSR / Reference Code <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. 02100482025041500034"
              value={referenceNumber}
              onChange={e => setReferenceNumber(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white font-mono"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Link to Compliance Obligation (Optional)
            </label>
            <select
              value={selectedComplianceId}
              onChange={e => setSelectedComplianceId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
            >
              <option value="">-- Standalone Transaction --</option>
              {compliances.map(c => (
                <option key={c.id} value={c.id}>
                  {c.code} — {c.name} ({c.dueDate})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Remarks / Bank Name</label>
            <input
              type="text"
              placeholder="e.g. Paid via HDFC Corporate Net Banking for Vendor IT services"
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
            />
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-100 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold shadow-2xs"
            >
              {isSubmitting ? 'Recording...' : 'Save Transaction'}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
};
