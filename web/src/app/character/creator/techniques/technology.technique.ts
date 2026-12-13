import type { Technique } from '@/types';

// Core Book (Appendix A) technique list — verified against Demiplane Nexus
// with Source filtered to Core Book. No sub-style Forms for Technology.
export const technology: Technique[] = [
  {
    name: 'Better, Faster, Stronger',
    training: ['Technology'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `You push your equipment to its limits to move fast and charge up.
    \nMark 1-fatigue to use *Seize a Position*, but no foe can block you.
    \nYou may mark an additional 1-fatigue to gain *Empowered* for as long as you maintain the new position, or to move to an unsafe, unstable area and make it safe.`,
  },
  {
    name: 'Blinded by Science',
    training: ['Technology'],
    approach: 'attack',
    rare: false,
    legendary: false,
    details: `Use your gadgets and gizmos in a way that confuses and dazzles even the most tech-savvy foe.
    \nMark up to 3-fatigue as you throw out your devices.
    \nIf you mark 1-fatigue, inflict 1-fatigue and *Impaired* on your foe.
    \nIf you mark 2-fatigue, inflict *Trapped* or *Stunned* on your foe, as well.
    \nIf you mark 3-fatigue, inflict both *Trapped* and *Stunned* in addition to the 1-fatigue effects.`,
  },
  {
    name: 'Collect Material',
    training: ['Technology'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Scrounge up bits and bobs from the area around you that you can use to your advantage. Take 3-gears and become *Prepared*.
    \nSpend gears 1-for-1 instead of fatigue on technology techniques or basic techniques using technology training`,
  },
  {
    name: 'Entangler',
    training: ['Technology'],
    approach: 'attack',
    rare: false,
    legendary: false,
    details: `Entangle a foe with a weapon or device. Mark 1-fatigue to wrap the entangling object around your foe.
    \nThey are *Trapped*. They break free automatically after they are *Trapped* for two full exchanges`,
  },
  {
    name: 'Full-Power Attack',
    training: ['Technology'],
    approach: 'attack',
    rare: true,
    legendary: false,
    details: `Discharge your batteries, release the high-tension coils, and otherwise unleash the full charge of your equipment!
    \nBecome *Impaired* and inflict 2-fatigue on a targeted foe.
    \nSpend all gears you currently hold 1-for-1 to inflict 1 additional fatigue. If you spend 3 or more gears in this way, inflict 2 additional fatigue.
    \nYou cannot earn gears for the rest of this scene -- your equipment is too damaged, depleted, or otherwise used up.`,
  },
  {
    name: 'Jolt',
    training: ['Technology'],
    approach: 'attack',
    rare: false,
    legendary: false,
    details: `Launch a disruptive attack on a target within reach in an attempt to control or slow them. Mark 1-fatigue to target a person or object.
    \nIf you target a person, they must shift their balance away from center. If they are a technology user or covered in metal, they become *Stunned*.
    \nIf you target an object, it is temporarily slowed or shut down.`,
  },
  {
    name: 'Jury Rig',
    training: ['Technology'],
    approach: 'attack',
    rare: true,
    legendary: false,
    details: `Create a new device on the fly.
    \nYou gain *Favored*, hold 1-gear, and name one basic technique from any approach.
    \nAs long as you hold this device, you can use that technique as if it was part of your current approach by spending 1-gear.
    \nOtherwise, spend gears 1-for-1 instead of fatigue on technology techniques or basic techniques using technology training.`,
  },
  {
    name: 'Pinpoint Flaws',
    training: ['Technology'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Identify weak points in your environment.
    \nName a status you wish to inflict on a foe next exchange. The GM will tell you what you need to break in your environment to inflict that status.
    \nNext exchange, you may use *Smash* in addition to any other techniques you use, no matter what approach you choose`,
  },
  {
    name: 'Plant Trap',
    training: ['Technology'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Place a snare or triggered explosive into your environment. Mark 1-fatigue.
    \nThe next enemy who enters the trapped area must mark a condition and shift their balance away from center.`,
  },
  {
    name: 'Rebuild',
    training: ['Technology'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Using your technological know-how, you improve your situation by quickly tuning, repairing, and adjusting your available equipment.
    \nMark 1-fatigue, clear a condition, and gain 3-gears.
    \nSpend gears 1-for-1 instead of fatigue on technology techniques or basic techniques using technology training.`,
  },
  {
    name: 'Smoke Bomb',
    training: ['Technology'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Throw a smoke bomb to cover your escape from the combat.
    \nMark 1-fatigue to immediately Impair every other combatant in the area.
    \nYou escape at the end of this exchange. Any foe who is engaged with you and not *Impaired* may mark 1-fatigue to block your escape.`,
  },
  {
    name: 'Wind Up',
    training: ['Technology'],
    approach: 'defend',
    rare: true,
    legendary: false,
    details: `Wind up a technological device to build tension and charge! Gain 1-gear and become *Favored*.
    \nThen, mark up to 2-fatigue, and hold 2 additional gears for each fatigue you mark.
    \nSpend gears 1-for-1 instead of fatigue on technology techniques or basic techniques using technology training.`,
  },
];
