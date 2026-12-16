import React from 'react';
import styles from './HomeDemo.module.css';

// Nội dung lấy từ bình luận thật: https://github.com/DucanhDaniel/SchoolManager/pull/1#issuecomment-7762214573
const LOG = [
  ['[INFO]  T E S T S'],
  ['[INFO] Running ...StudentServiceImplTest'],
  ['[ERROR] StudentServiceImplTest.deletingUnknownStudentFails <<< FAILURE!', true],
  ['AssertionFailedError: Expected java.lang.RuntimeException to be thrown, but nothing was thrown.', true],
  ['    at org.junit.jupiter.api.AssertThrows.assertThrows(AssertThrows.java:73)'],
  ['[INFO] BUILD FAILURE'],
];

export default function HomeDemo() {
  return (
    <figure className={styles.demo}>
      <div className={styles.log} aria-label="Trích log CI, các dòng bot chọn được tô màu">
        {LOG.map(([text, hit]) => (
          <div key={text} className={hit ? styles.hit : undefined}>{text}</div>
        ))}
      </div>
      <div className={styles.comment}>
        <div className={styles.head}>Phân tích lỗi CI</div>
        <dl>
          <dt>Loại lỗi</dt>
          <dd>Unit test lỗi</dd>
          <dt>Nguyên nhân</dt>
          <dd>
            <code>deleteStudent</code> trước đây ném <code>RuntimeException</code> khi không tìm thấy sinh viên, giờ trả về
            một chuỗi. Test vẫn chờ ngoại lệ nên thất bại.
          </dd>
          <dt>Chạy thử bản sửa</dt>
          <dd className={styles.ok}>Chạy qua bước Maven Verify, 23 giây</dd>
        </dl>
      </div>
      <figcaption>
        Rút gọn từ <a href="https://github.com/DucanhDaniel/SchoolManager/pull/1#issuecomment-7762214573">một bình luận thật</a>,
        có bật Claude.
      </figcaption>
    </figure>
  );
}
