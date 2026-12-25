import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    projects: [
      'apps/api',
      'apps/app',
      'apps/cli',
      'apps/web',
      'packages/mcp',
      'packages/loop-skill',
      'packages/sdk',
      'packages/loop-connect',
    ],
  },
});
