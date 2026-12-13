import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import reactHooks from 'eslint-plugin-react-hooks'

// Colour rules: docs/playbooks/theming.md. Neutral palette classes and text-token opacity
// bypass the contrast the dark generator guarantees. bg-black/N scrims are allowed.
const HARDCODED_NEUTRAL_CLASS = String.raw`/(^|[\s:])(?!bg-black\/\d)(text|bg|border|ring|fill|stroke|from|via|to|divide|outline|placeholder|decoration)-(gray|slate|zinc|neutral|stone|white|black)(-\d+)?(\/\d+)?($|\s)/`
const TEXT_TOKEN_OPACITY = String.raw`/(^|[\s:])text-(foreground|muted-foreground)\/\d+($|\s)/`

export default tseslint.config(
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      'react-hooks/rules-of-hooks':  'error',
      'react-hooks/exhaustive-deps': 'warn',

      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },
  {
    // Playground demos are copied into consumer apps (Guide demos literally), so they follow the same rule.
    files: ['src/**/*.{ts,tsx}', 'playground/src/**/*.{ts,tsx}'],
    // ui/ holds the shadcn primitives, which are not edited to satisfy a rule (AGENTS.md).
    ignores: ['src/components/ui/**', '**/*.test.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        ...['Literal[value=', 'TemplateElement[value.raw='].flatMap((node) => [
          {
            selector: `${node}${HARDCODED_NEUTRAL_CLASS}]`,
            message: 'Use a semantic token (foreground, muted-foreground, border, muted, card) instead of a neutral palette colour.',
          },
          {
            selector: `${node}${TEXT_TOKEN_OPACITY}]`,
            message: 'Opacity on a text token lowers the contrast the theme guarantees. Use text-muted-foreground.',
          },
        ]),
      ],
    },
  },
  {
    ignores: ['**/dist/**', '**/node_modules/**', 'playground/*', '!playground/src'],
  }
)
