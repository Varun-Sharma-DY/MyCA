import React from 'react';
import { TaxProfileData, FinancialScaleData } from '../../../types/onboarding';
import { TURNOVER_RANGE_OPTIONS, EMPLOYEE_RANGE_OPTIONS } from '../../../constants/onboarding';

interface BusinessTaxFinancialStepProps {
  taxProfile: TaxProfileData;
  onChangeTaxProfile: (taxProfile: TaxProfileData) => void;
  financialScale: FinancialScaleData;
  onChangeFinancialScale: (financialScale: FinancialScaleData) => void;
}

export const BusinessTaxFinancialStep: React.FC<BusinessTaxFinancialStepProps> = ({
  taxProfile,
  onChangeTaxProfile,
  financialScale,
  onChangeFinancialScale
}) => {
  // Toggle-group definitions bind directly to current state via closures,
  // so this stays inline rather than moving to a static constants module.
  const toggleGroups = [
    {
      label: 'GST Filing Frequency',
      val: taxProfile.gstFrequency,
      options: [
        { label: 'Monthly (Regular)', value: 'MONTHLY' },
        { label: 'Quarterly (QRMP)', value: 'QUARTERLY' },
        { label: 'Not Sure', value: 'NOT_SURE' }
      ],
      onSelect: (v: any) => onChangeTaxProfile({ ...taxProfile, gstFrequency: v })
    },
    {
      label: 'Does the business deduct TDS on contractor/rent/salaries?',
      val: taxProfile.deductsTds ? 'YES' : 'NO',
      options: [
        { label: 'Yes', value: 'YES' },
        { label: 'No', value: 'NO' },
        { label: 'Not Sure', value: 'NOT_SURE' }
      ],
      onSelect: (v: string) => onChangeTaxProfile({ ...taxProfile, deductsTds: v === 'YES' })
    },
    {
      label: 'Is Tax Audit applicable under Sec 44AB?',
      val: taxProfile.taxAuditApplicable ? 'YES' : 'NO',
      options: [
        { label: 'Yes', value: 'YES' },
        { label: 'No', value: 'NO' },
        { label: 'Not Sure', value: 'NOT_SURE' }
      ],
      onSelect: (v: string) => onChangeTaxProfile({ ...taxProfile, taxAuditApplicable: v === 'YES' })
    },
    {
      label: 'Active Payroll (PF / ESIC / Professional Tax)?',
      val: financialScale.hasPayroll ? 'YES' : 'NO',
      options: [
        { label: 'Yes', value: 'YES' },
        { label: 'No', value: 'NO' },
        { label: 'Not Sure', value: 'NOT_SURE' }
      ],
      onSelect: (v: string) => onChangeFinancialScale({ ...financialScale, hasPayroll: v === 'YES' })
    },
    {
      label: 'Import or Export Activities (IEC)?',
      val: financialScale.hasExports ? 'YES' : 'NO',
      options: [
        { label: 'Yes', value: 'YES' },
        { label: 'No', value: 'NO' }
      ],
      onSelect: (v: string) => onChangeFinancialScale({ ...financialScale, hasExports: v === 'YES', hasImports: v === 'YES' })
    },
    {
      label: 'Multiple Branch Offices or Warehouses?',
      val: financialScale.hasMultipleLocations ? 'YES' : 'NO',
      options: [
        { label: 'Yes (Multi-State/Location)', value: 'YES' },
        { label: 'No (Single Location)', value: 'NO' }
      ],
      onSelect: (v: string) => onChangeFinancialScale({ ...financialScale, hasMultipleLocations: v === 'YES' })
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
          Tax Schedule & Financial Scale
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Configures statutory filing recurrence, audit applicability, and threshold alerts.
        </p>
      </div>

      {/* Turnover and Employees */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Approximate Annual Turnover <span className="text-rose-400">*</span>
          </label>
          <select
            value={financialScale.turnoverRange}
            onChange={e => onChangeFinancialScale({ ...financialScale, turnoverRange: e.target.value })}
            className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {TURNOVER_RANGE_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Number of Employees <span className="text-rose-400">*</span>
          </label>
          <select
            value={financialScale.employeeRange}
            onChange={e => onChangeFinancialScale({ ...financialScale, employeeRange: e.target.value })}
            className="w-full px-3 py-2 text-xs rounded-lg bg-slate-900 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {EMPLOYEE_RANGE_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Statutory Flags */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        {toggleGroups.map((item, idx) => (
          <div key={idx} className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-700">
            <label className="block text-xs font-semibold text-slate-200 mb-2">
              {item.label}
            </label>
            <div className="flex flex-wrap gap-2">
              {item.options.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => item.onSelect(opt.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                    item.val === opt.value
                      ? 'bg-indigo-600 text-white border-indigo-500 shadow-xs'
                      : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
