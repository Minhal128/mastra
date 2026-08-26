import { createConfig } from '@internal/lint/eslint';
import { createRequire } from 'module';
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

const require = createRequire(import.meta.url);

/** @type {import("eslint").Linter.Config[]} */
const config = await createConfig();

export default [...config];
