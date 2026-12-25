import { configDefaults, defineConfig } from 'vitest/config';

// Having a config here keeps `vitest run` from picking up the root one
export default defineConfig({
  test: {
    // `tsc` compiles the tests into dist, and Vitest 4 no longer skips it
    exclude: [...configDefaults.exclude, '**/dist/**'],
  },
});
