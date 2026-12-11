# RixFlow site: design notes

## Brief
- Subject: RixFlow, a paid Claude Code plugin (async handovers for teams; Asana, Jira, Linear).
- Audience: engineering leads and developers on small teams already using Claude Code.
- Job: explain it in 3 seconds, earn trust (read-only, secrets scrubbed, own repo), sell seats
  through Polar. Also: pass Polar's account review (public, fast, product + support email).
- Assets: real terminal screenshots (`tui.svg`, `setup.svg`), brand orange #d97757.
- Assumptions: none invented. All copy describes real features from the repo README.

## Concepts
| | Idea | Anchor | Signature | O/F/Fe/P |
|---|---|---|---|---|
| A. Material | The page is a handover: alex's session pauses at night, the checkpoint is written, committed and carried across the page into sam's session the next morning | RixFlow's real checkpoint fields (goal, done, decisions, dead ends, next) and its git hub | a sticky stage where the note writes itself line by line, commits with a hash, then crosses the gutter into the second terminal | 4 / 5 / 4 / 1 |
| B. Formal | The site is a git log: every section is a commit by alternating authors | the hub is a git repo | commits slot into a graph as you scroll | 3 / 4 / 4 / 3 |
| C. Process | The night shift: scroll runs a clock from 17:42 to 09:10 | handovers happen overnight | ground warms from night to morning | 3 / 3 / 4 / 3 |

Pick A: only RixFlow has this exact note and this exact path (pause, push, resume). Steal C's
clock for the corner UI: it shows where in the handover the reader is.

## Concept card
```
Idea:        Watch one task change hands: alex stops at 17:42, sam's Claude picks it up at 09:10.
Metaphor:    a handover note travelling between two terminals through a git repo
Signature:   sticky stage: the checkpoint writes line by line, commits (hash), crosses to sam
Emotion:     calm relief: nothing gets lost overnight
Motion verb: write, commit, carry (lines type in, lock with a snap, move sideways as one block)
Screenshot:  two terminals side by side, the same note in both, a commit hash between them
```

## System
- Palette: ground #0f0e0d (terminal night), ink #ede8e1, muted #a39a8f, line rgb(237 232 225 / .12),
  alex #d97757 (Claude orange: the person who hands over), sam #8fb8f0 (the person who resumes),
  curtain #d97757. Two inks are the concept (two people), not decoration.
- Type: Supreme (display + text; tall x-height, sharp, tech) and Martian Mono (only for real
  terminal content: the note, commands, the clock). Display tracking -0.045em at mega, -0.02em at xl.
- Grid: 12 columns. Two hanging lines: column 1 (alex) and column 7 (sam). A hairline at the
  centre is the gap between two people and appears in every section.
- Shape: radius 0 everywhere except terminals (6px, they are windows).
- Motion: expo.out entrances, expo.inOut for the carry. Transition = a panel carried left to right.
  Hovers: CTA floods orange from the pointer side; nav draws an underline; plate rows slide their
  number marker like a cursor moving down the list.
- Idle: the hero caret blinks and the clock keeps real seconds while the page is open. That is the
  live session, not decoration.

## Composition
1. Hero, split frame: h1 across 10 cols; below it two small terminals (alex 17:42 paused / sam 09:10 resumed).
2. Sticky narrative: the handover in 3 chapters (Pause, Push, Resume) beside a sticky stage.
3. Index list: the plate (numbered because the plate really is a numbered list).
4. Asymmetric pair: the real pane screenshot (tui.svg) 7 cols + caption 4 cols.
5. Statement: safety in three plain sentences across 9 cols.
6. Pricing: two plans side by side on the two hanging lines, not three cards.
7. Setup: asymmetric pair reversed: steps left, setup.svg right.
8. Footer finale: "Hand it over." at mega size, buy link, support, terms.

## Genericness test
- A generic model would make a dark SaaS page with three feature cards and a gradient. Changed: no
  cards; the features are the plate list; the hero is two terminals, not a mockup blob.
- Accent-on-black alone is a tell: the second ink (sam blue) makes colour mean "who".
