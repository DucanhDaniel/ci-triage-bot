---
sidebar_label: Accuracy and limits
---

import Benchmark from '@site/src/components/Benchmark';

# Accuracy and limits

The bot has two parts, and we measured them separately: the model that names the failure type, and Claude, which looks for the root cause.

## Failure type, on repositories it has never seen

The data has 61,552 failed runs from 263 open-source repositories. It was split into 5 parts by repository. Each time, the model trained on the other parts and was scored on the part it had never seen.

| Round | 1 | 2 | 3 | 4 | 5 | Average |
|---|---|---|---|---|---|---|
| Macro-F1 by failure type | 0.80 | 0.81 | 0.80 | 0.84 | 0.68 | **0.79** |

Macro-F1 is the average score across failure types, with each type counting equally. The maximum is 1. The released bot uses the model from round 4.

### What this number doesn't tell you

**The reference labels come from rules.** The score measures how well the model agrees with a set of rules that look for known signs in the log. Logs with clear signs therefore make up most of the data.

**Unfamiliar logs are much harder.** On 73 runs that the rules could not label and a person labeled instead, the model was right about **4 times out of 10**.

So pay attention to the *not confident* verdict in the comment.

## Root cause, with Claude

We ran Claude on 65 real failures from 65 repositories and compared its answers with the known cause, which in most cases is the fix the developers made. The bot gives Claude a few log lines picked by its model. We also tried three other ways of giving it the log.

<Benchmark />

- **Compared with the whole log**, the bot uses 34% fewer tokens and gets 3 fewer root causes right.
- **Compared with keyword search plus the end of the log**, it also gets 3 fewer right, with 63% fewer tokens and about half the cost.
- **Compared with the last 5 error lines**, it gets 13 more right with 58% fewer tokens.

### A less favorable test

We also ran 60 other failures, all from our own data, with the same model picking the lines. The bot's method got 46 right, 12 partly right and 2 wrong. The whole log got 55 right. The bot did worst on dependency failures.

So read the root cause as a starting point, and check it before you apply anything.

### How we measured it

- **Failures:** 41 come from GHA-Bench and 4 from LogDx-CI, two public benchmarks. The other 20 come from our own data, to cover failure types the benchmarks lack. When a repository was in our data, we used a model that had not been trained on it.
- **Claude:** every method used Claude Opus 5.5 with read-only access to the code. The instructions were an earlier version of the bot's. The current ones also ask for a fix that can be applied directly.
- **Keyword search:** this is one of the two best methods in LogDx-CI.
- **Grading:** Claude Opus 5.5 also graded the answers against the known cause. The answers were shuffled and not labeled by method. No person checked every grade.
- **Tokens, cost and time:** these are averages per failure. Tokens are input tokens, cost uses API prices, and time covers only the Claude step.

## What the bot can't do yet

- It doesn't support languages other than Java and Kotlin, or build tools other than Maven and Gradle.
- It doesn't recognize flaky tests or breaking API changes.
- It doesn't analyze runs triggered by a push.
- When several jobs fail, it gives one failure type for all of them and reads the logs of at most 2 jobs.
- The root cause and the fix are written by AI. They can be wrong even when the fix passes its test.
