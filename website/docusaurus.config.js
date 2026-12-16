// @ts-check
import fs from 'node:fs';
import {themes as prismThemes} from 'prism-react-renderer';

const repo = 'https://github.com/DucanhDaniel/ci-triage-bot';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'CI Triage Bot',
  tagline: 'Đọc log CI bị lỗi và giải thích ngay trong pull request',
  favicon: 'img/logo.svg',
  url: 'https://ducanhdaniel.github.io',
  baseUrl: '/ci-triage-bot/',
  organizationName: 'DucanhDaniel',
  projectName: 'ci-triage-bot',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  i18n: {defaultLocale: 'vi', locales: ['vi']},
  // file mẫu dùng chung với thư mục examples/: trang web và file người dùng chép luôn giống nhau
  customFields: Object.fromEntries(
    ['ci-bot.yml', 'ci-bot-fix.yml', 'ci-triage.json'].map((f) => [f, fs.readFileSync(new URL(`../examples/${f}`, import.meta.url), 'utf8')]),
  ),
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {sidebarPath: './sidebars.js', editUrl: `${repo}/edit/main/website/`},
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
      colorMode: {respectPrefersColorScheme: true},
      docs: {sidebar: {hideable: true}},
      navbar: {
        title: 'CI Triage Bot',
        logo: {alt: '', src: 'img/logo.svg'},
        items: [
          {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Tài liệu'},
          {to: '/docs/reference/error-types', label: 'Các loại lỗi', position: 'left'},
          {href: `${repo}/releases`, label: 'Phiên bản', position: 'right'},
          {href: repo, label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        links: [
          {
            title: 'Tài liệu',
            items: [
              {label: 'Cài đặt', to: '/docs/installation'},
              {label: 'Xử lý sự cố', to: '/docs/troubleshooting'},
              {label: 'Quyền và an toàn', to: '/docs/security'},
            ],
          },
          {
            title: 'Dự án',
            items: [
              {label: 'Mã nguồn', href: repo},
              {label: 'Báo lỗi, góp ý', href: `${repo}/issues`},
              {label: 'Đề tài nghiên cứu', href: 'https://github.com/DucanhDaniel/Hierachical_Contrastive_Learning_in_CICD_prediction'},
            ],
          },
        ],
        copyright: 'Giấy phép Apache-2.0. © 2026 DucanhDaniel.',
      },
      prism: {theme: prismThemes.github, darkTheme: prismThemes.vsDark, additionalLanguages: ['bash', 'json', 'yaml']},
    }),
};

export default config;
