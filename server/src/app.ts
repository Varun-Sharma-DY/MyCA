import { randomUUID } from 'node:crypto';
import express, { type ErrorRequestHandler, type Express, type RequestHandler } from 'express';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import type { Config } from './config.js';
import { failure, HttpError, success } from './errors.js';
import { csrfGuard } from './auth/middleware.js';
import type { Logger } from './logger.js';

export interface AppDeps {
  config: Config;
  logger: Logger;
  /** Resolves if the database answers; rejects otherwise. Used by /ready. */
  checkDb: () => Promise<void>;
  /** Routers mounted under /api by later objectives (auth, business, ...). */
  mountApi?: (api: express.Router) => void;
}

declare module 'express-serve-static-core' {
  interface Request {
    id: string;
  }
}

const requestId: RequestHandler = (req, res, next) => {
  req.id = randomUUID();
  res.setHeader('X-Request-Id', req.id);
  next();
};

export function createApp(deps: AppDeps): Express {
  const { config, logger } = deps;
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', config.TRUST_PROXY);

  app.use(requestId);
  app.use(helmet());

  app.use((req, res, next) => {
    const start = process.hrtime.bigint();
    res.on('finish', () => {
      // Path only (no query string, no body): these can carry tokens or personal data.
      logger.info('request', {
        id: req.id,
        method: req.method,
        path: req.path,
        status: res.statusCode,
        ms: Number((process.hrtime.bigint() - start) / 1_000_000n),
      });
    });
    next();
  });

  // Probes sit before the rate limiter so monitoring is never throttled.
  app.get('/health', (_req, res) => {
    res.json(success({ status: 'ok' }));
  });
  app.get('/ready', async (req, res) => {
    try {
      await deps.checkDb();
      res.json(success({ status: 'ready' }));
    } catch (err) {
      logger.error('readiness check failed', { id: req.id, error: err instanceof Error ? err.message : 'unknown' });
      res.status(503).json(failure(503, 'Service is not ready.', undefined, req.id));
    }
  });

  app.use(
    rateLimit({
      windowMs: config.RATE_LIMIT_WINDOW_MS,
      limit: config.RATE_LIMIT_MAX,
      standardHeaders: 'draft-7',
      legacyHeaders: false,
      handler: (req, res) => {
        res.status(429).json(failure(429, 'Too many requests. Please slow down and try again shortly.', undefined, req.id));
      },
    }),
  );

  app.use(express.json({ limit: config.BODY_LIMIT }));

  app.use('/api', csrfGuard(config.ALLOWED_ORIGINS));

  const api = express.Router();
  deps.mountApi?.(api);
  app.use('/api', api);

  app.use((req, _res, next) => next(new HttpError(404, `Route not found: ${req.method} ${req.path}`)));

  const onError: ErrorRequestHandler = (err, req, res, _next) => {
    if (res.headersSent) return;
    if (err instanceof HttpError) {
      res.status(err.statusCode).json(failure(err.statusCode, err.message, err.fieldErrors, req.id));
      return;
    }
    // body-parser errors carry a `type`
    const type = (err as { type?: string }).type;
    if (type === 'entity.too.large') {
      res.status(413).json(failure(413, 'The request is too large.', undefined, req.id));
      return;
    }
    if (type === 'entity.parse.failed' || type === 'encoding.unsupported' || type === 'charset.unsupported') {
      res.status(400).json(failure(400, 'The request could not be read.', undefined, req.id));
      return;
    }
    logger.error('unhandled error', { id: req.id, error: err instanceof Error ? err.message : 'unknown' });
    res.status(500).json(failure(500, 'Something went wrong on our side.', undefined, req.id));
  };
  app.use(onError);

  return app;
}
