import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Example from '@site/src/components/Example';
import HomeDemo from '@site/src/components/HomeDemo';
import Shot from '@site/src/components/Shot';
import {Architecture, Retraining} from '@site/src/components/Diagram';
import useText from '@site/src/useText';
import styles from './index.module.css';

const TEXT = {
  en: {
    description: 'A bot for GitHub Actions that reads failed CI logs of Java and Kotlin projects and explains the failure on the pull request.',
    title: <>Know why CI failed, right in the pull&nbsp;request</>,
    intro: 'CI Triage Bot reads the log of a failed run and comments with the type of failure, the log lines that show it and who should look at it. For Java and Kotlin projects that use Maven or Gradle on GitHub Actions.',
    install: 'Install',
    docs: 'Read the docs',
    statsTitle: 'Measured on real failures',
    stats: [
      {value: '58 of 65', label: 'root causes found by Claude, starting from the log lines the bot picks'},
      {value: '34%', label: 'fewer tokens than giving Claude the whole log, which finds 61 of 65'},
      {value: '0.79', label: 'average macro-F1 for the failure type, on repositories the model has never seen'},
      {value: '61,552', label: 'failed runs from 263 open-source repositories, used to train and test the model'},
    ],
    statsNote: 'On another 60 failures, from our own data, the bot got 46 right and the whole log got 55.',
    statsLink: 'See how we measured this',
    fileTitle: 'Install it with one file',
    file: <>Add this file to your default branch and replace <code>Build</code> with the name of your workflow. You don't need a server, a secret or any change in Settings.</>,
    remove: 'To uninstall the bot, delete the file.',
    realTitle: 'On a real pull request',
    real: 'A change made the method return a message instead of throwing an exception, so a test failed. The bot explains why and puts the fix on that line.',
    claudeTitle: 'Useful right away, better with Claude',
    claude: 'Classification uses a dedicated model that runs on GitHub Actions. Add your Claude token and the bot also reads the code to find the root cause.',
    columns: ['What the bot does', 'By default', 'With Claude'],
    yes: 'Yes',
    no: 'No',
    rows: ['Classify the failure into one of 13 types', 'Show the log lines that support it', 'Suggest who should handle it', "Find the root cause in the pull request's code", 'Suggest a fix on the line itself', 'Test the fix before you apply it'],
    claudeLink: 'Turn on Claude',
    howTitle: 'From log to comment',
    how: "The work is split into three jobs. The job that has your secrets never runs the pull request's code, and the job that runs that code has nothing to leak.",
    howLink: 'How it works',
    learnTitle: 'Learning from new failures',
    learn: 'CI logs change over time, so a model trained once slowly gets worse. The retraining loop uses confirmations from the developers who fixed the failures, and the model only changes when a person approves it.',
    learnLink: 'Retraining loop',
    safeTitle: 'You stay in control',
    safe: "The bot never edits your code by itself. Claude can only read, not run commands. The pull request's code only runs in a container, in a job with no secrets and no permissions.",
    safeLink: 'Permissions and security',
    limitTitle: 'Clear about its limits',
    limit: 'On repositories it has never seen, the model reaches an average macro-F1 of 0.79. It does much worse on unfamiliar logs, so every comment says whether the bot is confident.',
    limitLink: 'Accuracy and limits',
  },
  vi: {
    description: 'Bot cho GitHub Actions: đọc log CI bị lỗi của dự án Java/Kotlin và bình luận nguyên nhân vào pull request.',
    title: <>Biết vì sao CI&nbsp;lỗi, ngay trong pull&nbsp;request</>,
    intro: 'CI Triage Bot đọc log của lần chạy lỗi rồi bình luận: lỗi thuộc loại nào, dòng log nào là căn cứ, ai nên xử lý. Dành cho dự án Java và Kotlin dùng Maven hoặc Gradle trên GitHub Actions.',
    install: 'Cài đặt',
    docs: 'Đọc tài liệu',
    statsTitle: 'Đo trên lỗi thật',
    stats: [
      {value: '58/65', label: 'lỗi được Claude tìm đúng nguyên nhân, từ những dòng log bot chọn'},
      {value: '34%', label: 'token ít hơn so với đưa Claude toàn bộ log, cách này đúng 61/65'},
      {value: '0,79', label: 'macro-F1 trung bình khi phân loại lỗi, trên những repo mô hình chưa từng thấy'},
      {value: '61.552', label: 'lần chạy lỗi của 263 repo mã nguồn mở, dùng để huấn luyện và kiểm tra mô hình'},
    ],
    statsNote: 'Trên 60 lỗi khác lấy từ dữ liệu của chúng tôi, bot đúng 46 lỗi, còn đưa toàn bộ log đúng 55.',
    statsLink: 'Xem cách đo',
    fileTitle: 'Cài bằng một file',
    file: <>Thêm file này vào nhánh mặc định và đổi <code>Build</code> thành tên workflow của bạn. Không cần máy chủ, secret hay chỉnh Settings.</>,
    remove: 'Muốn gỡ bot, bạn chỉ cần xóa file.',
    realTitle: 'Trên một pull request thật',
    real: 'Một thay đổi khiến hàm trả về thông báo thay vì ném ngoại lệ, nên test thất bại. Bot giải thích lý do và đặt cách sửa ngay trên dòng đó.',
    claudeTitle: 'Dùng ngay, thêm Claude khi cần',
    claude: 'Phần phân loại dùng mô hình riêng, chạy trên máy của GitHub Actions. Thêm token Claude của bạn thì bot đọc cả code để tìm nguyên nhân.',
    columns: ['Bot làm được gì', 'Mặc định', 'Có Claude'],
    yes: 'Có',
    no: 'Không',
    rows: ['Phân loại lỗi vào một trong 13 loại', 'Chỉ ra dòng log làm căn cứ', 'Gợi ý người nên xử lý', 'Tìm nguyên nhân trong code của pull request', 'Đặt gợi ý sửa ngay trên dòng code', 'Chạy thử bản sửa trước khi bạn áp dụng'],
    claudeLink: 'Cách bật Claude',
    howTitle: 'Từ log đến bình luận',
    how: 'Bot chia việc thành ba job. Job giữ secret không bao giờ chạy code của pull request, còn job chạy code đó không có gì để lộ.',
    howLink: 'Cách hoạt động',
    learnTitle: 'Học lại từ những lỗi mới',
    learn: 'Log CI thay đổi theo thời gian, nên mô hình học một lần sẽ kém dần. Vòng học lại dùng chính xác nhận của người sửa lỗi, và mô hình chỉ đổi khi có người duyệt.',
    learnLink: 'Vòng học lại',
    safeTitle: 'Bạn giữ quyền quyết định',
    safe: 'Bot không tự sửa code. Claude chỉ được đọc, không chạy lệnh. Code của pull request chỉ chạy trong container, ở một job không có secret và không có quyền nào.',
    safeLink: 'Quyền và an toàn',
    limitTitle: 'Biết rõ giới hạn',
    limit: 'Trên những repo chưa từng thấy, mô hình đạt macro-F1 trung bình 0,79. Với log lạ, kết quả kém hơn nhiều, nên bình luận luôn ghi rõ khi bot chưa đủ chắc.',
    limitLink: 'Độ chính xác và giới hạn',
  },
};
const FREE = 3; // số dòng đầu trong bảng có sẵn khi không dùng Claude

