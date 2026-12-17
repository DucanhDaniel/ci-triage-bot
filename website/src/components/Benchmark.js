import React from 'react';
import useText from '@site/src/useText';
import styles from './Benchmark.module.css';

// Nguồn: 65 lỗi thật, mỗi lỗi một repo (12/2026). correct = nguyên nhân đúng, tokens = token đầu vào trung bình (nghìn).
const TOTAL = 65;
const DATA = [
  {key: 'bot', correct: 58, partial: 6, wrong: 1, tokens: 72, usd: 0.16, seconds: 21},
  {key: 'full', correct: 61, partial: 3, wrong: 1, tokens: 109, usd: 0.19, seconds: 23},
  {key: 'grep', correct: 61, partial: 3, wrong: 1, tokens: 195, usd: 0.34, seconds: 27},
  {key: 'last', correct: 45, partial: 10, wrong: 10, tokens: 173, usd: 0.25, seconds: 32},
];
const MAX = Math.max(...DATA.map((d) => d.tokens));
const TEXT = {
  en: {
    label: 'Four ways to give Claude the log',
    columns: ['What Claude is given', 'Correct root causes', 'Partly correct', 'Wrong', 'Tokens per failure', 'Cost', 'Time'],
    bot: 'Lines picked by the model (this bot)',
    full: 'The whole log',
    grep: 'Keyword search plus the end of the log',
    last: 'The last 5 error lines',
    of: (n) => `${n} of ${TOTAL}`,
    k: (n) => `${n},000`,
    usd: (n) => `$${n.toFixed(2)}`,
    s: (n) => `${n} s`,
  },
  vi: {
    label: 'Bốn cách đưa log cho Claude',
    columns: ['Claude được đưa gì', 'Đúng nguyên nhân', 'Đúng một phần', 'Sai', 'Token mỗi lỗi', 'Chi phí', 'Thời gian'],
    bot: 'Những dòng do mô hình chọn (bot này)',
    full: 'Toàn bộ log',
    grep: 'Tìm theo từ khóa kèm phần cuối log',
    last: '5 dòng báo lỗi cuối cùng',
    of: (n) => `${n}/${TOTAL}`,
    k: (n) => `${n}.000`,
    usd: (n) => `${n.toFixed(2).replace('.', ',')} USD`,
    s: (n) => `${n} giây`,
  },
};

function Bar({share, children}) {
  return (
    <td className={styles.measure}>
      {children}
      <span className={styles.bar} style={{width: `${share * 100}%`}} aria-hidden="true" />
    </td>
  );
}

export default function Benchmark() {
  const t = useText(TEXT);
  return (
    <div className={styles.scroll} tabIndex={0} role="region" aria-label={t.label}>
      <table className={styles.table}>
        <thead>
          <tr>{t.columns.map((c) => <th scope="col" key={c}>{c}</th>)}</tr>
        </thead>
        <tbody>
          {DATA.map((d) => (
            <tr key={d.key} className={d.key === 'bot' ? styles.ours : undefined}>
              <th scope="row">{t[d.key]}</th>
              <Bar share={d.correct / TOTAL}>{t.of(d.correct)}</Bar>
              <td>{d.partial}</td>
              <td>{d.wrong}</td>
              <Bar share={d.tokens / MAX}>{t.k(d.tokens)}</Bar>
              <td>{t.usd(d.usd)}</td>
              <td>{t.s(d.seconds)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
