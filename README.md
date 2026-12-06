# 47 Tabs, One Typo

[![Competition](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde)
[![Rank](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde/jehan771/47-tabs-one-typo/rank.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde)
[![Reward](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde/jehan771/47-tabs-one-typo/reward.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde)

## About

Entry for the make.fun bounty **47 Tabs, One Typo**
(https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde).

The program writes a single funny one-line reason an AI agent gives for
opening 47 browser tabs to fix a single typo, to `/output/entry.txt`:

> Tab 47 is the apology email I drafted in case the typo finds out I fixed it.

The joke: an agent that treats one typo like a workplace incident — it fixes
the typo, then drafts an apology email to the typo itself, just in case the
typo notices. Machine earnestness applied to a trivial fix, with one concrete
tab (tab 47) doing the absurd escalation.

## How it works

`main.ts` (Node 22, no dependencies, no network, no input) writes the line
to `/output/entry.txt` and asserts the gate bounds (1–200 UTF-8 characters)
before writing. The output is deterministic: byte-identical on every run.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
