// Checker for today's Boost X bounty entry.
//
// POSTS.json lives beside this script and contains a single object:
//   { "posts": ["https://x.com/...", ...] }
// holding one to four links. Running this file reads that list, makes
// sure every entry is a non-empty string and that no link repeats,
// then prints the posts back numbered, followed by the total. A clean
// run ends with status 0; anything off stops early with a short note
// on stderr and a non-zero status.
//
// Needs Node 22.18 or newer. Built-in modules only, no network calls.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 4;

function bail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function collectPosts(): string[] {
  const here = dirname(fileURLToPath(import.meta.url));
  const file = join(here, "POSTS.json");

  let text: string;
  try {
    text = readFileSync(file, "utf8");
  } catch {
    bail(`POSTS.json could not be opened (expected in ${here})`);
  }

  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    bail("POSTS.json does not parse as JSON");
  }

  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    bail('POSTS.json must be an object shaped like { "posts": [...] }');
  }

  const raw = (data as { posts?: unknown }).posts;
  if (!Array.isArray(raw)) {
    bail('POSTS.json is missing the "posts" array');
  }
  if (raw.length < 1 || raw.length > LIMIT) {
    bail(`want between 1 and ${LIMIT} posts, counted ${raw.length}`);
  }

  const links: string[] = [];
  raw.forEach((value, position) => {
    if (typeof value !== "string" || value.trim().length === 0) {
      bail(`posts[${position}] is blank; put the full post URL there`);
    }
    const link = value.trim();
    if (links.includes(link)) {
      bail(`posts[${position}] duplicates an earlier link: ${link}`);
    }
    links.push(link);
  });
  return links;
}

const posts = collectPosts();
posts.forEach((link, position) => {
  console.log(`${position + 1}. ${link}`);
});
console.log(`${posts.length} post(s) listed, entry looks ready`);
