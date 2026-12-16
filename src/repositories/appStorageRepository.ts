/**
 * App-wide storage boundary for operations that aren't scoped to one domain
 * (e.g. "reset all demo data"). Domain reads/writes belong in their own
 * repository (authRepository, recordsRepository, etc.) — this is only for
 * whole-storage operations.
 */
export const appStorageRepository = {
  clearAll(): void {
    localStorage.clear();
  }
};
