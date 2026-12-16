import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Example from '@site/src/components/Example';
import HomeDemo from '@site/src/components/HomeDemo';
import {Architecture, Retraining} from '@site/src/components/Diagram';
import styles from './index.module.css';

const ROWS = [
  ['Phân loại lỗi vào một trong 13 loại', true, true],
  ['Chỉ ra dòng log làm căn cứ', true, true],
  ['Gợi ý người nên xử lý', true, true],
  ['Tìm nguyên nhân trong code của pull request', false, true],
  ['Đặt gợi ý sửa ngay trên dòng code', false, true],
  ['Chạy thử bản sửa trước khi bạn áp dụng', false, true],
];

export default function Home() {
  return (
    <Layout description="Bot cho GitHub Actions: đọc log CI bị lỗi của dự án Java/Kotlin và bình luận nguyên nhân vào pull request.">
      <main className={styles.page}>
        <section className={styles.hero}>
          <div>
            <h1>Biết vì sao CI&nbsp;lỗi, ngay trong pull&nbsp;request</h1>
            <p>
              CI Triage Bot đọc log của lần chạy lỗi rồi bình luận: lỗi thuộc loại nào, dòng log nào là căn cứ, ai nên xử lý.
              Dành cho dự án Java và Kotlin dùng Maven hoặc Gradle trên GitHub Actions.
            </p>
            <div className={styles.actions}>
              <Link className="button button--primary button--lg" to="/docs/installation">Cài đặt</Link>
              <Link className="button button--link button--lg" to="/docs/intro">Đọc tài liệu</Link>
            </div>
          </div>
          <HomeDemo />
        </section>

        <section className={styles.install}>
          <div>
            <h2>Cài bằng một file</h2>
            <p>
              Thêm file này vào nhánh mặc định và đổi <code>Build</code> thành tên workflow của bạn. Không cần máy chủ, secret
              hay chỉnh Settings.
            </p>
            <p>Muốn gỡ bot, bạn chỉ cần xóa file.</p>
          </div>
          <Example file="ci-bot.yml" path=".github/workflows/ci-bot.yml" />
        </section>

        <section>
          <h2>Dùng ngay, thêm Claude khi cần</h2>
          <p className={styles.lead}>
            Phần phân loại dùng mô hình riêng, chạy trên máy của GitHub Actions. Thêm token Claude của bạn thì bot đọc cả code
            để tìm nguyên nhân.
          </p>
          <div className={styles.scroll}>
            <table className={styles.compare}>
              <thead>
                <tr><th scope="col">Bot làm được gì</th><th scope="col">Mặc định</th><th scope="col">Có Claude</th></tr>
              </thead>
              <tbody>
                {ROWS.map(([name, a, b]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    {[a, b].map((v, i) => <td key={i} className={v ? styles.yes : styles.no}>{v ? 'Có' : 'Không'}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p><Link to="/docs/guide/claude">Cách bật Claude</Link></p>
        </section>

        <section>
          <h2>Từ log đến bình luận</h2>
          <p className={styles.lead}>
            Bot chia việc thành ba job. Job giữ secret không bao giờ chạy code của pull request, còn job chạy code đó không có
            gì để lộ.
          </p>
          <Architecture />
          <p><Link to="/docs/reference/how-it-works">Cách hoạt động</Link></p>
        </section>

        <section>
          <h2>Học lại từ những lỗi mới</h2>
          <p className={styles.lead}>
            Log CI thay đổi theo thời gian, nên mô hình học một lần sẽ kém dần. Vòng học lại dùng chính xác nhận của người sửa
            lỗi, và mô hình chỉ đổi khi có người duyệt.
          </p>
          <Retraining />
          <p><Link to="/docs/reference/retraining">Vòng học lại</Link></p>
        </section>

        <section className={styles.two}>
          <div>
            <h2>Bạn giữ quyền quyết định</h2>
            <p>
              Bot không tự sửa code. Claude chỉ được đọc, không chạy lệnh. Code của pull request chỉ chạy trong container, ở một
              job không có secret và không có quyền nào.
            </p>
            <Link to="/docs/security">Quyền và an toàn</Link>
          </div>
          <div>
            <h2>Biết rõ giới hạn</h2>
            <p>
              Trên những repo chưa từng thấy, mô hình đạt macro-F1 trung bình 0,79. Với log lạ, kết quả kém hơn nhiều, nên bình
              luận luôn ghi rõ khi bot chưa đủ chắc.
            </p>
            <Link to="/docs/reference/accuracy">Độ chính xác và giới hạn</Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
