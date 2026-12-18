import type { RequestHandler } from 'express';
import type { ZodTypeAny, z } from 'zod';
import { HttpError } from './errors.js';

/** Collapses zod issues into the client's `{ field: message }` shape (first message per field wins). */
export function toFieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.length ? issue.path.join('.') : '_';
    if (!(key in out)) out[key] = issue.message;
  }
  return out;
}

/**
 * Validates and replaces req.body / req.query / req.params with the parsed (stripped, coerced) value.
 * Failures become HTTP 422 with fieldErrors, exactly like the client-side mock.
 */
export function validate(parts: { body?: ZodTypeAny; query?: ZodTypeAny; params?: ZodTypeAny }): RequestHandler {
  return (req, _res, next) => {
    for (const key of ['params', 'query', 'body'] as const) {
      const schema = parts[key];
      if (!schema) continue;
      const result = schema.safeParse(req[key]);
      if (!result.success) {
        return next(new HttpError(422, 'Please check the highlighted fields.', toFieldErrors(result.error)));
      }
      (req as unknown as Record<string, unknown>)[key] = result.data;
    }
    next();
  };
}
