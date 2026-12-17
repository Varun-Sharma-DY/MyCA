/**
 * Codes shown to people as words: "INCOME_TAX" → "Income tax", "GST" stays
 * "GST", "MCA" stays "MCA". Short all-capital codes are kept as acronyms.
 */
const ACRONYMS = new Set(['GST', 'MCA', 'TDS', 'TCS', 'PF', 'ESI', 'ESIC', 'EPF', 'EPFO', 'ROC', 'CBIC', 'CBDT', 'PT', 'LLP']);

export function formatCode(value: string | null | undefined): string {
  if (!value) return '';
  const words = value.split(/[_\s]+/).filter(Boolean);
  return words
    .map((w, i) => {
      const upper = w.toUpperCase();
      if (ACRONYMS.has(upper)) return upper;
      const lower = w.toLowerCase();
      return i === 0 ? lower.charAt(0).toUpperCase() + lower.slice(1) : lower;
    })
    .join(' ');
}
