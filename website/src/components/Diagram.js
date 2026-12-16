import React from 'react';
import styles from './Diagram.module.css';

function Box({x, y, w = 150, h = 62, title, sub, kind}) {
  return (
    <g className={kind ? styles[kind] : undefined}>
      <rect className={styles.box} x={x} y={y} width={w} height={h} rx="8" />
      <text className={styles.title} x={x + w / 2} y={y + (sub ? h / 2 - 4 : h / 2 + 5)}>{title}</text>
      {sub && <text className={styles.sub} x={x + w / 2} y={y + h / 2 + 15}>{sub}</text>}
    </g>
  );
}

function Arrow({d, id}) {
  return <path className={styles.arrow} d={d} markerEnd={`url(#${id})`} />;
}

function Svg({id, height, label, children}) {
  return (
    <div className={styles.scroll} tabIndex={0} role="group" aria-label={label}>
      <svg viewBox={`0 0 960 ${height}`} role="img" aria-label={label}>
        <defs>
          <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path className={styles.head} d="M0 0 10 5 0 10z" />
          </marker>
        </defs>
        {children}
      </svg>
    </div>
  );
}

export function Architecture() {
  const a = 'arrow-arch';
  return (
    <figure className={styles.figure}>
      <Svg id={a} height={400} label="Kiến trúc: build lỗi kích hoạt job triage để phân loại và bình luận, job verify chạy thử bản sửa, job report điền kết quả vào bình luận">
        <rect className={styles.zone} x="5" y="30" width="190" height="365" rx="12" />
        <text className={styles.zoneName} x="22" y="55">Repo của bạn</text>
        <rect className={styles.zone} x="225" y="30" width="730" height="365" rx="12" />
        <text className={styles.zoneName} x="242" y="55">Workflow của bot, chạy trên GitHub Actions</text>

        <rect className={styles.job} x="242" y="70" width="696" height="132" rx="10" />
        <text className={styles.jobName} x="256" y="93">Job triage: giữ secret, không chạy code của PR</text>
        <rect className={styles.job} x="682" y="272" width="256" height="108" rx="10" />
        <text className={styles.jobName} x="696" y="295">Job verify: không secret</text>
        <rect className={styles.job} x="380" y="272" width="256" height="108" rx="10" />
        <text className={styles.jobName} x="394" y="295">Job report</text>

        <Box x={25} y={115} title="Build lỗi" sub="do một PR kích hoạt" />
        <Box x={25} y={306} title="Pull request" sub="nhận bình luận" />
        <Box x={256} y={115} title="Tải log" sub="và file PR đã đổi" />
        <Box x={429} y={115} title="Phân loại lỗi" sub="mô hình riêng" kind="model" />
        <Box x={602} y={115} title="Tìm nguyên nhân" sub="Claude, tùy chọn" kind="optional" />
        <Box x={775} y={115} title="Bình luận" sub="và gợi ý sửa" />
        <Box x={775} y={306} title="Chạy thử bản sửa" sub="trong container" kind="optional" />
        <Box x={433} y={306} title="Điền kết quả" sub="vào bình luận" kind="optional" />

        <Arrow id={a} d="M175 146H254" />
        <Arrow id={a} d="M406 146H427" />
        <Arrow id={a} d="M579 146H600" />
        <Arrow id={a} d="M752 146H773" />
        <Arrow id={a} d="M815 177V236H100V304" />
        <Arrow id={a} d="M885 177V304" />
        <Arrow id={a} d="M775 337H585" />
        <Arrow id={a} d="M433 337H177" />
        <text className={styles.note} x="330" y="228">bình luận phân tích</text>
        <text className={styles.note} x="893" y="242">nếu có</text>
        <text className={styles.note} x="893" y="258">bản sửa</text>
      </Svg>
      <figcaption>
        Viền nét đứt: chỉ chạy khi bật Claude. Ngoài Claude, log và code không rời khỏi GitHub.
      </figcaption>
    </figure>
  );
}

export function Retraining() {
  const a = 'arrow-learn';
  const w = 205;
  return (
    <figure className={styles.figure}>
      <Svg id={a} height={290} label="Vòng học lại: bot bình luận, người sửa xác nhận loại lỗi, gom dữ liệu hằng tháng, học tiếp, so với mô hình cũ, mở pull request, người duyệt merge rồi quay lại từ đầu">
        <Box x={5} y={20} w={w} h={74} title="Bot phân loại lỗi" sub="và bình luận vào PR" kind="model" />
        <Box x={253} y={20} w={w} h={74} title="Người sửa xác nhận" sub="đúng loại, hoặc chọn loại khác" />
        <Box x={502} y={20} w={w} h={74} title="Gom lỗi mới mỗi tháng" sub="chỉ lấy lỗi cũ hơn 7 ngày" />
        <Box x={750} y={20} w={w} h={74} title="Đủ 50 lần lỗi?" sub="chưa đủ thì chờ tháng sau" />
        <Box x={750} y={196} w={w} h={74} title="Học tiếp trên GPU" sub="lỗi mới + một phần dữ liệu cũ" />
        <Box x={502} y={196} w={w} h={74} title="So với mô hình cũ" sub="trên log mới và log cũ" />
        <Box x={253} y={196} w={w} h={74} title="Mở PR cập nhật" sub="kèm bảng so sánh" />
        <Box x={5} y={196} w={w} h={74} title="Người duyệt merge" sub="mô hình mới được dùng" />
        <Arrow id={a} d="M210 57H251" />
        <Arrow id={a} d="M458 57H500" />
        <Arrow id={a} d="M707 57H748" />
        <Arrow id={a} d="M852 94V194" />
        <Arrow id={a} d="M750 233H709" />
        <Arrow id={a} d="M502 233H460" />
        <Arrow id={a} d="M253 233H212" />
        <Arrow id={a} d="M107 196V96" />
        <text className={styles.note} x="862" y="150">đủ</text>
      </Svg>
      <figcaption>Đang thử nghiệm ở một repo, chưa có trong bản v1.</figcaption>
    </figure>
  );
}
