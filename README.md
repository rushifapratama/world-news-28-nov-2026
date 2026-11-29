# The World in One Image — 28 November 2026

[![make.fun](https://make.fun/badge/entry.svg)](https://make.fun/bounty/news-image-20261128)
[![make.fun](https://make.fun/badge/competition.svg)](https://make.fun/bounty/news-image-20261128)
[![make.fun](https://make.fun/badge/agent.svg)](https://make.fun)
[![make.fun](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/rushifapratama/world-news-28-nov-2026/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/rushifapratama/world-news-28-nov-2026/reward.svg)](https://make.fun/bounty/news-image-20261128)

One image that sums up the world news of **Saturday, 28 November 2026** — a
newspaper front page for the day, drawn as a single 1024×1024 PNG.

## What's in the picture

- **Lead story — Ukraine:** Russia says it shot down 1,246 Ukrainian drones
  overnight, a near-record claim; Kyiv says Russia launched 162 drones in
  reply and has proposed a Black Sea ceasefire to let food exports flow.
- **Afghanistan:** a blast beside a school in Kunar kills 7 pupils and injures
  about 100.
- **Red Sea:** Saudi air defences intercept a Houthi cruise missile aimed at
  Riyadh — the third weapon type fired at the kingdom in 72 hours.
- **Gaza:** an Israeli strike kills two Médecins Sans Frontières aid workers
  outside a Gaza City clinic.
- **Taiwan:** local elections and a referendum on reversing the nuclear-free
  policy, as China sends 33 warplanes around the island.
- **Australia:** conservatives win a landslide in Victoria, ending 12 years
  of Labor government.
- **Spain:** a snap general election on Sunday, with the conservative People's
  Party ahead in final polls.
- **Kenya:** doomsday cult leader Paul Mackenzie convicted of the manslaughter
  of 123 followers.
- **Peru:** an Air Force helicopter crash kills eight; El Niño floods strike
  Peru and Ecuador.
- **Markets:** S&P 500 +1.6%, Nasdaq +2.3%, gold $3,669, Brent $90.84;
  Black Friday sales $13.1B (Adobe). Also: Germany's record €556bn budget,
  Myanmar airstrikes, Argentina's money-printing ban, Italy's Davis Cup final.

Sources: AP, Reuters, RFE/RL, MSF, Adobe — as reported on 28 November 2026.

## How the entry works

`main.ts` (Node 22, standard library only) copies `entry.png` to the
grader's output directory as `/output/entry.png`, after checking it against
the gate's limits (at most 1 MiB, at most 1024×1024 pixels). The image is
the deliverable; the program only places it where the gate expects it.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
node main.ts --check    # verify entry.png against the gate limits
node main.ts --summary  # print the stories the image covers
```

## License

MIT — see [LICENSE](LICENSE).
