import type { UserRole } from '../types';

/**
 * Who is acting, and in which business — set by the app shell when the session or
 * business changes, read by services so they can authorize and attribute actions
 * without every call site passing a user around.
 *
 * With a real backend this is replaced by the authenticated request context
 * (JWT claims + membership lookup on the server).
 */
export interface SessionActor {
  userId: string;
  name: string;
  email?: string;
  role: UserRole | null;
  businessId: string | null;
}

let current: SessionActor | null = null;

export function setSessionActor(actor: SessionActor | null): void {
  current = actor;
}

export function getSessionActor(): SessionActor | null {
  return current;
}

export function requireSessionActor(): SessionActor {
  if (!current) throw new Error('You need to be signed in to do that.');
  return current;
}
