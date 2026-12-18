import { createHmac, randomBytes } from 'node:crypto';

/** 256 bits of randomness, URL-safe. This is what the browser holds; it is never stored. */
export const newToken = (): string => randomBytes(32).toString('base64url');

/** Keyed hash of a token, so a leaked database alone cannot be used to recreate any live token. */
export const hashToken = (secret: string, token: string): Buffer => createHmac('sha256', secret).update(token).digest();
