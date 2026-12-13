# @redakas/eslint-config

Shared ESLint flat configs, in three entry points.

```bash
npm install --save-dev eslint @eslint/js typescript-eslint angular-eslint @redakas/eslint-config
```

```js
// eslint.config.js
import { defineConfig } from 'eslint/config';
import { angularConfig } from '@redakas/eslint-config/angular';
import { testingConfig } from '@redakas/eslint-config/testing';

export default defineConfig([
  ...angularConfig({
    tsconfigRootDir: import.meta.dirname,
    prefix: 'app',
    ignores: ['src/app/core/types/api-types.ts'], // generated
    uiPath: 'src/app/shared/ui', // Spartan's generated components
  }),
  ...testingConfig(),
  // your project's own rules go here
]);
```

A CommonJS `eslint.config.js` loads them with `require()` (Node 22.12 or later).

| Entry point                                                                           | What it holds                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `typescript` (`typescriptConfig({ tsconfigRootDir, files })`)                         | `@eslint/js` recommended, typescript-eslint's `strictTypeChecked` and `stylisticTypeChecked` (type-aware, so every linted file is in a tsconfig), `consistent-type-imports`, `switch-exhaustiveness-check`, numbers allowed in template strings                                                                                                                      |
| `angular` (`angularConfig({ tsconfigRootDir, prefix, ignores, uiPath, uiPrefixes })`) | the TypeScript rules, angular-eslint's `tsRecommended` with inline templates processed, selector prefixes, no inline templates, the signal APIs, the strict rules tuned for Angular (decorated empty classes, router navigation, `void` responses), and the template and accessibility rules for HTML. `uiPath` relaxes them for a UI library's generated components |
| `testing` (`testingConfig({ files })`)                                                | non-null assertions, unbound methods and `any` from asymmetric matchers allowed in specs and test helpers                                                                                                                                                                                                                                                            |

Only what really differs between projects is an option. A rule about one project's architecture
(Cartly allows `HttpClient` only in `*-service.ts`) belongs in that project's config, after these.

Copied from Cartly's `frontend/eslint.config.js`.
