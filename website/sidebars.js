// @ts-check
/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    'intro',
    {type: 'category', label: 'Get started', collapsed: false, items: ['installation', 'try-it']},
    {
      type: 'category',
      label: 'Guides',
      collapsed: false,
      items: ['guide/comment', 'guide/claude', 'guide/verify-fix', 'guide/fix-pull-request'],
    },
    {type: 'category', label: 'Configuration', collapsed: false, items: ['configuration/workflow', 'configuration/ci-triage-json']},
    {
      type: 'category',
      label: 'Reference',
      collapsed: false,
      items: ['reference/error-types', 'reference/how-it-works', 'reference/retraining', 'reference/accuracy'],
    },
    'security',
    'troubleshooting',
    {type: 'category', label: 'Contributing', items: ['contributing/development', 'contributing/releasing']},
  ],
};
export default sidebars;
