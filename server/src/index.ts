import { createApp } from './app.js';
import { createLedger } from './audit/ledger.js';
import { authenticate } from './auth/middleware.js';
import { createAuth } from './auth/routes.js';
import { registerBusinessRoutes } from './routes/businesses.js';
import { registerOnboardingRoutes } from './routes/onboarding.js';
import { loadConfig } from './config.js';
import { createPool, pingDb } from './db.js';
import { createLogger } from './logger.js';
import { createDevMailer } from './mail.js';

const config = loadConfig();
const logger = createLogger(config.LOG_LEVEL);
const pool = createPool(config.DATABASE_URL);
const ledger = createLedger(config.AUDIT_HMAC_KEY);
const mailer = createDevMailer(logger);
const auth = createAuth({ pool, config, mailer, logger });
const app = createApp({
  config,
  logger,
  checkDb: () => pingDb(pool),
  mountApi: (api) => {
    api.use(authenticate(auth.service));
    api.use('/auth', auth.router);
    registerBusinessRoutes(api, pool, ledger, config, auth.service);
    registerOnboardingRoutes(api, pool, ledger, auth.service);
  },
});

const server = app.listen(config.PORT, () => {
  logger.info('MyCA API listening', { port: config.PORT, env: config.NODE_ENV });
});

function shutdown(signal: string) {
  logger.info('shutting down', { signal });
  server.close(() => void pool.end().then(() => process.exit(0)));
  setTimeout(() => process.exit(1), 10_000).unref();
}
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
