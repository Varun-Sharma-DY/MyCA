/**
 * Auth data-access boundary. Services call this instead of `apiClient` directly,
 * so the mock/localStorage-backed client can later be swapped for a real
 * backend (e.g. Supabase, a REST API) without touching service or UI code.
 */
import { apiClient } from '../api/client';

export const authRepository = apiClient.auth;
