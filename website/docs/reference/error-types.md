---
sidebar_label: Failure types
---

# Failure types

The bot classifies on three levels: where the problem is, how to handle it, and the specific type. There are 13 types. The name in parentheses is the code shown in the comment.

## Project failures

Something in the repository needs to change: code, tests, build files or documentation.

### Fix the code from the error message

The error message already points to the file and line.

| Type | Meaning | Typical signs in the log |
|---|---|---|
| Compilation error (`compile`) | The code doesn't compile: bad syntax, wrong type, missing method | `COMPILATION ERROR`, `cannot find symbol`, `Unresolved reference` |
| Code quality (`quality`) | Formatting, lint or static analysis rules are broken | `The following files had format violations`, Checkstyle errors |
| Documentation (`doc`) | Javadoc has a bad reference or an invalid tag | `error: reference not found` |
| Build configuration (`buildconfig`) | `pom.xml` or `build.gradle` is wrong | `'dependencies.dependency.version' … is missing`, `Script compilation error` |

### Reproduce locally

The CI log is often not enough. Run `mvn verify` or `gradle check` on your machine to see the details.

| Type | Meaning | Typical signs in the log |
|---|---|---|
| Unit test (`testfailure`) | A unit test fails | `Tests run: …, Failures: …`, `… tests completed, … failed` |
| Dependency (`dependency`) | A library is missing or versions conflict | `Could not find …`, `Non-resolvable parent POM` |
| License header (`license`) | A file has no license header | `Some files do not have the expected license header` |

### Fix based on CI results

The failure only shows up in the CI environment, so it is hard to reproduce locally.

| Type | Meaning | Typical signs in the log |
|---|---|---|
| Integration test (`itestfailure`) | A test that needs a real server, a container or an Android emulator fails | Test names ending in `IT`, `connected…AndroidTest` |

## CI environment failures

The project's code usually doesn't need to change.

### Fix the CI configuration

Re-running won't help until the configuration is fixed.

| Type | Meaning | Typical signs in the log |
|---|---|---|
| CI or runner configuration (`infra`) | The workflow file, a secret, a permission or the runner setup is wrong | `Can't find 'action.yml'`, token errors |
| Git operation (`git`) | The workflow can't push to or pull from a repository | `failed to push some refs` |
| Android environment (`androidsdk`) | The emulator isn't ready or the SDK can't be installed | `could not connect to TCP port 5554` |

### Check external infrastructure

Check the external service, then re-run the job once it's back.

| Type | Meaning | Typical signs in the log |
|---|---|---|
| Network or external service (`network`) | A library, action or image can't be downloaded | `Docker pull failed`, `Too Many Requests` |
| Runner stopped (`crash`) | The CI machine shut down, ran out of memory or timed out | `The runner has received a shutdown signal`, `Java heap space` |

:::note
The model doesn't just search for these signs. It reads the surrounding log as well. They are listed here so you can compare them with your own log.
:::

## Other failure cases

- **Flaky tests** (tests that pass and fail intermittently) are currently grouped under unit test failures (`testfailure`).
- **Breaking API changes** are planned as a separate category in a future release.
