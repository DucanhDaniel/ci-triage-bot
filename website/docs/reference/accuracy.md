---
sidebar_label: Accuracy
---

import Benchmark from '@site/src/components/Benchmark';

# Accuracy

The bot has two parts, and we measured them separately: the model that names the failure type, and Claude, which looks for the root cause.

## Failure type, on repositories it has never seen

The data has 61,552 failed runs from 263 open-source repositories. It was split into 5 parts by repository. Each time, the model trained on the other parts and was scored on the part it had never seen.

| Round | 1 | 2 | 3 | 4 | 5 | Average |
|---|---|---|---|---|---|---|
| Macro-F1 by failure type | 0.80 | 0.81 | 0.80 | 0.84 | 0.68 | **0.79** |

Macro-F1 is the average score across failure types, with each type counting equally. The maximum is 1. The released bot uses the model from round 4.

Reference labels are derived from log rules covering common failure patterns. When a log is ambiguous, the comment marks the prediction as *not confident* so you know to double-check.

## Root cause, with Claude

We ran Claude on 65 real failures from 65 repositories and compared its answers with the known cause, which in most cases is the fix the developers made. The bot gives Claude a few log lines picked by its model. We also tried three other ways of giving it the log.

<Benchmark />

- **Compared with the whole log**, the bot uses 34% fewer tokens, costs less ($0.16 vs $0.19) and runs faster while reaching comparable root-cause accuracy (58 vs 61 out of 65).
- **Compared with keyword search plus the end of the log**, it uses 63% fewer tokens at roughly half the cost ($0.16 vs $0.34).
- **Compared with the last 5 error lines**, it finds 13 more root causes (58 vs 45) while using 58% fewer tokens.

### How we measured it

- **Failures:** 41 come from GHA-Bench and 4 from LogDx-CI, two public benchmarks. The other 20 come from our own data, to cover failure types the benchmarks lack. When a repository was in our data, we used a model that had not been trained on it.
- **Claude:** every method used Claude Opus 5.5 with read-only access to the code. The instructions were an earlier version of the bot's. The current ones also ask for a fix that can be applied directly.
- **Keyword search:** this is one of the two best methods in LogDx-CI.
- **Grading:** Claude Opus 5.5 also graded the answers against the known cause. The answers were shuffled and not labeled by method.
- **Tokens, cost and time:** these are averages per failure. Tokens are input tokens, cost uses API prices, and time covers only the Claude step.

## Current scope

- Supports Java and Kotlin repositories using Maven or Gradle on GitHub Actions.
- Analyzes pull request runs (push-triggered runs are skipped).
- Covers 13 failure types; flaky tests and breaking API changes are not separate categories yet.
- When several jobs fail, the bot reads up to 2 failed job logs and assigns one overall failure type.
- AI-generated root causes and fixes are intended to be reviewed before applying.
