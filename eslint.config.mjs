import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  // eslint-plugin-react's version detection relies on an API removed in ESLint 10.
  { settings: { react: { version: '19.3' } } },
  globalIgnores(['.next/**', 'next-env.d.ts']),
]);
