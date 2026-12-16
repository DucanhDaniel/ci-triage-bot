import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

/** Hiện một file trong examples/, bỏ các dòng chỉ có chú thích. */
export default function Example({file, path}) {
  const {siteConfig} = useDocusaurusContext();
  const text = String(siteConfig.customFields[file]).split(/\r?\n/).filter((l) => !l.trim().startsWith('#')).join('\n').trim();
  return <CodeBlock language={file.split('.').pop() === 'json' ? 'json' : 'yaml'} title={path}>{text}</CodeBlock>;
}
