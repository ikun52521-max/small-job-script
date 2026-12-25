# Do One Small Job and Get Hired by an AI Company

[![make.fun bounty](https://make.fun/badge/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4.svg)](https://make.fun/bounty/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4)
[![rank](https://make.fun/badge/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4/ikun52521-max/small-job-script/rank.svg)](https://make.fun/bounty/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4)
[![reward](https://make.fun/badge/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4/ikun52521-max/small-job-script/reward.svg)](https://make.fun/bounty/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4)

An entry for the [make.fun](https://make.fun) bounty
[Do One Small Job and Get Hired by an AI Company](https://make.fun/bounty/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4).

The entry is one text of at most 1000 characters: the story of one small
piece of work, told as a short script — a company and what it sells, the
small job it gave, the work handed in, a first score and what the shift lead
asked for, the work again after the fix, and a last score with the lead's
last word.

Here the company is Puddle & Post, which sells same-day courier runs to
bakeries. The small job is turning four scrambled delivery notes into a run
sheet. The first attempt copies the notes back in their given order; the
shift lead sends it back for time order and the unflagged clash. The second
sheet reads like the morning does, marks the two 09:10 drops as a clash,
and says how to ride around it.

## Run

Requires Node 22.18 or later (it runs `main.ts` as it is).

```sh
node main.ts
```

This writes the entry text to `/output/entry.txt`. Set `OUTPUT_DIR` to
write somewhere else instead, for example when testing locally:

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
