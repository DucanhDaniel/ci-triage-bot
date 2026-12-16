---
sidebar_label: Accuracy and limits
---

# Accuracy and limits

## On repositories it has never seen

The model learned from the logs of 278 open-source repositories. The data was split into 5 parts by repository. Each time, the model trained on the other parts and was scored on the part it had never seen.

| Round | 1 | 2 | 3 | 4 | 5 | Average |
|---|---|---|---|---|---|---|
| Macro-F1 by failure type | 0.80 | 0.81 | 0.80 | 0.84 | 0.68 | **0.79** |

Macro-F1 is the average score across failure types, with each type counting equally. The maximum is 1. The released bot uses the model from round 4.

## What this number doesn't tell you

**The reference labels come from rules.** The score measures how well the model agrees with a set of rules that look for known signs in the log. Logs with clear signs therefore make up most of the data.

**Unfamiliar logs are much harder.** On 73 runs that the rules could not label and a person labeled instead, the model was right about **4 times out of 10**.

So pay attention to the *chưa đủ tin cậy* (not confident) verdict in the comment.

## What the bot can't do yet

- It doesn't support languages other than Java and Kotlin, or build tools other than Maven and Gradle.
- It doesn't recognize flaky tests or breaking API changes.
- It doesn't analyze runs triggered by a push.
- When several jobs fail, it gives one failure type for all of them and reads the logs of at most 2 jobs.
- The root cause and the fix are written by AI. They can be wrong even when the fix passes its test.

## The Claude part

We have no accuracy figure yet for root cause analysis in this release. Treat it as a starting point and read it carefully before you apply anything.
