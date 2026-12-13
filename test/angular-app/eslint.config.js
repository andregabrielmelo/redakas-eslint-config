// @ts-check
import { defineConfig } from 'eslint/config';
import { angularConfig } from '@redakas/eslint-config/angular';
import { testingConfig } from '@redakas/eslint-config/testing';

export default defineConfig([
  // fixtures/ break the rules on purpose; check-configs.mjs lints them on its own.
  { ignores: ['fixtures/**', 'check-configs.mjs', 'eslint.config.js'] },
  ...angularConfig({
    tsconfigRootDir: import.meta.dirname,
    prefix: 'app',
    ignores: ['src/app/generated/**'],
  }),
  ...testingConfig(),
]);
