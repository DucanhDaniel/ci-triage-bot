---
sidebar_label: Find the root cause with Claude
---

# Find the root cause with Claude

With a Claude token, the bot reads the code at the failing commit, finds the root cause and suggests a fix.

## Turn on Claude

### 1. Get a token

On your machine, install [Claude Code](https://code.claude.com/docs) and run:

```bash
claude setup-token
```

Your browser opens so you can sign in. The token then appears in the terminal. Usage counts toward your Claude plan.

### 2. Save the token in GitHub

Go to **Settings → Secrets and variables → Actions → New repository secret**:

- **Name:** `CLAUDE_CODE_OAUTH_TOKEN`
- **Secret:** the token you just got

Don't put the token in a file in the repository.

### 3. Use it in the workflow

Add the two `secrets` lines to `ci-bot.yml`, aligned with `uses`:

```yaml title=".github/workflows/ci-bot.yml"
jobs:
  bot:
    uses: DucanhDaniel/ci-triage-bot/.github/workflows/triage.yml@v1
    // highlight-start
    secrets:
      claude_token: ${{ secrets.CLAUDE_CODE_OAUTH_TOKEN }}
    // highlight-end
```

To apply this to a PR that is already failing, [re-run the build workflow](../try-it.md#run-again-after-changing-the-configuration).

## Use an API key instead

If you have a pay-as-you-go API key, save it as a secret and pass it as `anthropic_api_key`:

```yaml
    secrets:
      anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}
```

Set only one of the two.

## Cost

The bot calls Claude once for each failed build of a PR. The number of tokens depends on the size of the repository and the difficulty of the failure, and is shown at the end of the comment. In [this example](https://github.com/DucanhDaniel/SchoolManager/pull/1#issuecomment-7762214573), a small repository, Claude used about 27,000 tokens in 13 seconds. Across [65 real failures](../reference/accuracy.md#root-cause-with-claude), mostly in larger repositories, the average was 72,000 tokens, which costs about $0.16 at API prices.

You can choose another model with [`claude-model`](../configuration/workflow.md#inputs).

## What Claude can do

- Read files, search text and find files. It can't run commands or write files.
- It has no GitHub token.
- Claude Code configuration inside the PR (`.claude/`, `.mcp.json`) is ignored.

The relevant code and log excerpts are sent to Anthropic. Check your organization's rules before turning this on for a private repository.

## Limits on the suggested fix

The bot checks each fix against fixed rules. It rejects the **whole** fix if any change is:

- outside both the top 3 suspected files and the files changed by the PR;
- in a workflow file, a build file (`pom.xml`, `build.gradle` and so on) or lint configuration;
- in a test file, unless Claude concludes that the test is outdated.

When a fix is rejected, the comment still has the root cause, the fix in words and the reason for the rejection.

## Pull requests from forks

By default the bot doesn't call Claude for PRs from forks. An outsider could hide instructions in the code to trick the AI, or use up your quota. If you accept that risk, set [`agent_on_forks`](../configuration/ci-triage-json.mdx) to `true`.
