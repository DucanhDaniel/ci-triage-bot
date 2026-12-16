import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useText from '@site/src/useText';
import sizes from '@site/static/img/demo/sizes.json';
import styles from './Shot.module.css';

const PR = 'https://github.com/DucanhDaniel/SchoolManager/pull/';
const TEXT = {
  en: {
    'comment-test': ['Bot comment on a failing unit test: failure type, confidence, assignee, root cause, suggested fix and a passing fix test', 'A real comment on a failing unit test, with Claude on.', '1'],
    'comment-compile': ['Bot comment on a compilation error: missing method searchByName, suggested fix and a passing fix test', 'A real comment on a compilation error, with Claude on.', '2'],
    suggestion: ['GitHub suggestion that replaces the return statement with throw new RuntimeException', 'A suggestion on the line that broke the test.', '1'],
    'log-lines': ['Log lines selected by the model, starting with the AssertionFailedError', 'Log lines the model selected for the failing unit test.', '1'],
    'run-jobs': ['GitHub Actions run with three jobs in a row: triage, verify and report, all successful', 'The three jobs of a real run: analyze, test the fix, report the result.', '2'],
  },
  vi: {
    'comment-test': ['Bình luận của bot về unit test lỗi: loại lỗi, độ tin cậy, người xử lý, nguyên nhân, cách sửa và kết quả chạy thử', 'Bình luận thật về một unit test lỗi, có bật Claude.', '1'],
    'comment-compile': ['Bình luận của bot về lỗi biên dịch: thiếu hàm searchByName, cách sửa và kết quả chạy thử thành công', 'Bình luận thật về một lỗi biên dịch, có bật Claude.', '2'],
    suggestion: ['Gợi ý trên GitHub thay câu lệnh return bằng throw new RuntimeException', 'Gợi ý sửa đặt ngay trên dòng gây lỗi.', '1'],
    'log-lines': ['Các dòng log mô hình chọn, đầu tiên là AssertionFailedError', 'Các dòng log mô hình chọn cho lỗi unit test ở trên.', '1'],
    'run-jobs': ['Lượt chạy GitHub Actions gồm ba job nối tiếp: triage, verify và report, đều thành công', 'Ba job của một lượt chạy thật: phân tích, chạy thử bản sửa, báo kết quả.', '2'],
  },
};

/** Ảnh chụp thật trong static/img/demo/<ngôn ngữ>. Bấm vào để xem cỡ đầy đủ. */
export default function Shot({name, caption = true}) {
  const [alt, text, pr] = useText(TEXT)[name];
  // bình luận trên PR thật hiện là bản tiếng Anh (bot sửa bình luận cũ ở mỗi lần chạy)
  const open = useText({en: 'See it on GitHub', vi: name === 'run-jobs' ? 'Xem trên GitHub' : 'Xem bản tiếng Anh trên GitHub'});
  const file = `${useText({en: 'en', vi: 'vi'})}/${name}`;
  const src = useBaseUrl(`/img/demo/${file}.webp`);
  const [width, height] = sizes[file];
  return (
    <figure className={styles.shot}>
      <a href={src} target="_blank" rel="noreferrer">
        <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      </a>
      {caption && <figcaption>{text} <a href={PR + pr}>{open}</a>.</figcaption>}
    </figure>
  );
}