export default function Home() {
  const t = useText(TEXT);
  return (
    <Layout description={t.description}>
      <main className={styles.page}>
        <section className={styles.hero}>
          <div>
            <h1>{t.title}</h1>
            <p>{t.intro}</p>
            <div className={styles.actions}>
              <Link className="button button--primary button--lg" to="/docs/installation">{t.install}</Link>
              <Link className="button button--link button--lg" to="/docs/intro">{t.docs}</Link>
            </div>
          </div>
          <HomeDemo />
        </section>

        <section>
          <h2>{t.statsTitle}</h2>
          <ul className={styles.stats}>
            {t.stats.map((s) => <li key={s.value}><strong>{s.value}</strong>{s.label}</li>)}
          </ul>
          <p>{t.statsNote} <Link to="/docs/reference/accuracy">{t.statsLink}</Link></p>
        </section>

        <section className={styles.install}>
          <div>
            <h2>{t.fileTitle}</h2>
            <p>{t.file}</p>
            <p>{t.remove}</p>
          </div>
          <Example file="ci-bot.yml" path=".github/workflows/ci-bot.yml" />
        </section>

        <section>
          <h2>{t.realTitle}</h2>
          <p className={styles.lead}>{t.real}</p>
          <div className={styles.shots}>
            <Shot name="comment-test" />
            <Shot name="suggestion" />
          </div>
        </section>

        <section>
          <h2>{t.claudeTitle}</h2>
          <p className={styles.lead}>{t.claude}</p>
          <div className={styles.scroll}>
            <table className={styles.compare}>
              <thead>
                <tr>{t.columns.map((c) => <th scope="col" key={c}>{c}</th>)}</tr>
              </thead>
              <tbody>
                {t.rows.map((name, i) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    <td className={i < FREE ? styles.yes : styles.no}>{i < FREE ? t.yes : t.no}</td>
                    <td className={styles.yes}>{t.yes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p><Link to="/docs/guide/claude">{t.claudeLink}</Link></p>
        </section>

        <section>
          <h2>{t.howTitle}</h2>
          <p className={styles.lead}>{t.how}</p>
          <Architecture />
          <p><Link to="/docs/reference/how-it-works">{t.howLink}</Link></p>
        </section>

        <section>
          <h2>{t.learnTitle}</h2>
          <p className={styles.lead}>{t.learn}</p>
          <Retraining />
          <p><Link to="/docs/reference/retraining">{t.learnLink}</Link></p>
        </section>

        <section className={styles.two}>
          <div>
            <h2>{t.safeTitle}</h2>
            <p>{t.safe}</p>
            <Link to="/docs/security">{t.safeLink}</Link>
          </div>
          <div>
            <h2>{t.limitTitle}</h2>
            <p>{t.limit}</p>
            <Link to="/docs/reference/accuracy">{t.limitLink}</Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
