import { hash, verify } from '@node-rs/argon2';

// Argon2id (algorithm: 2). OWASP-recommended floor is m=19 MiB, t=2, p=1; these are above it.
const OPTIONS = { algorithm: 2, memoryCost: 32_768, timeCost: 3, parallelism: 1 } as const;

export const hashPassword = (plain: string): Promise<string> => hash(plain, OPTIONS);

export async function verifyPassword(stored: string, plain: string): Promise<boolean> {
  try {
    return await verify(stored, plain);
  } catch {
    return false; // malformed hash must never throw into the login path
  }
}
