---
sidebar_label: Try the bot
---

# Try the bot on a failing PR

The quickest way to check that the bot works is to open a PR with a deliberate compilation error.

1. Create a branch and call a method that doesn't exist in a Java file:

   ```java
   studentService.searchByName("An"); // searchByName is not written yet
   ```

2. Push the branch and open a PR. To try the Claude features too, the branch must be in this repository, not in a fork.
3. Wait for the build workflow to fail. The **CI bot** workflow then starts by itself. You can follow it in the **Actions** tab.
4. The bot's comment appears on the PR. In our [test repository](https://github.com/DucanhDaniel/SchoolManager/pulls) this takes about 2 to 3 minutes.

When you're done, close the PR and delete the branch.

## Run again after changing the configuration

Open the **build** workflow run and choose **Re-run failed jobs**. Don't re-run the **CI bot** run, because GitHub would use the old configuration file again.

The bot updates its existing comment instead of adding a new one. Each build workflow has its own comment.

No comment? See [Troubleshooting](troubleshooting.md).
