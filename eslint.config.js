import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { globalIgnores } from 'eslint/config'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: {
      // Internal links must keep the current language (/es/..., /zh/...): use LocalizedLink /
      // LocalizedNavigate from src/i18n/LocalizedLink.tsx, which take an unprefixed path.
      'no-restricted-imports': ['error', {
        paths: [{
          name: 'react-router-dom',
          importNames: ['Link', 'NavLink', 'Navigate'],
          message: 'Use LocalizedLink / LocalizedNavigate from src/i18n/LocalizedLink.tsx so links keep the current language.',
        }],
      }],
    },
  },
])
