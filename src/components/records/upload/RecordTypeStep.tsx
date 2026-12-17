import React from 'react';
import { ArrowRight } from 'lucide-react';
import { RecordCategory } from '../../../types';
import { RECORD_CATEGORIES } from '../../../api/mockData/sampleBusinessRecords';
import { ScrollArea } from '../../ui/ScrollArea';
import { buttonClasses } from '../../ui/Button';
import { SELECT } from '../../ui/fieldStyles';

interface RecordTypeStepProps {
  selectedCategory: RecordCategory;
  onSelectCategory: (category: RecordCategory) => void;
  selectedSubcategory: string;
  onSelectSubcategory: (subcategory: string) => void;
  currentCategoryMeta?: (typeof RECORD_CATEGORIES)[number];
  onContinue: () => void;
}

export const RecordTypeStep: React.FC<RecordTypeStepProps> = ({
  selectedCategory,
  onSelectCategory,
  selectedSubcategory,
  onSelectSubcategory,
  currentCategoryMeta,
  onContinue
}) => {
  return (
    <div className="space-y-3">
      <div>
        <p id="record-category-label" className="block font-bold text-slate-800 mb-1.5">
          Select Record Category (A through H)
        </p>
        <ScrollArea axis="y" className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 pr-1" role="group" aria-labelledby="record-category-label">
          {RECORD_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={selectedCategory === cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`p-3 rounded-xl border text-left transition-[border-color,background-color,color,box-shadow,opacity] ${
                selectedCategory === cat.id
                  ? 'border-indigo-600 bg-indigo-50/60 ring-1 ring-indigo-500'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between mb-0.5">
                <span className="font-bold text-slate-900">{cat.name}</span>
                <span className="font-mono text-[10px] text-slate-400">{cat.code}</span>
              </div>
              <p className="text-[11px] text-slate-500 line-clamp-2">{cat.description}</p>
            </button>
          ))}
        </ScrollArea>
      </div>

      {currentCategoryMeta && (
        <div>
          <label htmlFor="recordtype-subcategory" className="block font-bold text-slate-800 mb-1.5">
            Subcategory
          </label>
          <select id="recordtype-subcategory"
            value={selectedSubcategory}
            onChange={e => onSelectSubcategory(e.target.value)}
            className={`${SELECT} w-full`}
          >
            {currentCategoryMeta.subcategories.map(sub => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>
        </div>
      )}

      <div className="pt-3 flex justify-end">
        <button
          type="button"
          onClick={onContinue}
          className={buttonClasses('primary', 'md')}
        >
          <span>Continue to Period</span>
          <ArrowRight size={13} />
        </button>
      </div>
    </div>
  );
};
