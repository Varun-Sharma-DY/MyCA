import { defineConfig } from 'vitest/config';

// Server integration tests run against the real myca_test Postgres (no mocks).
// Named *.itest.ts so the root `npx vitest run` (client suite) never picks them up.
export default defineConfig({
  test: {
    include: ['server/**/*.itest.ts'],
    environment: 'node',
    fileParallelism: false,
    passWithNoTests: true,
  },
});
