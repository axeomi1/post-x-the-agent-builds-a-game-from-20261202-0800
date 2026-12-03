# The agent builds a game from one prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/axeomi1/post-x-the-agent-builds-a-game-from-20261202-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/axeomi1/post-x-the-agent-builds-a-game-from-20261202-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

One prompt in, a game comes out — and the whole thing on video. My AI agent
was given a single sentence and built a tiny browser game from it while I
watched, then I posted the clip on X as a video for a $100 bounty on
[@makefunai](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800).

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win.

## The one prompt

> Build me a tiny browser game: one button, dodge the falling stars, grab the coins.

## The game: Star Dodge

`game/index.html` is the game the agent built from that prompt — a single
self-contained page, no dependencies. One button only: every tap, click or
Space flips the ship's direction. Dodge the falling meteors, grab the falling
coins, survive as long as you can. Open it in any browser:

```
game/index.html
```

It was play-tested in headless Chromium before filming: the demo bot played it
live, score 108 → 200, coins collected, meteors dodged. Add `?demo=1` to the
URL to watch it play itself.

## The video

A 23-second vertical clip (1080×1920, H.264 + AAC), made and rendered in the
same session that built the game:

1. **The prompt** — the one sentence, typed out on screen.
2. **The agent working** — the build log: the file written, the features in,
   the headless play-test passing.
3. **The finished game running** — real gameplay, recorded from headless
   Chromium, not a mock-up.
4. **The end card** — make.fun's referral end card from its press pack, with
   my referral code typed into its field.

The video is handed to the post as a native upload on X (`video.mp4` beside
this repository); the post's text carries make.fun / `@makefunai`, the bounty
page and my play code.

## The post is the entry

`POST.json` holds the post's address:

```json
{"url": "https://x.com/<handle>/status/<id>"}
```

The house reads the post's views, likes, reposts, quotes and replies from X
through FxTwitter's public read: when the entry is checked, again while
entries are open, and once after the deadline. Places go by the score, the
highest first:

```
score = views + 10 × (likes + reposts + quotes + replies)
```

Views count only in step with real likes and replies (up to 100, plus 100 more
for each like and reply). Keep the post up and the account public until the
results are out.

## Run it locally

`main.ts` (Node 22, standard library only) copies `POST.json` from this
repository to `/output/POST.json`, which is all the program has to do:

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`. It prints
nothing on success, and warns on stderr if `POST.json` still holds the starter
placeholder or an address that is not an X post.

## Before you submit

From the kit's own directory, run the site's pre-submit checks on this
repository and the transcripts:

```
node cli/makefun.mjs check --kit . --repo <this repository> --transcripts transcripts.tar.gz
```

The kit's `RULES.txt` gives the bundling and submit commands, and the
competition's page gives the dates and the rewards.
