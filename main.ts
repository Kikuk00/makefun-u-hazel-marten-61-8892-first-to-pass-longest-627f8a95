// Longest palindromic substring length, one answer per input line.
//
// Algorithm: Manacher's algorithm in its raw odd/even-radii form, run
// directly on the bytes of each line. No separator/sentinel transform is
// used, so characters such as ^, # and $ in the input need no special
// handling and can never collide with a marker. Both passes are linear:
// the rightmost-reaching palindrome found so far lets each new centre
// start from a mirrored radius instead of expanding from scratch, so a
// 5,000-character line of one repeated character costs O(n), not O(n^2).
//
// Input contract (make.fun grader): the only file in /input is
// <id>.in; answers go to /output/<id>.out. Every line ends with LF,
// including the last; the empty piece after that final LF is not a line.
// Empty lines inside the file are real lines and answer 0. Characters
// are printable ASCII (32-126), compared exactly: case matters, spaces
// and punctuation count. Optional argv[2]/argv[3] override the input
// and output directories for local testing; the grader passes no args.

import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Length of the longest palindromic substring of buf[start..end).
 *
 * Odd pass: d1[i] = number of odd palindromes centred at i, i.e. the
 * radius count, so the longest odd palindrome at i has length
 * 2*d1[i]-1 and spans [i-d1[i]+1, i+d1[i]-1].
 * Even pass: d2[i] = radius of the longest even palindrome centred
 * between i-1 and i, length 2*d2[i], spanning [i-d2[i], i+d2[i]-1].
 * In each pass [l, r] is the span of the palindrome reaching furthest
 * right so far; a centre inside it inherits min(mirror radius, room
 * to r) for free, which is what makes the total expansion linear.
 */
function longestPalindrome(
  buf: Buffer,
  start: number,
  end: number,
  scratch: Int32Array,
): number {
  const n = end - start;
  if (n <= 1) return n;

  let best = 1;
  // Radii scratch is allocated once by the caller (sized to the longest
  // line) and reused for every line and both passes, so a file of
  // 20,000 short lines does no per-line allocation at all.
  const d = scratch;

  // Odd-length palindromes.
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d[l + r - i], r - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      buf[start + i - k] === buf[start + i + k]
    ) {
      k++;
    }
    d[i] = k;
    const len = 2 * k - 1;
    if (len > best) {
      best = len;
      if (best === n) return best; // whole line; nothing can beat it
    }
    if (i + k - 1 > r) {
      l = i - k + 1;
      r = i + k - 1;
    }
  }

  // Even-length palindromes.
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d[l + r - i + 1], r - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      buf[start + i - k - 1] === buf[start + i + k]
    ) {
      k++;
    }
    d[i] = k;
    const len = 2 * k;
    if (len > best) best = len;
    if (i + k - 1 > r) {
      l = i - k;
      r = i + k - 1;
    }
  }

  return best;
}

function main(): void {
  const inputDir = process.argv[2] ?? "/input";
  const outputDir = process.argv[3] ?? "/output";

  const files = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
  if (files.length === 0) return;
  files.sort();
  const id = files[0].slice(0, -".in".length);
  const data = readFileSync(join(inputDir, files[0]));

  // One radii buffer for the whole file, sized to the longest line.
  let longestLine = 0;
  let scanStart = 0;
  for (let i = 0; i <= data.length; i++) {
    if (i === data.length || data[i] === 0x0a) {
      if (i - scanStart > longestLine) longestLine = i - scanStart;
      scanStart = i + 1;
    }
  }
  const scratch = new Int32Array(longestLine);

  const answers: string[] = [];
  let lineStart = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 0x0a) {
      answers.push(String(longestPalindrome(data, lineStart, i, scratch)));
      lineStart = i + 1;
    }
  }
  // Per the contract every line ends with LF, so lineStart === data.length
  // here and nothing follows. If a final unterminated line ever appears,
  // answer it too rather than silently dropping it.
  if (lineStart < data.length) {
    answers.push(
      String(longestPalindrome(data, lineStart, data.length, scratch)),
    );
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(
    join(outputDir, `${id}.out`),
    answers.length === 0 ? "" : answers.join("\n") + "\n",
  );
}

main();
