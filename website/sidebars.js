// @ts-check
/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    'intro',
    {type: 'category', label: 'Bắt đầu', collapsed: false, items: ['installation', 'try-it']},
    {
      type: 'category',
      label: 'Hướng dẫn sử dụng',
      collapsed: false,
      items: ['guide/comment', 'guide/claude', 'guide/verify-fix', 'guide/fix-pull-request'],
    },
    {type: 'category', label: 'Cấu hình', collapsed: false, items: ['configuration/workflow', 'configuration/ci-triage-json']},
    {
      type: 'category',
      label: 'Tham khảo',
      collapsed: false,
      items: ['reference/error-types', 'reference/how-it-works', 'reference/retraining', 'reference/accuracy'],
    },
    'security',
    'troubleshooting',
    {type: 'category', label: 'Đóng góp', items: ['contributing/development', 'contributing/releasing']},
  ],
};
export default sidebars;
