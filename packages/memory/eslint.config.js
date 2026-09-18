import { createConfig } from '@internal/lint/eslint';
import { createRequire } from 'module';
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

const require = createRequire(import.meta.url);

const config = await createConfig();

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...config,
  {
    ignores: ['src/**/explorations/**'],
  },
  {
    files: ['integration-tests/**/*'],
    ...(await import('typescript-eslint')).configs.disableTypeChecked,
  },
];
