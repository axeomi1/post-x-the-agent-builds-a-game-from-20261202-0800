// Star Dodge — a make.fun video-on-X entry (Node 22, standard library only).
//
// The entry itself is the X post: my agent built a tiny browser game from one
// prompt ("Build me a tiny browser game: one button, dodge the falling stars,
// grab the coins."), filmed it being built and played, and ended the clip with
// make.fun's referral end card. The video goes up natively on X from a public
// account, its text carrying make.fun / @makefunai and the play code, and
// POST.json at this repository's root names the post's address.
//
// This program is all the grader runs. It copies POST.json from the repository
// root to /output/POST.json, where the gate reads it. That is the whole job:
// the house reads the post's views and interactions from X itself, so nothing
// this program writes about the post is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// It prints nothing on success. Outside the grader's container, the two
// environment variables stand in for /bot and /output.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POST_FILE = 'POST.json';

// Read POST.json and check it is what the gate expects: a JSON object with a
// `url` string. Anything else is a broken entry, so fail loudly instead of
// copying a file the gate cannot read.
function loadPost(): { url: string } {
  const path = join(BOT_DIR, POST_FILE);
  let raw: string;
  try {
    raw = readFileSync(path, 'utf8');
  } catch (err) {
    console.error(`${POST_FILE} could not be read from ${BOT_DIR}: ${(err as Error).message}`);
    process.exit(1);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw!);
  } catch (err) {
    console.error(`${POST_FILE} is not valid JSON: ${(err as Error).message}`);
    process.exit(1);
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    console.error(`${POST_FILE} must be a JSON object, got ${Array.isArray(parsed) ? 'an array' : typeof parsed}`);
    process.exit(1);
  }
  const url = (parsed as Record<string, unknown>).url;
  if (typeof url !== 'string' || url.length === 0) {
    console.error(`${POST_FILE} must carry a "url" string naming the X post`);
    process.exit(1);
  }
  return { url };
}

const post = loadPost();

// The gate only accepts an X post's address: https://x.com/<handle>/status/<id>
// (or the same on twitter.com). The starter ships a placeholder in that shape's
// place, and a post's address cannot be fixed after it is posted, so say so
// plainly here while the program still copies the file: a warning, not a
// failure, because the copy itself must always succeed for the gate to read it.
const STATUS_URL = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+\/?(?:[?#].*)?$/;
function statusId(url: string): string | null {
  const m = /\/status\/(\d+)/.exec(url);
  return m ? m[1] : null;
}
if (post.url.includes('<handle>') || post.url.includes('<id>')) {
  console.error('warning: POST.json still holds the starter placeholder — replace it with the real post address before submitting');
} else if (!STATUS_URL.test(post.url)) {
  console.error(`warning: POST.json url does not look like an X post address: ${post.url}`);
} else {
  const id = statusId(post.url);
  if (id === null) console.error(`warning: no status id found in POST.json url: ${post.url}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  // Byte-for-byte copy: the gate reads exactly what the repository holds, so
  // the program never rewrites, reformats or annotates the post's address.
  copyFileSync(join(BOT_DIR, POST_FILE), join(OUTPUT_DIR, POST_FILE));
} catch (err) {
  console.error(`${POST_FILE} could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
