import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { FormField } from '../common/FormField';
import { Building2, Check, AlertTriangle } from 'lucide-react';
import { EntityType } from '../../types';
import { useBusiness } from '../../context/BusinessContext';

interface AddBusinessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddBusinessModal: React.FC<AddBusinessModalProps> = ({ isOpen, onClose }) => {
  const { createBusiness } = useBusiness();
  const [legalName, setLegalName] = useState('');
  const [tradeName, setTradeName] = useState('');
  const [entityType, setEntityType] = useState<EntityType>('PRIVATE_LIMITED');
  const [pan, setPan] = useState('');
  const [gstin, setGstin] = useState('');
  const [state, setState] = useState('Maharashtra');
  const [employeeCount, setEmployeeCount] = useState('15');
  const [turnoverRange, setTurnoverRange] = useState<'BELOW_20L' | '20L_TO_40L' | '40L_TO_1_5CR' | '1_5CR_TO_5CR' | '5CR_TO_50CR' | 'ABOVE_50CR'>('1_5CR_TO_5CR');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!legalName.trim() || !pan.trim()) {
      setError('Legal business name and PAN are required.');
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      await createBusiness({
        legalName: legalName.trim(),
        tradeName: tradeName.trim() || legalName.trim(),
        entityType,
        incorporationDate: new Date().toISOString().split('T')[0],
        registrations: {
          pan: pan.trim().toUpperCase(),
          gstin: gstin.trim().toUpperCase() || undefined
        },
        operations: {
          state,
          operatingCities: ['Mumbai'],
          registeredAddress: 'Registered Office, ' + state,
          industry: 'Technology & Services',
          natureOfBusiness: 'SERVICE',
          productsServices: ['Consulting', 'Software'],
          hasExportActivity: false,
          hasImportActivity: false
        },
        financialProfile: {
          turnoverRange,
          approxAnnualTurnoverInr: 25000000,
          employeeCount: parseInt(employeeCount) || 10,
          monthlyPayrollInr: 800000,
          financialYear: '2024-2025',
          accountingSoftware: 'ZOHO_BOOKS'
        },
        missingRecommendations: [
          'Add Director DIN numbers to activate MCA annual filing tracker'
        ],
        members: []
      });
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Failed to create business entity');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Business Entity"
      description="Register an additional company, LLP, or proprietorship to manage under your account"
      maxWidth="lg"
      id="add-business-modal"
    >
      <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-2">
            <AlertTriangle size={14} />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label htmlFor="addbusines-legal-business-name" className="block font-semibold text-slate-700 mb-1">
            Legal Business Name <span className="text-rose-500">*</span>
          </label>
          <input id="addbusines-legal-business-name"
            type="text"
            required
            placeholder="e.g. Apex Dynamics Private Limited"
            value={legalName}
            onChange={e => setLegalName(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="addbusines-trade-brand-name" className="block font-semibold text-slate-700 mb-1">Trade / Brand Name</label>
            <input id="addbusines-trade-brand-name"
              type="text"
              placeholder="e.g. Apex Labs"
              value={tradeName}
              onChange={e => setTradeName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
            />
          </div>

          <div>
            <label htmlFor="addbusines-entity-type" className="block font-semibold text-slate-700 mb-1">Entity Type</label>
            <select id="addbusines-entity-type"
              value={entityType}
              onChange={e => setEntityType(e.target.value as EntityType)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
            >
              <option value="PRIVATE_LIMITED">Private Limited Company</option>
              <option value="LLP">Limited Liability Partnership (LLP)</option>
              <option value="SOLE_PROPRIETORSHIP">Sole Proprietorship</option>
              <option value="PARTNERSHIP">Partnership Firm</option>
              <option value="ONE_PERSON_COMPANY">One Person Company (OPC)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="addbusines-pan-10-alphanumeric" className="block font-semibold text-slate-700 mb-1">
              PAN (10 Alphanumeric) <span className="text-rose-500">*</span>
            </label>
            <input id="addbusines-pan-10-alphanumeric"
              type="text"
              required
              maxLength={10}
              placeholder="e.g. AABCA1234D"
              value={pan}
              onChange={e => setPan(e.target.value.toUpperCase())}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white font-mono"
            />
          </div>

          <div>
            <label htmlFor="addbusines-gstin-optional" className="block font-semibold text-slate-700 mb-1">GSTIN (Optional)</label>
            <input id="addbusines-gstin-optional"
              type="text"
              maxLength={15}
              placeholder="e.g. 27AABCA1234D1Z5"
              value={gstin}
              onChange={e => setGstin(e.target.value.toUpperCase())}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white font-mono"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="addbusines-state-of-operation" className="block font-semibold text-slate-700 mb-1">State of Operation</label>
            <select id="addbusines-state-of-operation"
              value={state}
              onChange={e => setState(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
            >
              <option value="Maharashtra">Maharashtra</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Delhi">Delhi</option>
              <option value="Tamil Nadu">Tamil Nadu</option>
              <option value="Gujarat">Gujarat</option>
              <option value="Telangana">Telangana</option>
            </select>
          </div>

          <div>
            <label htmlFor="addbusines-approx-employee-count" className="block font-semibold text-slate-700 mb-1">Approx Employee Count</label>
            <input id="addbusines-approx-employee-count"
              type="number"
              value={employeeCount}
              onChange={e => setEmployeeCount(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
            />
          </div>
        </div>

        <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold shadow-2xs"
          >
            {isSubmitting ? 'Creating...' : 'Register Business'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
