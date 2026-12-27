import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// One build, two hostings:
//   DOCUSAURUS_DEFAULT_LOCALE=ru (default) -> Russian at /, for docs.ru.okkey.io
//   DOCUSAURUS_DEFAULT_LOCALE=en           -> English at /, for docs.okkey.io
//   DOCUSAURUS_URL                         -> canonical site URL
const supportedLocales = ['ru', 'en', 'de', 'fr', 'nl'] as const;
type SupportedLocale = (typeof supportedLocales)[number];

const defaultLocaleEnv = process.env.DOCUSAURUS_DEFAULT_LOCALE ?? 'ru';
if (!supportedLocales.includes(defaultLocaleEnv as SupportedLocale)) {
  throw new Error(
    'DOCUSAURUS_DEFAULT_LOCALE=' + defaultLocaleEnv + ' is not one of ' + supportedLocales.join(', '),
  );
}
const defaultLocale = defaultLocaleEnv as SupportedLocale;
const siteUrl = process.env.DOCUSAURUS_URL ?? 'https://docs.okkey.io';

const config: Config = {
  title: 'Okkey',
  tagline: 'Документация self-hosted менеджера паролей Okkey',
  url: siteUrl,
  baseUrl: '/',
  organizationName: 'okkeyapp',
  projectName: 'okkey-docs',
  // Icon links are declared in `headTags` (with types and sizes). The `favicon`
  // option would emit a second untyped <link rel="icon"> for the SVG.
  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        href: '/favicon.ico',
        sizes: 'any',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        type: 'image/svg+xml',
        href: '/img/favicon.svg',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        href: '/img/favicon-32x32.png',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        href: '/img/favicon-16x16.png',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: '/img/apple-touch-icon.png',
      },
    },
  ],
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  i18n: {
    defaultLocale,
    locales: ['ru', 'en', 'de', 'fr', 'nl'],
    localeConfigs: {
      ru: {
        label: 'Русский',
        htmlLang: 'ru',
        direction: 'ltr',
      },
      en: {
        label: 'English',
        htmlLang: 'en',
        direction: 'ltr',
        path: 'en',
      },
      de: {
        label: 'Deutsch',
        htmlLang: 'de',
        direction: 'ltr',
        path: 'de',
      },
      fr: {
        label: 'Français',
        htmlLang: 'fr',
        direction: 'ltr',
        path: 'fr',
      },
      nl: {
        label: 'Nederlands',
        htmlLang: 'nl',
        direction: 'ltr',
        path: 'nl',
      },
    },
  },
  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        // Pages moved in the structure change (PR1). The plugin writes a small
        // page at each old path that forwards to the new one and keeps
        // `?query` and `#hash`. Paths are relative to the locale base, so the
        // same list covers `/` (ru) and `/en/`, `/de/`, `/fr/`, `/nl/`.
        // Old anchors of `/settings/workspace` and `/tools` that now live on
        // their own pages are forwarded by `src/components/HashRedirect`.
        redirects: [
          {from: '/install/self-hosted', to: '/install/free'},
          {from: '/install/first-setup', to: '/getting-started/first-setup'},
          {from: '/features', to: '/security/'},
          {from: '/features/qday', to: '/security/qday'},
          {from: '/features/security', to: '/security/keys'},
          {from: '/features/zero-knowledge', to: '/security/zero-knowledge'},
          {from: '/features/open-source', to: '/security/open-source'},
          {from: '/settings', to: '/account/'},
          {from: '/settings/personal', to: '/account/profile'},
          {from: '/account/personal', to: '/account/profile'},
          {from: '/settings/devices', to: '/account/devices'},
          {from: '/settings/workspace', to: '/workspace/'},
          {from: '/vaults', to: '/workspace/vaults'},
          {from: '/lists', to: '/items/lists'},
          {from: '/folders', to: '/items/folders'},
        ],
      },
    ],
  ],
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          // Published docs follow Okkey minor lines: v1.0, v1.1, v2.0.
          // Betas and patches update the current minor in place.
          // `docs/` stays the working copy and is not served.
          includeCurrentVersion: false,
          lastVersion: 'v1.0',
          versions: {
            'v1.0': {
              label: 'v1.0',
              banner: 'unreleased',
            },
          },
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    image: 'img/icon-512.png',
    navbar: {
      title: 'Okkey',
      logo: {
        alt: 'Okkey',
        src: 'img/favicon.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docs',
          position: 'left',
          label: 'Документация',
        },
        {
          type: 'docsVersionDropdown',
          position: 'right',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      copyright:
        'Документация Okkey v1.0. Текущий релиз - 1.0.0-beta.5.',
    },
    colorMode: {
      respectPrefersColorScheme: true,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
