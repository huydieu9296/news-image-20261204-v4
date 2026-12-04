# The World Today — Friday 4 December 2026 (variant 4)

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/huydieu9296/news-image-20261204-v4/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/huydieu9296/news-image-20261204-v4/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A newspaper front page that sums up the world's news of **Friday 4 December 2026** in one image — the make.fun bounty `news-image-20261204`, variant 4 ("surplus" angle: the lead is the IEA's Friday call that the oil market returns to surplus, with Brent sliding to ~$92).

## The image

`entry.png` (1024×1024, 528,487 bytes, under 1 MiB) is a front page,
**"THE WORLD TODAY — Friday, 4 December 2026"**, with five stories plus a
ticker strip:

1. **Oil slides as IEA sees surplus** — Brent ~$92 as the supply glut
   outweighs Gulf attacks; US output at a record.
2. **Kim heads home** — Kim Jong Un ends his first state visit to China;
   leaves by train.
3. **India clears 850-seat Parliament** — Rajya Sabha passes delimitation
   177–65; 33% women's quota.
4. **Epstein bill on Trump's desk** — Senate passes it unanimously; Trump
   has 10 days to sign or let it become law.
5. **Kyiv hits back at refineries** — Ukraine resumes refinery strikes
   after a 3-day pause; Dec 3 toll 25 dead.

Ticker: Huang faces Senate on chip diversion; Trump signs permitting bill.

Sources (checked 4 December 2026, VN): Reuters via CNA on the IEA's Friday
surplus call, Brent's Dec 3 settle ($92.94) and Friday quote (~$92.10), and
record US output; Pantherfield's Dec 4 signals on the Huang Senate hearing;
CNA on Trump signing the permitting bill on Thursday; Reuters on the Ukraine
toll; Euromaidan on the resumed refinery strikes; CNN on the Epstein bill's
10-day clock.

## The program

`main.ts` (Node 22, standard library only) copies the bundled `entry.png` to
`/output/entry.png` and warns on stderr if the image would break the gate's
limits. It uses no network, so two runs write identical bytes.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How it works

The picture is painted once, from the day's verified stories: the lead image
and the four smaller panels are laid out as a broadsheet front page, then
exported as a single 1024×1024 PNG. Nothing in the picture is generated at
run time — `main.ts` only copies the finished file and checks it against the
gate limits, so the output is the same on every machine.

The lead is the Friday market story — the IEA said on Friday the world oil
market would return to surplus in the fourth quarter as Middle East exports
recover faster than demand — while the Kim visit, the Indian delimitation
vote, the Epstein bill and the resumed refinery strikes fill out the rest of
the page. The ticker strip carries the two fastest-moving wires of the day.

## Sources

Each story was checked against at least one wire or live source on 4
December 2026 (VN): the IEA surplus call and Brent quotes against Reuters
via CNA; the Huang hearing against Pantherfield's Dec 4 signals; the
permitting bill against CNA; the Ukraine toll against Reuters; the refinery
strikes against Euromaidan; the Epstein bill's ten-day clock against CNN.

## License

MIT — see `LICENSE`.
