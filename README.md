# 99 Problems — game development

[Play the game](https://reneejanelle121-debug.github.io/practice-time/)

## Release 4 · Evidence and gameplay checks

- Corrected the NYC lighting trial reference and clarified questions and explanations that depended on option order.
- Added browser-local question flags, per-player topic accuracy, optional level standings and downloadable score cards. Reports stay local unless the player copies and sends them.
- Added a seven-day creator chart using aggregate starts. The game records one request per new game. Requests can fail or be repeated, so totals are approximate.
- Kept previous editions available for saved rounds, logs and retries.

## Release process

Run `node qa.cjs` from the project root before publishing. The checks exercise every card, one to four players, retry and log isolation, saved state, and simulated tracking. The CI workflow repeats the checks on pushes and pull requests. Direct pushes can still deploy independently of CI.

Use the Jira key in the branch, pull request and commit message. Review source scope, difficulty and near-duplicates separately. Test mobile and desktop layouts and confirm production files after deployment.
