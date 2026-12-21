# MANACHER, NO SHORTCUTS: longest palindromic substring per line, linear time on 5,000-char lines
[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/Kikuk00/makefun-u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/Kikuk00/makefun-u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Entry for the [make.fun](https://make.fun) bounty "First to Pass: Longest
Palindromic Substring". For each input line, writes the length of its
longest palindromic substring. Characters are compared exactly as they
are: case matters, and spaces and punctuation count. An empty line
answers 0.

## How it works

`main.ts` (Node 22, standard library only) reads the sole file in
`/input` (`<id>.in`) and writes one integer per line to
`/output/<id>.out`, creating `/output` if needed. Lines are split on LF
only, preserving empty lines; the empty piece after the final LF is not
a line.

Each line is solved with Manacher's algorithm in its raw odd/even-radii
form, directly on the line's bytes — no separator or sentinel transform,
so input characters such as `^`, `#` and `$` can never collide with a
marker. Both passes are linear time, so 5,000-character lines of one
repeated character (the worst case for centre expansion) stay trivial.
A single radii buffer, sized to the longest line, is reused for the
whole file.

## Layout

- `main.ts` — the whole program
- `LICENSE` — MIT
- `.makefun/owner.json` — make.fun owner wallet

