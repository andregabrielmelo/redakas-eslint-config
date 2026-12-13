// Proves the config reports what it should: each rule a fixture breaks on purpose is found.
import { ESLint } from 'eslint';
import { angularConfig } from '@redakas/eslint-config/angular';

const expected = {
  'fixtures/breaks-the-rules.ts': [
    '@angular-eslint/component-selector', // prefix app
    '@angular-eslint/component-max-inline-declarations', // no inline templates
    '@typescript-eslint/consistent-type-imports', // Shopper is used as a type only
    '@typescript-eslint/no-floating-promises', // this.load() isn't awaited
  ],
  'fixtures/breaks-the-rules.html': [
    '@angular-eslint/template/no-positive-tabindex',
    '@angular-eslint/template/click-events-have-key-events',
    '@angular-eslint/template/prefer-self-closing-tags',
    '@angular-eslint/template/alt-text',
  ],
};

const eslint = new ESLint({
  overrideConfigFile: true,
  overrideConfig: angularConfig({ tsconfigRootDir: import.meta.dirname, prefix: 'app' }),
});

let failed = false;
for (const [file, rules] of Object.entries(expected)) {
  const [result] = await eslint.lintFiles([file]);
  const found = new Set(result.messages.map((message) => message.ruleId));
  for (const rule of rules) {
    if (!found.has(rule)) {
      console.error(`${file}: expected ${rule}, found ${[...found].join(', ') || 'nothing'}`);
      failed = true;
    }
  }
}

if (failed) {
  process.exit(1);
}
console.log('The configs report every rule the fixtures break.');
