import React from 'react';
import useText from '@site/src/useText';
import styles from './Diagram.module.css';

const TEXT = {
  en: {
    architecture: "Architecture: a failed build starts the triage job, which classifies and comments. The verify job tests the fix and the report job adds the result to the comment.",
    buildFails: "Build fails",
    triggeredByAPr: "triggered by a PR",
    pullRequest: "Pull request",
    getsTheComment: "gets the comment",
    getTheLog: "Get the log",
    andChangedFiles: "and changed files",
    classify: "Classify",
    dedicatedModel: "dedicated model",
    findTheCause: "Find the cause",
    claudeOptional: "Claude, optional",
    comment: "Comment",
    andSuggestAFix: "and suggest a fix",
    testTheFix: "Test the fix",
    inAContainer: "in a container",
    addTheResult: "Add the result",
    toTheComment: "to the comment",
    retraining: "Retraining loop: the bot comments, a developer confirms the type, data is collected monthly, training continues, the models are compared, a pull request is opened and a person merges it, then the loop repeats.",
    botClassifies: "Bot classifies",
    andCommentsOnThe: "and comments on the PR",
    developerConfirms: "Developer confirms",
    orPicksAnotherType: "or picks another type",
    collectMonthly: "Collect monthly",
    failuresOlderThan7: "failures older than 7 days",
    atLeast50Failures: "At least 50 failures?",
    ifNotWaitA: "if not, wait a month",
    trainOnAGpu: "Train on a GPU",
    newFailuresSomeOld: "new failures + some old data",
    compareModels: "Compare models",
    onNewAndOld: "on new and old logs",
    openAnUpdatePr: "Open an update PR",
    withTheComparison: "with the comparison",
    personMerges: "Person merges",
    theNewModelGoes: "the new model goes live",
    yourRepository: "Your repository",
    theBotsWorkflowOn: "The bot's workflow on GitHub Actions",
    triageJobHasSecrets: "triage job: has secrets, never runs the PR's code",
    verifyJobNoSecrets: "verify job: no secrets",
    reportJob: "report job",
    analysisComment: "analysis comment",
    ifThere: "if there",
    isAFix: "is a fix",
    yes: "yes",
    dashedBoxesOnlyRun: "Dashed boxes only run when Claude is on. Apart from Claude, your log and code stay on GitHub.",
    beingTestedInOne: "Being tested in one repository. Not part of v1.",
  },
  vi: {
    architecture: "Kiến trúc: build lỗi kích hoạt job triage để phân loại và bình luận, job verify chạy thử bản sửa, job report điền kết quả vào bình luận",
    buildFails: "Build lỗi",
    triggeredByAPr: "do một PR kích hoạt",
    pullRequest: "Pull request",
    getsTheComment: "nhận bình luận",
    getTheLog: "Tải log",
    andChangedFiles: "và file PR đã đổi",
    classify: "Phân loại lỗi",
    dedicatedModel: "mô hình riêng",
    findTheCause: "Tìm nguyên nhân",
    claudeOptional: "Claude, tùy chọn",
    comment: "Bình luận",
    andSuggestAFix: "và gợi ý sửa",
    testTheFix: "Chạy thử bản sửa",
    inAContainer: "trong container",
    addTheResult: "Điền kết quả",
    toTheComment: "vào bình luận",
    retraining: "Vòng học lại: bot bình luận, người sửa xác nhận loại lỗi, gom dữ liệu hằng tháng, học tiếp, so với mô hình cũ, mở pull request, người duyệt merge rồi quay lại từ đầu",
    botClassifies: "Bot phân loại lỗi",
    andCommentsOnThe: "và bình luận vào PR",
    developerConfirms: "Người sửa xác nhận",
    orPicksAnotherType: "đúng loại, hoặc chọn loại khác",
    collectMonthly: "Gom lỗi mới mỗi tháng",
    failuresOlderThan7: "chỉ lấy lỗi cũ hơn 7 ngày",
    atLeast50Failures: "Đủ 50 lần lỗi?",
    ifNotWaitA: "chưa đủ thì chờ tháng sau",
    trainOnAGpu: "Học tiếp trên GPU",
    newFailuresSomeOld: "lỗi mới + một phần dữ liệu cũ",
    compareModels: "So với mô hình cũ",
    onNewAndOld: "trên log mới và log cũ",
    openAnUpdatePr: "Mở PR cập nhật",
    withTheComparison: "kèm bảng so sánh",
    personMerges: "Người duyệt merge",
    theNewModelGoes: "mô hình mới được dùng",
    yourRepository: "Repo của bạn",
    theBotsWorkflowOn: "Workflow của bot, chạy trên GitHub Actions",
    triageJobHasSecrets: "Job triage: giữ secret, không chạy code của PR",
    verifyJobNoSecrets: "Job verify: không secret",
    reportJob: "Job report",
    analysisComment: "bình luận phân tích",
    ifThere: "nếu có",
    isAFix: "bản sửa",
    yes: "đủ",
    dashedBoxesOnlyRun: "Viền nét đứt: chỉ chạy khi bật Claude. Ngoài Claude, log và code không rời khỏi GitHub.",
    beingTestedInOne: "Đang thử nghiệm ở một repo, chưa có trong bản v1.",
  },
};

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
  const t = useText(TEXT);
  return (
    <figure className={styles.figure}>
      <Svg id={a} height={400} label={t.architecture}>
        <rect className={styles.zone} x="5" y="30" width="190" height="365" rx="12" />
        <text className={styles.zoneName} x="22" y="55">{t.yourRepository}</text>
        <rect className={styles.zone} x="225" y="30" width="730" height="365" rx="12" />
        <text className={styles.zoneName} x="242" y="55">{t.theBotsWorkflowOn}</text>

        <rect className={styles.job} x="242" y="70" width="696" height="132" rx="10" />
        <text className={styles.jobName} x="256" y="93">{t.triageJobHasSecrets}</text>
        <rect className={styles.job} x="682" y="272" width="256" height="108" rx="10" />
        <text className={styles.jobName} x="696" y="295">{t.verifyJobNoSecrets}</text>
        <rect className={styles.job} x="380" y="272" width="256" height="108" rx="10" />
        <text className={styles.jobName} x="394" y="295">{t.reportJob}</text>

        <Box x={25} y={115} title={t.buildFails} sub={t.triggeredByAPr} />
        <Box x={25} y={306} title={t.pullRequest} sub={t.getsTheComment} />
        <Box x={256} y={115} title={t.getTheLog} sub={t.andChangedFiles} />
        <Box x={429} y={115} title={t.classify} sub={t.dedicatedModel} kind="model" />
        <Box x={602} y={115} title={t.findTheCause} sub={t.claudeOptional} kind="optional" />
        <Box x={775} y={115} title={t.comment} sub={t.andSuggestAFix} />
        <Box x={775} y={306} title={t.testTheFix} sub={t.inAContainer} kind="optional" />
        <Box x={433} y={306} title={t.addTheResult} sub={t.toTheComment} kind="optional" />

        <Arrow id={a} d="M175 146H254" />
        <Arrow id={a} d="M406 146H427" />
        <Arrow id={a} d="M579 146H600" />
        <Arrow id={a} d="M752 146H773" />
        <Arrow id={a} d="M815 177V236H100V304" />
        <Arrow id={a} d="M885 177V304" />
        <Arrow id={a} d="M775 337H585" />
        <Arrow id={a} d="M433 337H177" />
        <text className={styles.note} x="330" y="228">{t.analysisComment}</text>
        <text className={styles.note} x="893" y="242">{t.ifThere}</text>
        <text className={styles.note} x="893" y="258">{t.isAFix}</text>
      </Svg>
      <figcaption>{t.dashedBoxesOnlyRun}</figcaption>
    </figure>
  );
}

