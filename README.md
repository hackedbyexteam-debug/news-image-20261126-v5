# The World in One Day — Thursday 26 November 2026

[![make.fun · news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/hackedbyexteam-debug/news-image-20261126-v5/rank.svg)](https://make.fun/bounty/news-image-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/hackedbyexteam-debug/news-image-20261126-v5/reward.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)

A one-page cream broadsheet that fits the whole world of Thursday 26 November 2026:
**50 stories from 50 countries, across 9 regions and 13 fields** — every one of them
happened, or was first reported, on that day.

## What's on the page

- **Three big leads, each with its own original drawing:** the Macy's 100th
  Thanksgiving Day Parade postponed to Saturday by a nor'easter; Kim Jong Un
  calling for wider use of tactical nuclear weapons; India marking 77 years of
  its Constitution, 18 years on from the 26/11 Mumbai attacks.
- **A giant-number stat strip:** 100th (parade delayed), 2,000 (Canary Islands
  arrivals in a day), ₹15,000cr (India's Nepal package), 4.9% (Australia
  inflation), 500,000 (Russia's own war dead), 1,220 (IPL 2027 auction pool).
- **Ten more illustrated stories:** Riyadh downs two Houthi missiles, 30 killed
  in Niger state, the Canary Islands boat arrivals, a preacher in court in
  Harare, Gukesh v Sindarov game 3, ten years of Colombia's peace accord, Iran
  'building chemical arms', LeT 'severely weakened' after Operation Sindoor,
  Ecuador's campaign silence, and India's ₹15,000-crore package for Nepal.
- **A world map with 50 numbered dots**, one per story, coloured by region.
- **"Also on Thursday 26 November"** — 37 more stories in three columns,
  including the U-17 World Cup knockouts.
- **Date Check** — the stories that look like 26 November but happened a day
  earlier, listed so nothing stale slips in.

Every drawing on the page is original. Status tags are honest: OFFICIAL means an
authority's own word, REPORTED means a press report, CLAIM means one side's say.
Sources: Reuters, AP, AFP, BBC, Al Jazeera, The Hindu, FIFA.

## How it was made

`entry.png` (1024×1024) is rendered by `news-image-20261126-v5-render.py`
(Python + Pillow, all text measured with real font metrics before drawing, so
nothing overflows or clips). `main.ts` copies it to the output directory.

## v5 — what changed vs v3

Targeted fixes only, same layout: sharper lead headlines with exact numbers and
dates (Macy's postponed to Saturday, India marks 77 years of its Constitution);
redrawn lead illustrations (parade night skyline with balloon, launch pad and
missile, parliament with flag and candles); stronger mid-story illustrations
(missile intercept, Nigeria map, dove, lab, report, Himalaya); the Riyadh and
LeT stories re-headlined with their deks completed; the stat strip re-set so
every number fits its cell; the region bar, kicker, fields line, UTC strip,
standfirst and footer all re-measured so no line is cut; map pins spread apart
in Europe. The "Also on" list is untouched.
