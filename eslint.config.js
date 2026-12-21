import js from '@eslint/js'
import ts from 'typescript-eslint'
import hooks from 'eslint-plugin-react-hooks'
import refresh from 'eslint-plugin-react-refresh'
import globals from 'globals'
import { defineConfig } from 'eslint/config'

function boundaries(layer, blocked, core = false) {
  return {
    files: [`src/${layer}/**/*.{ts,tsx}`],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: `(^|/)(${blocked})(/|$)`,
              message: 'Перевір напрям залежностей у ARCHITECTURE.md',
            },
          ],
        },
      ],
      ...(core
        ? { 'no-restricted-globals': ['error', 'window', 'document', 'localStorage', 'fetch'] }
        : {}),
    },
  }
}
export default defineConfig(
  { ignores: ['dist/**', 'coverage/**'] },
  js.configs.recommended,
  { files: ['**/*.{ts,tsx}'], extends: [ts.configs.recommended] },
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
    extends: [hooks.configs.flat.recommended],
    rules: { '@typescript-eslint/consistent-type-imports': 'error' },
  },
  {
    files: ['src/**/*.tsx'],
    plugins: { 'react-refresh': refresh },
    rules: { 'react-refresh/only-export-components': 'error' },
  },
  boundaries('domain', 'application|infrastructure|presentation|app|react|react-dom', true),
  boundaries('application', 'infrastructure|presentation|app|react|react-dom', true),
  boundaries('presentation', 'infrastructure|app'),
  boundaries('infrastructure', 'presentation|app|react|react-dom'),
)
