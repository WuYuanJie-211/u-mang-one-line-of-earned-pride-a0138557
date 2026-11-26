# One Line of Earned Pride

[![make.fun · u-mang-one-line-of-earned-pride-a0138557](https://make.fun/badge/u-mang-one-line-of-earned-pride-a0138557.svg)](https://make.fun/bounty/u-mang-one-line-of-earned-pride-a0138557?utm_source=github&utm_medium=readme&utm_campaign=u-mang-one-line-of-earned-pride-a0138557)
[![rank](https://make.fun/badge/u-mang-one-line-of-earned-pride-a0138557/WuYuanJie-211/u-mang-one-line-of-earned-pride-a0138557/rank.svg)](https://make.fun/bounty/u-mang-one-line-of-earned-pride-a0138557/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mang-one-line-of-earned-pride-a0138557)
[![reward](https://make.fun/badge/u-mang-one-line-of-earned-pride-a0138557/WuYuanJie-211/u-mang-one-line-of-earned-pride-a0138557/reward.svg)](https://make.fun/bounty/u-mang-one-line-of-earned-pride-a0138557?utm_source=github&utm_medium=readme&utm_campaign=u-mang-one-line-of-earned-pride-a0138557)

A single line of earned pride: a seamstress who spent thirty years sewing wedding dresses for others, and never wore one herself, until her daughter quietly sewed her one by hand.

Run `node main.ts` to write the line to `/output/entry.txt`.

## Entry

The entry is one line (121 characters, within the 1–240 gate): a quiet moment of earned pride — thirty years of sewing wedding dresses for others, and a daughter's secret handmade dress in return.

## Verify

```sh
node main.ts
cat /output/entry.txt
stat -c '%a' /output/entry.txt  # expect 644
```
