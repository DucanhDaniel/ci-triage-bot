---
sidebar_label: Troubleshooting
---

# Troubleshooting

## The CI bot workflow doesn't start

- **Wrong workflow name.** The name in `workflows: [...]` must exactly match the `name:` line of your build workflow.
- **The file isn't on the default branch.** GitHub only reads `ci-bot.yml` from the default branch, not from a PR.
- **Actions is off.** In a fork, you have to turn on Actions yourself in the **Actions** tab.

## The CI bot run says "skipped"

This is normal when the build passed, was canceled, or was triggered by a push. The bot only analyzes failed runs of a PR.

## GitHub says the workflow file is invalid

- **Missing permissions.** Keep all 4 lines under `permissions`.
- **Your organization blocks external workflows.** An admin must allow `DucanhDaniel/ci-triage-bot`.
- **Wrong indentation.** `secrets:` must line up with `uses:`.

## The CI bot run finished but there is no comment

Open the **Triage** step of the run to see its messages. The most common reason is that the log is gone: GitHub only keeps logs for a limited time (90 days by default). The bot also doesn't comment if it can't find an open PR for the branch.

## There is a token but no root cause

1. Check that `ci-bot.yml` on the default branch has the two `secrets` lines.
2. The secret must be named `CLAUDE_CODE_OAUTH_TOKEN`.
3. Re-run the **build** workflow, not **CI bot**.
4. For PRs from forks, the bot [doesn't call Claude by default](guide/claude.md#pull-requests-from-forks).

If the comment says *Agent chưa chạy được* (the agent could not run), the reason follows. Usually the token has expired or your Claude plan has reached its limit.

## The comment says "Không chạy thử bản sửa"

This means the fix was not tested. See the [list of reasons](guide/verify-fix.mdx#when-the-bot-doesnt-test-the-fix).

## There is no checkbox to create a fix PR

See [when it appears](guide/fix-pull-request.mdx#when-the-checkbox-appears). The file must be named exactly `ci-bot-fix.yml`.

## The failure type is wrong

Please [open an issue](https://github.com/DucanhDaniel/ci-triage-bot/issues/new) with a link to the failed build and the correct type. Don't paste logs that contain private information.
