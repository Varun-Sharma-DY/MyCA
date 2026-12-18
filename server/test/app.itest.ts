import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { z } from 'zod';
import { createApp } from '../src/app.js';
import { loadConfig } from '../src/config.js';
import { createLogger } from '../src/logger.js';
import { validate } from '../src/validate.js';
import { ApiError } from '../../src/api/client.js';

const hex = 'a'.repeat(64);
const baseEnv = { DATABASE_URL: 'postgres://x:y@localhost:5432/z', AUDIT_HMAC_KEY: hex, TOKEN_SECRET: hex, BODY_LIMIT: '1kb', RATE_LIMIT_MAX: '1000' };

let server: Server;
let base: string;
let dbUp = true;
const logLines: string[] = [];

beforeAll(async () => {
  const app = createApp({
    config: loadConfig(baseEnv),
    logger: createLogger('info', (l) => logLines.push(l)),
    checkDb: async () => {
      if (!dbUp) throw new Error('connection refused to postgres://secret');
    },
    mountApi: (api) => {
      api.post('/echo', validate({ body: z.object({ email: z.string().email('Invalid email format'), age: z.number().int().min(18, 'Must be 18+') }) }), (req, res) => {
        res.json({ data: req.body });
      });
      api.get('/boom', () => {
        throw new Error('db password is hunter2');
      });
    },
  });
  await new Promise<void>((r) => (server = app.listen(0, r)));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterAll(() => new Promise<void>((r) => server.close(() => r())));

describe('config', () => {
  it('fails fast and names every bad variable without echoing values', () => {
    let msg = '';
    try {
      loadConfig({ DATABASE_URL: 'not a url', AUDIT_HMAC_KEY: 'short', TOKEN_SECRET: hex });
    } catch (e) {
      msg = (e as Error).message;
    }
    expect(msg).toContain('DATABASE_URL');
    expect(msg).toContain('AUDIT_HMAC_KEY');
    expect(msg).not.toContain('TOKEN_SECRET');
    expect(msg).not.toContain('short');
  });
});

describe('probes', () => {
  it('/health answers ok with the success envelope', async () => {
    const res = await fetch(`${base}/health`);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.data).toEqual({ status: 'ok' });
    expect(body.status).toBe(200);
    expect(typeof body.timestamp).toBe('string');
  });

  it('/ready is 200 when the database answers and 503 (no leak) when it does not', async () => {
    expect((await fetch(`${base}/ready`)).status).toBe(200);
    dbUp = false;
    const res = await fetch(`${base}/ready`);
    dbUp = true;
    expect(res.status).toBe(503);
    expect(JSON.stringify(await res.json())).not.toContain('secret');
  });
});

describe('error envelope', () => {
  it('unknown route is a 404 envelope with a request id', async () => {
    const res = await fetch(`${base}/api/nope`);
    expect(res.status).toBe(404);
    const body = await res.json();
    expect(body.status).toBe(404);
    expect(body.message).toContain('Route not found');
    expect(body.requestId).toBe(res.headers.get('x-request-id'));
  });

  it('validation failure is 422 with fieldErrors in the client ApiError shape', async () => {
    const res = await fetch(`${base}/api/echo`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email: 'nope', age: 3 }),
    });
    expect(res.status).toBe(422);
    const body = await res.json();
    expect(body.fieldErrors).toEqual({ email: 'Invalid email format', age: 'Must be 18+' });
    // the wire format maps straight onto the client's ApiError class
    const err = new ApiError(body.message, body.status, body.fieldErrors);
    expect(err.statusCode).toBe(422);
    expect(err.fieldErrors).toEqual(body.fieldErrors);
  });

  it('valid input passes through and unknown keys are stripped', async () => {
    const res = await fetch(`${base}/api/echo`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email: 'a@b.co', age: 30, isAdmin: true }),
    });
    expect(res.status).toBe(200);
    expect((await res.json()).data).toEqual({ email: 'a@b.co', age: 30 });
  });

  it('oversized body is 413', async () => {
    const res = await fetch(`${base}/api/echo`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email: 'a@b.co', age: 30, pad: 'x'.repeat(5000) }),
    });
    expect(res.status).toBe(413);
  });

  it('malformed JSON is 400', async () => {
    const res = await fetch(`${base}/api/echo`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{oops' });
    expect(res.status).toBe(400);
  });

  it('unexpected errors are a generic 500 that never leaks the cause', async () => {
    const res = await fetch(`${base}/api/boom`);
    expect(res.status).toBe(500);
    const text = JSON.stringify(await res.json());
    expect(text).not.toContain('hunter2');
    expect(logLines.join('\n')).toContain('unhandled error');
  });
});

describe('hardening', () => {
  it('sends security headers and hides the framework', async () => {
    const res = await fetch(`${base}/health`);
    expect(res.headers.get('x-powered-by')).toBeNull();
    expect(res.headers.get('x-content-type-options')).toBe('nosniff');
    expect(res.headers.get('strict-transport-security')).toBeTruthy();
    expect(res.headers.get('content-security-policy')).toBeTruthy();
  });

  it('rate limits with a 429 envelope, but never the probes', async () => {
    const limited = createApp({
      config: loadConfig({ ...baseEnv, RATE_LIMIT_MAX: '3' }),
      logger: createLogger('silent'),
      checkDb: async () => {},
    });
    const s = await new Promise<Server>((r) => {
      const x = limited.listen(0, () => r(x));
    });
    const b = `http://127.0.0.1:${(s.address() as AddressInfo).port}`;
    const codes: number[] = [];
    for (let i = 0; i < 5; i++) codes.push((await fetch(`${b}/api/x`)).status);
    expect(codes).toEqual([404, 404, 404, 429, 429]);
    expect((await fetch(`${b}/health`)).status).toBe(200);
    s.close();
  });

  it('request logs carry no query string', async () => {
    await fetch(`${base}/health?token=SECRET123`);
    expect(logLines.join('\n')).not.toContain('SECRET123');
  });
});
