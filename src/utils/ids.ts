/** Stable, collision-resistant entity ids: `<prefix>_<random>`. Prefix keeps ids self-describing in logs and exports. */
export function newId(prefix: string): string {
  const c: Crypto | undefined = (globalThis as any).crypto;
  const raw = c?.randomUUID
    ? c.randomUUID().replace(/-/g, '')
    : Array.from({ length: 4 }, () => Math.random().toString(16).slice(2, 10)).join('');
  return `${prefix}_${raw.slice(0, 20)}`;
}
