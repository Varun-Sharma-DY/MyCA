/**
 * Accounting integrations data-access boundary.
 *
 * integrationsService.ts previously read/wrote localStorage directly for its
 * connections list — moved here verbatim (same storage key, so existing
 * persisted connections keep working). Kept as raw get/set (rather than a
 * parsed load/save) so the service's existing try/catch and "no stored value
 * vs. parse error" distinction is preserved exactly.
 */

const STORAGE_KEY_CONNECTIONS = 'myca_accounting_connections_v1';

export const integrationsRepository = {
  getRawConnections(): string | null {
    return localStorage.getItem(STORAGE_KEY_CONNECTIONS);
  },
  setRawConnections(json: string): void {
    localStorage.setItem(STORAGE_KEY_CONNECTIONS, json);
  }
};
