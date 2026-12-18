import { appendFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import type { Logger } from './logger.js';

export interface MailMessage {
  to: string;
  subject: string;
  text: string;
}

export interface Mailer {
  send(message: MailMessage): Promise<void>;
}

/**
 * Development mailbox: writes each message to server/.dev-mailbox/mailbox.jsonl (gitignored) and logs only
 * the recipient and subject. Links in the body carry one-time tokens, so the console never shows bodies.
 * A real provider (M3) implements the same interface.
 */
export function createDevMailer(logger: Logger, dir = path.resolve('server/.dev-mailbox')): Mailer {
  return {
    async send(message) {
      mkdirSync(dir, { recursive: true });
      appendFileSync(path.join(dir, 'mailbox.jsonl'), JSON.stringify({ at: new Date().toISOString(), ...message }) + '\n');
      logger.info('mail (dev mailbox)', { to: message.to, subject: message.subject });
    },
  };
}
