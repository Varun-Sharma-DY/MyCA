import { defineConfig } from 'vitest/config';

// Server integration tests run against the real myca_test Postgres (no mocks).
// Named *.itest.ts so the root `npx vitest run` (client suite) never picks them up.
export default defineConfig({
  test: {
    include: ['server/**/*.itest.ts'],
    environment: 'node',
    fileParallelism: false,
    pool: 'threads', // the forks pool crashed intermittently on Windows (native exit 0xC0000409)
    passWithNoTests: true,
  },
});
