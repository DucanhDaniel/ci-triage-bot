---
sidebar_label: Releasing
---

# Release a new version

For maintainers.

1. In the research repository, run `python -m project3.demo.release`, then check `git diff` in this repository.
2. Commit, push and wait for the **Test** workflow to pass.
3. Create the tag:

   ```bash
   git tag v1.1.1
   git push origin v1.1.1
   ```

The **Release** workflow runs the tests, downloads the model and checks its SHA-256, runs the model on a sample log, creates the GitHub release and then moves the `v1` tag to the new version. If any step fails, `v1` stays where it is.

## Version numbers

| Change | Example |
|---|---|
| Bug fix | `v1.0.1` |
| New feature, users don't have to change anything | `v1.1.0` |
| Users must change their files, such as a renamed secret or a new permission | `v2.0.0` |

## Change the model

Model files are in their own release, such as `weights-v1`.

1. Update the paths in `src/project3/demo/release.py` in the research repository.
2. Run `python -m project3.demo.release --weights-tag weights-v2`.
3. Create the `weights-v2` release, mark it as a pre-release and attach the two files from `dist/weights/`.
4. Release a version as above. Keep `weights-v1` for repositories pinned to an older version.
