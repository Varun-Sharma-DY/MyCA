import { describe, it, expect } from 'vitest';
import { createHash } from 'node:crypto';
import { sha256Bytes } from './hash';

const bytes = (text: string) => new TextEncoder().encode(text).buffer as ArrayBuffer;

describe('sha256Bytes', () => {
  it('matches a SHA-256 computed independently', async () => {
    const content = 'Date,Narration,Amount\n2026-04-01,Opening balance,125000\n';
    const expected = createHash('sha256').update(content).digest('hex');
    expect(await sha256Bytes(bytes(content))).toBe(expected);
  });

  it('changes when a single byte changes', async () => {
    expect(await sha256Bytes(bytes('amount=100'))).not.toBe(await sha256Bytes(bytes('amount=101')));
  });
});
