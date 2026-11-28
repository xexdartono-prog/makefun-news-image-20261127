# The World in One Day — Friday, 27 November 2026

![make.fun bounty](https://make.fun/badge/news-image-20261127.svg)
![rank](https://make.fun/badge/news-image-20261127/xexdartono-prog/makefun-news-image-20261127/rank.svg)
![reward](https://make.fun/badge/news-image-20261127/xexdartono-prog/makefun-news-image-20261127/reward.svg)

Entry for the make.fun bounty
[Sum up 27 November's world news in one image](https://make.fun/bounty/news-image-20261127).

`entry.png` is a 1024×1024 front page summing up the world news of
Friday, 27 November 2026 in six stories:

- **Europe** — the EU summit ended early Friday with no deal on the
  2028–34 budget; a €45bn Ukraine loan won backing from 24 of 27 states,
  with the decision moved to 17–18 December.
- **Middle East** — Pakistan, Saudi Arabia and Türkiye met in Islamabad
  under the Mecca defence pact and pledged support to Saudi Arabia
  against Houthi attacks; Erdogan completed Turkey's ratification.
- **North America** — Reuters reported hackers breached Cloud One, the
  US Air Force's flagship cloud platform, reaching its control plane.
- **Asia · Markets** — China's CSI 300 jumped 4.2% and the STAR 50 leapt
  15%, the biggest gains in two years, after Beijing signalled a bigger
  role for state-backed investors.
- **Energy** — Brent crude climbed toward $97, heading for its first
  weekly gain in four weeks amid Strait of Hormuz supply fears.
- **Oceania** — New Zealand's final election count left PM Luxon's bloc
  on 65 of 130 seats, one short of a majority, with the centrist
  Opportunity Party holding the balance of power.

## Run

Node 22, standard library only, no network:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png`
(`/output/entry.png` inside the grader) and verifies the copy.

## License

MIT — see [LICENSE](LICENSE).
