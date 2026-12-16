import React from 'react';
import useText from '@site/src/useText';
import styles from './HomeDemo.module.css';

const URL = 'https://github.com/DucanhDaniel/SchoolManager/pull/1#issuecomment-7762214573';
const LOG = [
  ['[INFO]  T E S T S'],
  ['[INFO] Running ...StudentServiceImplTest'],
  ['[ERROR] StudentServiceImplTest.deletingUnknownStudentFails <<< FAILURE!', true],
  ['AssertionFailedError: Expected java.lang.RuntimeException to be thrown, but nothing was thrown.', true],
  ['    at org.junit.jupiter.api.AssertThrows.assertThrows(AssertThrows.java:73)'],
  ['[INFO] BUILD FAILURE'],
];

const TEXT = {
  en: {
    log: 'CI log excerpt. The lines chosen by the bot are highlighted.',
    title: 'CI failure analysis',
    type: ['Type', 'Failing unit test'],
    cause: ['Root cause', <><code>deleteStudent</code> used to throw a <code>RuntimeException</code> when the student was not found. It now returns a string, but the test still expects the exception.</>],
    fix: ['Fix test', 'Maven Verify passes, 21 seconds'],
    source: <>Shortened and translated from <a href={URL}>a real comment</a>, with Claude on.</>,
  },
  vi: {
    log: 'Trích log CI, các dòng bot chọn được tô màu',
    title: 'Phân tích lỗi CI',
    type: ['Loại lỗi', 'Unit test lỗi'],
    cause: ['Nguyên nhân', <><code>deleteStudent</code> trước đây ném <code>RuntimeException</code> khi không tìm thấy sinh viên, giờ trả về một chuỗi. Test vẫn chờ ngoại lệ nên thất bại.</>],
    fix: ['Chạy thử bản sửa', 'Chạy qua bước Maven Verify, 21 giây'],
    source: <>Rút gọn từ <a href={URL}>một bình luận thật</a>, có bật Claude.</>,
  },
};

export default function HomeDemo() {
  const t = useText(TEXT);
  return (
    <figure className={styles.demo}>
      <div className={styles.log} role="img" aria-label={t.log}>
        {LOG.map(([text, hit]) => (
          <div key={text} className={hit ? styles.hit : undefined}>{text}</div>
        ))}
      </div>
      <div className={styles.comment}>
        <div className={styles.head}>{t.title}</div>
        <dl>
          <dt>{t.type[0]}</dt>
          <dd>{t.type[1]}</dd>
          <dt>{t.cause[0]}</dt>
          <dd>{t.cause[1]}</dd>
          <dt>{t.fix[0]}</dt>
          <dd className={styles.ok}>{t.fix[1]}</dd>
        </dl>
      </div>
      <figcaption>{t.source}</figcaption>
    </figure>
  );
}
