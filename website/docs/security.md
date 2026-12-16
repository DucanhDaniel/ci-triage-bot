---
sidebar_label: Permissions and security
---

# Permissions and security

The bot reads code written by other people. It is designed so that code in a PR never gets near your tokens.

## Three separate jobs

| Job | What it does | Secrets | Runs the PR's code |
|---|---|---|---|
| **triage** | Reads the log, classifies, calls Claude, comments | Yes | No |
| **verify** | Tests the fix in a Docker container | None, and no permissions | Yes |
| **report** | Adds the test result to the comment | Only GitHub's token for commenting | No |

Without Claude, only the first job runs.

## Where your data goes

- **Classification** runs on GitHub Actions machines. Your log isn't sent to any server of ours.
- **With Claude on**, the relevant code and log excerpts are sent to Anthropic.
- The bot downloads its models from [GitHub Releases](https://github.com/DucanhDaniel/ci-triage-bot/releases) and Hugging Face. It checks the SHA-256 of its own model files before using them.

## Protection against misuse

- PRs from forks can't call Claude by default.
- Claude only has tools for reading and searching. Claude Code configuration in the PR is deleted first, because it could contain commands that run automatically.
- A fix can't touch workflow files, build files or lint configuration.
- Every change waits for a person to click. The bot never merges or pushes to your branch.

The exact permissions are listed in [Workflow file](configuration/workflow.md#permissions).

## Pin a version

The `@v1` tag moves with each release. If your policy requires it, use a full commit SHA instead.

## Report a vulnerability

Don't describe a vulnerability in a public issue. Open an issue that only says you have a security report, and the maintainer will arrange a private conversation.
