// @ts-check

/**
 * Overrides for specs and test helpers. Specs look elements up and fail when they're missing
 * (`dialog('New list')!` is the idiom), `expect(service.method)` reads a mock's method without
 * calling it, and Vitest types its asymmetric matchers (`expect.any(String)`) as any.
 *
 * @param {{ files?: string[] }} [options]
 * @returns {import('eslint').Linter.Config[]}
 */
export function testingConfig({ files = ['src/**/*.spec.ts', 'src/**/testing/**/*.ts'] } = {}) {
  return [
    {
      files,
      rules: {
        '@typescript-eslint/no-non-null-assertion': 'off',
        '@typescript-eslint/unbound-method': 'off',
        '@typescript-eslint/no-unsafe-assignment': 'off',
      },
    },
  ];
}
