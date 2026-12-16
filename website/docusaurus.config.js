// @ts-check
import fs from 'node:fs';
import {themes as prismThemes} from 'prism-react-renderer';

const repo = 'https://github.com/DucanhDaniel/ci-triage-bot';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'CI Triage Bot',
  tagline: 'Explains failed CI runs right in the pull request',
  favicon: 'img/favicon.svg',
  url: 'https://ducanhdaniel.github.io',
  baseUrl: '/ci-triage-bot/',
  organizationName: 'DucanhDaniel',
  projectName: 'ci-triage-bot',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'vi'],
    localeConfigs: {en: {label: 'English'}, vi: {label: 'Tiếng Việt'}},
  },
  headTags: [{tagName: 'link', attributes: {rel: 'apple-touch-icon', href: '/ci-triage-bot/img/apple-touch-icon.png'}}],
  // file mẫu dùng chung với thư mục examples/: trang web và file người dùng chép luôn giống nhau
  customFields: Object.fromEntries(
    ['ci-bot.yml', 'ci-bot-fix.yml', 'ci-triage.json'].map((f) => [f, fs.readFileSync(new URL(`../examples/${f}`, import.meta.url), 'utf8')]),
  ),
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {sidebarPath: './sidebars.js', editUrl: `${repo}/edit/main/website/`, editLocalizedFiles: true},
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],
  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {hashed: true, language: ['en', 'vi'], indexBlog: false, highlightSearchTermsOnTargetPage: true},
    ],
  ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/social-card.png',
      colorMode: {respectPrefersColorScheme: true},
      docs: {sidebar: {hideable: true}},
      navbar: {
        title: 'CI Triage Bot',
        logo: {alt: '', src: 'img/logo.svg', srcDark: 'img/logo-dark.svg'},
        items: [
          {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs'},
          {to: '/docs/reference/error-types', label: 'Failure types', position: 'left'},
          {type: 'localeDropdown', position: 'right'},
          {href: `${repo}/releases`, label: 'Releases', position: 'right'},
          {href: repo, label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        links: [
          {
            title: 'Docs',
            items: [
              {label: 'Installation', to: '/docs/installation'},
              {label: 'Troubleshooting', to: '/docs/troubleshooting'},
              {label: 'Permissions and security', to: '/docs/security'},
            ],
          },
          {
            title: 'Project',
            items: [
              {label: 'Source code', href: repo},
              {label: 'Report an issue', href: `${repo}/issues`},
              {label: 'Research project', href: 'https://github.com/DucanhDaniel/Hierachical_Contrastive_Learning_in_CICD_prediction'},
            ],
          },
        ],
        copyright: 'Apache-2.0 license. © 2026 DucanhDaniel.',
      },
      prism: {theme: prismThemes.github, darkTheme: prismThemes.vsDark, additionalLanguages: ['bash', 'json', 'yaml']},
    }),
};

export default config;
