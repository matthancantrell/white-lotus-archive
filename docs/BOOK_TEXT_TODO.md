# Book Text To-Do

Content that still needs to be copied from the physical Avatar Legends Core Book
(or the Adventure Guide where noted). Demiplane locks this text for the current
account, so it can't be pulled online.

Scope: only what is **live in the app** — the 8 playbooks registered in
`web/src/app/character/creator/playbooks/index.ts` and all 7 technique files in
`web/src/app/character/creator/techniques/`.

Status as of 2026-12-13. Entries currently hold only the one-line summary until
the full rules text is added. Check items off as you go.

## Techniques

Rewrite each `details` with the full rules text (the "Mark 1-fatigue to…" part),
using the multi-line backtick format and `**Status**` bolding used elsewhere.
Files are in `web/src/app/character/creator/techniques/`.

### Universal (4) — `universal.technique.ts`
- [ ] Forceful Blow
- [ ] Furious Assault
- [ ] Seek Vulnerabilities
- [ ] Sense Environment

### Airbending (10) — `airbending.technique.ts`
- [ ] Air Cushion
- [ ] Air Scooter
- [ ] Breath of Wind
- [ ] Concussive Wake
- [ ] Directed Funnel
- [ ] Reed in the Wind
- [ ] Shockwave
- [ ] Suction
- [ ] Twisting Wind
- [ ] Wind Run

### Earthbending (9) — `earthbending.technique.ts`
- [ ] Detect the Heavy Step
- [ ] Earth Launch
- [ ] Earthquake
- [ ] Eat Dirt
- [ ] Hurl Metal
- [ ] Lava Star
- [ ] Lava Wave
- [ ] Metal Bindings
- [ ] Thick Mud

### Firebending (6) — `firebending.technique.ts`
- [ ] A Single Spark
- [ ] Arc Lightning
- [ ] Explosive Blast
- [ ] Lightning Blast
- [ ] Spiral Flare Kick
- [ ] Wall of Fiery Breath

### Waterbending (10) — `waterbending.technique.ts`
- [ ] Blood Twisting
- [ ] Breath of Ice
- [ ] Creeping Ice
- [ ] Crushing Grip of Seas
- [ ] Freeze Blood
- [ ] Ice Gauntlet
- [ ] Refresh
- [ ] Slip Over Ice
- [ ] Water Cloak
- [ ] Water Whip

### Technology (9) — `technology.technique.ts`
- [ ] Blinded by Science
- [ ] Collect Material
- [ ] Entangler
- [ ] Full-Power Attack
- [ ] Jury Rig
- [ ] Pinpoint Flaws
- [ ] Plant Trap
- [ ] Smoke Bomb
- [ ] Wind Up

### Weapons (6) — `weapons.technique.ts`
- [ ] Chi-Blocking Jabs
- [ ] Counterstrike
- [ ] Feint
- [ ] Pin a Fly to a Tree
- [ ] Take the High Ground
- [ ] Turn the Tables

### Verify against the book
- [ ] Pounce (`universal.technique.ts`) — has a `NEED TO GET TEXT FROM BOOK`
      note; Demiplane has it locked, so the current text is unconfirmed.

## Playbooks

- [ ] The Foundling (`foundling.playbook.ts`) — content is filled in, but it comes
      from the **Adventure Guide (Legends & Playbooks)**, which Demiplane has
      locked. Optional spot-check of moves, features and text against that book.

No gaps for the 7 Core Book playbooks (Adamant, Bold, Guardian, Hammer, Icon,
Idealist, Successor). Their moves, features, moves advice and growth text were
all readable on Demiplane and have been applied.

## Not in the app yet (out of scope until implemented)

- Playbooks commented out of `PLAYBOOKS`: Pillar, Prodigy, Rogue (Core Book,
  mostly placeholder text), Destined and Elder (Adventure Guide).
- Group techniques — 13 in the Core Book, no Group category in the app. Three were
  locked online: Shield Wall, Surround, Test Defenses.

## Design decision (no book needed)

The book adds an explanation section after each playbook's feature (e.g. "The
Adamant's Lodestar") and after its starting technique (e.g. "For Pinpoint Aim…").
The app has no field for either. Options: add them as headed paragraphs inside
`feature.effect`, and add an optional `advice` field to `startingTechnique`
rendered in `PlaybookInfoPanel`. The scraped text is not saved in the repo.
