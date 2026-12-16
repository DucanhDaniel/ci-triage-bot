---
sidebar_label: Workflow file
---

# Workflow file

Options in `ci-bot.yml`, used when calling `triage.yml`.

## Inputs

| Name | Meaning | Default |
|---|---|---|
| `claude-model` | Claude model used to find the root cause | `claude-opus-5-5` |

```yaml
jobs:
  bot:
    uses: DucanhDaniel/ci-triage-bot/.github/workflows/triage.yml@v1
    with:
      claude-model: claude-sonnet-5-5
    secrets:
      claude_token: ${{ secrets.CLAUDE_CODE_OAUTH_TOKEN }}
```

## Secrets

Both are optional. Set only one.

| Name | Meaning |
|---|---|
| `claude_token` | Token created with `claude setup-token` |
| `anthropic_api_key` | Pay-as-you-go API key |

## Permissions

| Permission | Used to |
|---|---|
| `actions: read` | Read the log of the failed run |
| `contents: read` | Read the code at the failing commit |
| `pull-requests: write` | Comment and add fix suggestions |
| `issues: write` | Update the comment |

If one is missing, GitHub refuses to run the workflow. Only `ci-bot-fix.yml` also needs `contents: write`, to create a branch.
