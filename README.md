# makefun-boost-x-20261218

Entry for the make.fun Boost X daily bounty: quote posts boosting
@makefunai's newest posts on X, listed in `POSTS.json` and validated
by `main.ts`.

[![make.fun · boost-x-daily-20261218-2000](https://make.fun/badge/boost-x-daily-20261218-2000.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261218-2000/jink8904/makefun-boost-x-20261218/rank.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261218-2000/jink8904/makefun-boost-x-20261218/reward.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)

## Usage

Requires Node 22.18 or newer. No dependencies and no network access.

```sh
node main.ts
```

This reads `POSTS.json`, checks that it holds 1-4 post URLs with no
duplicates or empty entries, prints the entries, and exits with
status 0 when everything is valid.
