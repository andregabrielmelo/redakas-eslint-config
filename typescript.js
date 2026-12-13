// @ts-check
import eslint from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

/**
 * TypeScript's strict, type-aware rules: they read TypeScript's types (floating promises, `any`
 * leaks, conditions that are always true), so every linted file must be in a tsconfig.
 *
 * @param {{ tsconfigRootDir: string, files?: string[] }} options
 *   `tsconfigRootDir`: the folder of the project's tsconfig, usually `import.meta.dirname`.
 * @returns {import('eslint').Linter.Config[]}
 */
export function typescriptConfig({ tsconfigRootDir, files = ['**/*.ts'] }) {
  return defineConfig([
    {
      files,
      extends: [
        eslint.configs.recommended,
        tseslint.configs.strictTypeChecked,
        tseslint.configs.stylisticTypeChecked,
      ],
      languageOptions: {
        parserOptions: {
          projectService: true,
          tsconfigRootDir,
        },
      },
      rules: {
        // Type-only imports say so (`import type`); `eslint --fix` writes them.
        '@typescript-eslint/consistent-type-imports': 'error',
        // A switch over a union handles every member, so a new one can't be missed.
        '@typescript-eslint/switch-exhaustiveness-check': 'error',
        // Numbers in template strings (`${count} people`, `/users/${id}`) are intended.
        '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
        // Keeps the callback idiom `error: (error) => this.failed(error)`.
        '@typescript-eslint/no-confusing-void-expression': [
          'error',
          { ignoreArrowShorthand: true },
        ],
      },
    },
  ]);
}
