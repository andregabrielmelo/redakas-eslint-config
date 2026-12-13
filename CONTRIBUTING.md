# Contributing

## Branches and commits

GitHub flow: `main` is always releasable, and work happens on short branches (`feature/<name>`,
`fix/<name>`) merged by pull request. release-please cuts releases from `main`.

Every commit is a [Conventional Commit](https://www.conventionalcommits.org/en/v1.0.0/), because
the version and the changelog come from them. **A change that reports new problems is a breaking
change** for the projects using the config: `feat!: …` with a `BREAKING CHANGE:` footer. So is
raising a peer dependency's lowest version.

## Checking a change

```bash
npm ci
npm test
npm run format:check   # npm run format to fix
```

`npm test` lints and type-checks `test/angular-app/src` (no problems expected), then `test/angular-app/check-configs.mjs` lints `fixtures/`, which break rules on purpose, and fails if an expected rule isn't reported. Before changing a config, add a fixture that breaks the rule and expect it in `check-configs.mjs`.

**What belongs here:** configuration every project wants the same way. An option exists only when projects really differ (the selector prefix, generated files); a rule about one project's architecture stays in that project's config.

## Releasing

1. Merge pull requests into `main`. release-please keeps a release pull request open with the next
   version and changelog.
2. Merge it. It tags the release (`v1.1.0`), and `release.yml` publishes the package with npm's
   trusted publishing and provenance.

1.0.0 was published by hand and tagged `v1.0.0`, so release-please starts from it.

One-time setup: create the `redakas` scope on npmjs.com, add this repository and `release.yml` as its
trusted publisher, and create the `npm` environment.

## Working across the Redakas packages

Each `@redakas/*` package is its own repository, cloned side by side (`redakas-prettier-config`, `redakas-tsconfig`, `redakas-eslint-config`). One that uses another as a
dev dependency names it `file:../<repository>` until that package is published, so a change is
tried at once. Before this repository's first release, replace each with the published version:

```bash
npm install --save-dev @redakas/prettier-config@^1.0.0
```
