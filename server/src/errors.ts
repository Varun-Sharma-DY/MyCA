/**
 * Mirrors the client's ApiError (src/api/client.ts): message, statusCode, fieldErrors.
 * The HTTP adapters in P9 turn the wire format below back into that class.
 */
export class HttpError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
    public readonly fieldErrors?: Record<string, string>,
  ) {
    super(message);
    this.name = 'HttpError';
  }
}

/** Success body, same shape as the client's ApiResponse<T>. */
export interface SuccessEnvelope<T> {
  data: T;
  status: number;
  message?: string;
  timestamp: string;
}

/** Error body. `status`/`message`/`fieldErrors` map 1:1 onto the client's ApiError. */
export interface ErrorEnvelope {
  status: number;
  message: string;
  fieldErrors?: Record<string, string>;
  requestId?: string;
  timestamp: string;
}

export function success<T>(data: T, status = 200, message?: string): SuccessEnvelope<T> {
  return { data, status, ...(message ? { message } : {}), timestamp: new Date().toISOString() };
}

export function failure(
  status: number,
  message: string,
  fieldErrors?: Record<string, string>,
  requestId?: string,
): ErrorEnvelope {
  return {
    status,
    message,
    ...(fieldErrors ? { fieldErrors } : {}),
    ...(requestId ? { requestId } : {}),
    timestamp: new Date().toISOString(),
  };
}
