import type { Technique } from '@/types';

// Core Book (Appendix A) technique list — verified against Demiplane Nexus
// with Source filtered to Core Book. `training` carries a second, short Form
// tag (e.g. 'Blood', 'Heal') for the sub-styles the book itself distinguishes.
export const waterbending: Technique[] = [
  {
    name: 'Water Whip',
    training: ['Waterbending'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Lash out with a tendril of water.
    \nMark 1-fatigue to inflict a condition or 2-fatigue, your choice`,
  },
  {
    name: 'Flow as Water',
    training: ['Waterbending'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Use a jet of water to propel you smoothly around obstacles. 
    \nMark 1-fatigue and move to a new location. If you engage with or disengage from a foe, they are *Impaired*.`,
  },
  {
    name: 'Breath of Ice',
    training: ['Waterbending'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Become ready to breathe shivering cold upon any foe who gets close to you. 
    \nAny foe engaged with you at any point in this exchange becomes *Impaired* until they clear the ice from their limbs.`,
  },
  {
    name: 'Creeping Ice',
    training: ['Waterbending'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Carefully and stealthily extend a sheet of ice out beneath foes of your choice.
    \nThey become *Impaired* as long as they remain on the ice, and you become *Prepared* to engage with them`,
  },
  {
    name: 'Crushing Grip of Seas',
    training: ['Waterbending'],
    approach: 'attack',
    rare: true,
    legendary: false,
    details: `Throw a tendril of water that wraps around a foe's limb and holds it in place. 
    \nMark 1-fatigue and inflict *Impaired* on a foe.
    \nMark an additional 2-fatigue to inflict *Trapped* on that foe with a second tendril.
    \nIf the foe is already *impaired*, you only need to pay 2-fatigue for *Trapped*.`,
  },
  {
    name: 'Ice Gauntlet',
    training: ['Waterbending'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Cover your hand with a sheathe of ice. 
    \nBecome *Prepared*. When you next make an attack, inflict an additional 1-fatigue.`,
  },
  {
    name: 'Ice Prison',
    training: ['Waterbending'],
    approach: 'attack',
    rare: true,
    legendary: false,
    details: `Aggressively wrap a foe in ice. 
    \nMark 2-fatigue to inflict *Trapped* on a foe standing in water or on ice.`,
  },
  {
    name: 'Slip Over Ice',
    training: ['Waterbending'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Use ice and water to slip around your environment with ease while putting foes off-balance.
    \nClear 1-fatigue (in addition to clearing 1-fatigue via evade and observe) and reposition foes within reach, deciding who is engaged with whom unless they are willing to mark 1-fatigue and become *Impaired* to remain where they are.`,
  },
  {
    name: 'Stream the Water',
    training: ['Waterbending'],
    approach: 'attack',
    rare: false,
    legendary: false,
    details: `Push a high-powered stream of water from a significant source.
    \nMark fatigue to inflict a condition on a foe within reach of the water source.
    \nThey are pinned against something and cannot shift positions or engage foes other than you until they break the stream or you drop it. Mark 1-fatigue at the end of each exchange to continue the stream.`,
  },
  {
    name: 'Water Cloak',
    training: ['Waterbending'],
    approach: 'defend',
    rare: true,
    legendary: false,
    details: `Surround yourself with water;
    \nMark fatigue and hold 3. Spend your hold 1-for-1 to:
    \n- Reduce the 1-fatigue or conditions inflicted by an incoming attack by 1
    \n- To become *Favored* for the next exchange, as long as you use waterbending techniques
    \n- To throw water into the environment, affecting it and possibly inflicting a status.
    \nMark 1-fatigue at the end of each exchange to maintain the hold to the next exchange.`,
  },
  {
    name: 'Blood Twisting',
    training: ['Waterbending', 'Blood'],
    approach: 'attack',
    rare: true,
    legendary: false,
    details: `Use blood bending to move and twist a foe’s body in painful ways. You must be *Empowered* to use this technique.
    \nInflict a condition on your foe. If they are already *Impaired*, *Trapped*, or *Doomed*, inflict an additional condition.
    \nIf this is your first, second, or third time ever using this technique, mark a condition.`,
  },
  {
    name: 'Freeze Blood',
    training: ['Waterbending', 'Blood'],
    approach: 'attack',
    rare: true,
    legendary: false,
    details: `Use blood bending to seize a target and hold them in place. You must be *Empowered* to use this technique.
    \nMark 1-fatigue. Your target becomes *Trapped* and/or *Doomed*, your choice.
    \nIf this is your first, second, or third time ever using this technique, mark a condition.`,
  },
  {
    name: 'Refresh',
    training: ['Waterbending', 'Heal'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Apply water to reinvigorate and close wounds on a willing target.
    \nMark 1-fatigue to heal an ally in reach who is evading and observing. Clear an appropriate status from them, and clear 3-fatigue or two conditions.`,
  },
];
