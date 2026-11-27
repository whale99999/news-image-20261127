# The World — Friday, 27 November 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/whale99999/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/whale99999/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

One image that sums up the world's news of Friday, 27 November 2026,
drawn as a newspaper front page: seven ranked stories, each with its
concrete figure and a named source.

## The seven stories

1. **Europe — EU summit ends with no budget deal.** Leaders end 12+
   hours of talks in Brussels with no deal on the 2028–2034 budget or the
   €45 billion Ukraine loan; 24 states backed the loan, a decision waits
   until December. *(Associated Press)*
2. **United States — Thanksgiving storm cuts power to 800,000+ homes.**
   Storms batter the East Coast over Thanksgiving; more than 800,000
   homes lose power at the peak and flights are disrupted.
   *(Associated Press)*
3. **Cybersecurity — Hackers breach US Air Force cloud.** Intruders
   breach the Air Force's flagship Cloud One platform, putting tactical,
   personnel and logistics data at risk. *(Reuters)*
4. **Health — Congo Ebola outbreak passes 12,000 cases.** Confirmed
   cases reach 12,021 with 5,904 deaths, the second-largest outbreak on
   record; fighting in Ituri forces responders out. *(AP / Congo health
   ministry)*
5. **Oceania — New Zealand coalition one seat short.** The final count
   leaves the ruling coalition with 65 of 130 seats, one short of a
   majority; the 7-seat Opportunity Party decides the next government.
   *(Reuters)*
6. **Middle East — Trump backs Iraq's state-authority drive.** Trump
   backs PM Ali al-Zaidi's push to bring all weapons under state control
   and stop Iraqi oil smuggling; two Kurdistan crossings close.
   *(Reuters)*
7. **Markets — Brent crude hits $97.71 a barrel.** Oil climbs to about
   $97.71, on track for its first weekly gain in four weeks after attacks
   on tankers and Saudi energy sites. *(Reuters)*

## The image

`entry.png` is a 1024×1024 front page drawn with Python (PIL) by
`generate.py` in the working directory: masthead "THE WORLD", red dateline
"FRIDAY, 27 NOVEMBER 2026", the lead story full-width, the other six in a
two-column grid, and a footer listing every source. The layout is the
classic front page (variant A of three mock-judged layouts); the mock-judge
pass was a text-proxy heuristic (both API lanes failed — DotAi 403, the
OpenRouter route a truncated read), so it was self-scored: A won over the
numbers-strip variant B and the three-column variant C, and its one fix —
a shorter lead headline with the €45bn figure kept in the detail — was
applied before the build.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) validates `entry.png` against
the gate — a whole PNG, at most 1 MiB and 1024×1024, ending with IEND,
with an IHDR first chunk — and copies it unchanged to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`). Two runs write
identical bytes (130,381 bytes, sha256 `f2294130…`).