export function Retraining() {
  const a = 'arrow-learn';
  const t = useText(TEXT);
  const w = 205;
  return (
    <figure className={styles.figure}>
      <Svg id={a} height={290} label={t.retraining}>
        <Box x={5} y={20} w={w} h={74} title={t.botClassifies} sub={t.andCommentsOnThe} kind="model" />
        <Box x={253} y={20} w={w} h={74} title={t.developerConfirms} sub={t.orPicksAnotherType} />
        <Box x={502} y={20} w={w} h={74} title={t.collectMonthly} sub={t.failuresOlderThan7} />
        <Box x={750} y={20} w={w} h={74} title={t.atLeast50Failures} sub={t.ifNotWaitA} />
        <Box x={750} y={196} w={w} h={74} title={t.trainOnAGpu} sub={t.newFailuresSomeOld} />
        <Box x={502} y={196} w={w} h={74} title={t.compareModels} sub={t.onNewAndOld} />
        <Box x={253} y={196} w={w} h={74} title={t.openAnUpdatePr} sub={t.withTheComparison} />
        <Box x={5} y={196} w={w} h={74} title={t.personMerges} sub={t.theNewModelGoes} />
        <Arrow id={a} d="M210 57H251" />
        <Arrow id={a} d="M458 57H500" />
        <Arrow id={a} d="M707 57H748" />
        <Arrow id={a} d="M852 94V194" />
        <Arrow id={a} d="M750 233H709" />
        <Arrow id={a} d="M502 233H460" />
        <Arrow id={a} d="M253 233H212" />
        <Arrow id={a} d="M107 196V96" />
        <text className={styles.note} x="862" y="150">{t.yes}</text>
      </Svg>
      <figcaption>{t.beingTestedInOne}</figcaption>
    </figure>
  );
}
