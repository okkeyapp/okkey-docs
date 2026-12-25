# okkey-docs

> **Mirror:** the GitHub repository is a read-only mirror. Primary development happens in Forgejo.

Documentation for [Okkey](https://github.com/okkeyapp/okkey), a self-hosted password manager. The site is Docusaurus 3. The default locale is Russian (`/`). Full translations: English (`/en/`), German (`/de/`), French (`/fr/`), and Dutch (`/nl/`). The published docs line is `v1.0`, which tracks the current Okkey release [1.0.0-beta.5](https://github.com/okkeyapp/okkey/releases/tag/v1.0.0-beta.5).

The pages describe what a person sees when they install and use Okkey. There are two plans: Free and Enterprise. A person who installs Okkey gets Free. Enterprise is set up by an Okkey employee.

Russian text lives in `docs/`, `versioned_docs/`, and `i18n/ru/`. Translated page trees live under `i18n/{en,de,fr,nl}/`. README and contribution notes in this repository stay English.

## Local

Node.js 20 or newer (CI uses 22).

```bash
npm ci
npm start
```

The site opens at `http://localhost:3000`. Other locales: `/en/`, `/de/`, `/fr/`, `/nl/`.

```bash
npm run build
npm run serve
```

`npm run build` builds all five locales and fails on a broken link or anchor.

## Docs versions

Docs versions follow [Okkey releases](https://github.com/okkeyapp/okkey/releases). One docs version covers one minor line. Labels are `v1.0`, `v1.1`, `v2.0`, and so on.

Pre-releases and patches do not create a new docs version. They update the same minor version in place:

- `1.0.0-beta.1`, `1.0.0-beta.2`, `1.0.0-beta.3`, `1.0.0-beta.4`, `1.0.0-beta.5`, `1.0.0`, and `1.0.1` all live in `v1.0`.
- A new docs version is cut only when the minor or major number changes. `1.1.0` becomes `v1.1`. `2.0.0` becomes `v2.0`.

The published site is only the snapshots in `versioned_docs/`. The working copy in `docs/` is not served (`includeCurrentVersion: false`). The default version is `v1.0` (`lastVersion`). It currently tracks Okkey `1.0.0-beta.5`. The version dropdown label is `v1.0`. A banner on each page names the current release in that line.

- Working copy, the only place you edit: `docs/` (Russian) and `i18n/<locale>/docusaurus-plugin-content-docs/current/` for `en`, `de`, `fr`, and `nl`.
- Published copy of the line: `versioned_docs/version-v1.0/` and `i18n/<locale>/docusaurus-plugin-content-docs/version-v1.0/`. Do not edit these by hand.
- Sidebar category labels and the version label per locale: `i18n/<locale>/docusaurus-plugin-content-docs/version-v1.0.json`.

After an edit in the working copy, copy it into the published line for every locale:

```bash
npm run docs:sync
```

`npm run build` runs `npm run docs:check` first and fails if any `version-v1.0` tree is not an exact copy of its `current` / `docs` working copy. Keep the same file names and structure across locales so URLs stay aligned. Do not run `docs:version` for a beta or a patch.

When a page describes behaviour that differs from an earlier beta of the same line, say so on the page: «с 1.0.0-beta.3» in Russian, "since 1.0.0-beta.3" in English (and the matching wording in de/fr/nl).

## Cutting a new minor or major

1. Update the Russian pages in `docs/` and the translated pages in `i18n/{en,de,fr,nl}/docusaurus-plugin-content-docs/current/`. Every page needs `plans` in the frontmatter. Point `VERSION` in `scripts/sync-docs-version.mjs` at the new line.
2. In `docusaurus.config.ts`, set `includeCurrentVersion: true` for the command and remove `versions.<new name>` if that version does not exist yet. Otherwise the CLI will not start: with `includeCurrentVersion: false` and an empty `versions.json`, the plugin treats the site as having no versions.
3. Cut the snapshot. The name is the docs label, not the full release tag:

   ```bash
   npm run docusaurus docs:version v1.1
   ```

   The command copies `docs/` to `versioned_docs/version-v1.1/` and the current translations to `i18n/<locale>/docusaurus-plugin-content-docs/version-v1.1/` for each locale.
4. Set `includeCurrentVersion: false` again. If the new version should be the default, set `lastVersion: 'v1.1'` and add `label: 'v1.1'` under `versions`.
5. Extract UI strings and translate the sidebar and navbar for each locale:

   ```bash
   npm run docusaurus write-translations -- --locale en
   npm run docusaurus write-translations -- --locale de
   npm run docusaurus write-translations -- --locale fr
   npm run docusaurus write-translations -- --locale nl
   ```

   In each `i18n/<locale>/docusaurus-plugin-content-docs/version-v1.1.json`, set `version.label` to `v1.1` and replace the Russian `message` values for categories. The navbar label is in `i18n/<locale>/docusaurus-theme-classic/navbar.json`.
6. Run `npm run build`.

## Structure

Folders follow the internal docs sections that matter to people who install and use Okkey. All locales use the same file names, so the path after the locale prefix matches: `/workspace/roles`, `/en/workspace/roles`, `/de/workspace/roles`, and so on.

| Folder | Sidebar (ru / en) |
| --- | --- |
| `intro.md` | О проекте / About |
| `getting-started/` | Начало работы / Getting started |
| `install/` | Установка self-hosted / Self-hosted install |
| `admin/` | Администрирование / Administration |
| `plans.md` | Тарифы / Plans |
| `workspace/` | Пространство / Workspace: settings, members, roles, profiles, vaults, plan |
| `items/` | Записи / Items, with lists and folders |
| `capsules.md` | Капсулы / Capsules |
| `tools/` | Инструменты / Tools: generator, import, export |
| `monitoring.md` | Мониторинг / Monitoring (Free, Enterprise) |
| `account/` | Аккаунт и устройства / Account and devices: profile, two-factor, recovery, devices, unlock |
| `apps/` | Приложения / Apps |
| `security/` | Безопасность / Security |

Category labels are Russian in `_category_.json`. Translated labels are in `i18n/<locale>/docusaurus-plugin-content-docs/version-v1.0.json`.

Links between pages are file links with `.md`, for example `[Роли](../workspace/roles.md)`. The build fails on a broken link or anchor.

### Moved pages

When a page moves, add the old path to `redirects` of `@docusaurus/plugin-client-redirects` in `docusaurus.config.ts`. The same list covers every locale. The redirect keeps `?query` and `#hash`.

When a section of a page moves to its own page, keep the old anchor working with `HashRedirect` (`src/components/HashRedirect.tsx`) on the page that stays. Example: `/settings/workspace#роли` goes to `/workspace/` and then to `/workspace/roles`. The Okkey web app links to these URLs (`packages/ui/src/lib/public-docs-url.ts` in okkeyapp/okkey). Keep them working.

## Plan badge

`src/theme/DocItem/Layout` is a theme swizzle. On every page it renders `PlanBadges` from frontmatter. These docs cover self-hosted only. There are two plans: `free` and `enterprise`. A person who installs Okkey gets Free. Enterprise is set up by an Okkey employee.

```yaml
plans: [free, enterprise]
```

A page that describes an Enterprise-only capability:

```yaml
plans: [enterprise]
```

Missing frontmatter, a non-array, or a value other than `free` / `enterprise` shows a red TODO banner. The build still succeeds.

## Where the facts come from

Feature names follow the product UI in each locale (ru, en, de, fr, nl). The site URL is `https://docs.okkey.io` (`url` in `docusaurus.config.ts`, `static/CNAME`). If the docs move to another domain, change both.

