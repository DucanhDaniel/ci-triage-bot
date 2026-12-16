import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

// File mẫu viết bằng tiếng Anh; trang tiếng Việt thay các chú thích và giá trị mẫu dưới đây.
const VI = {
  "← your build workflow's name": '← đổi thành tên workflow build',
  "read the failed run's log": 'đọc log của lần chạy lỗi',
  'read the code at the failing commit': 'đọc code ở commit lỗi',
  'comment and suggest fixes': 'bình luận, đặt gợi ý sửa',
  'create the branch with the fix': 'tạo nhánh chứa bản sửa',
  'ci-maintainer-username': 'ten-nguoi-phu-trach-ci',
  'on-call-username': 'ten-nguoi-truc-ha-tang',
  '"language": "en"': '"language": "vi"',
};

/** Hiện một file trong examples/, bỏ các dòng chỉ có chú thích. */
export default function Example({file, path}) {
  const {siteConfig, i18n} = useDocusaurusContext();
  let text = String(siteConfig.customFields[file]).split(/\r?\n/).filter((l) => !l.trim().startsWith('#')).join('\n').trim();
  if (i18n.currentLocale === 'vi') for (const [en, vi] of Object.entries(VI)) text = text.replace(en, vi);
  return <CodeBlock language={file.split('.').pop() === 'json' ? 'json' : 'yaml'} title={path}>{text}</CodeBlock>;
}
