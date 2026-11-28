# The World — Friday 27 November 2026

[![news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/bibitcuan1-boop/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/bibitcuan1-boop/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

A newspaper front page summing up the world's news of Friday 27 November 2026, as one image.

## The day's news

- **Black Friday, USA** — Shoppers returned to the malls while a Thanksgiving storm knocked out power to hundreds of thousands on the East Coast; Macy's 100th Thanksgiving Day Parade was postponed by high winds. (Reuters / AP, 27 Nov)
- **Canary Islands, Spain** — At least eight migrants were found dead when a boat carrying about 100 people was rescued; arrivals set a single-day record. (Reuters, 27 Nov)
- **Iraq** — President Trump backed Baghdad's crackdown on the militias and its drive to assert state control, as Iraq closed two border crossings in Kurdistan. (Reuters, 27 Nov)
- **New Zealand** — Final election results left the ruling coalition one seat short of a majority, with a centrist newcomer holding the balance of power. (AP, 27 Nov)
- **Kenya** — Cult leader Paul Mackenzie was found guilty of the manslaughter of 123 followers he told to starve to meet Jesus. (AP, 27 Nov)

## How it works

`index.html` is the front page, hand-written in HTML and CSS at 1024×1024 and rendered to `entry.png` with headless Chrome. `main.ts` (Node 22, standard library only) copies `entry.png` byte for byte into the harness output directory, after checking the PNG header and the 1 MiB size cap. No network, fully deterministic — two runs write identical bytes.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Entry for the [make.fun news-image-20261127 bounty](https://make.fun/bounty/news-image-20261127) — $100 prize pool, top 50 paid.
