import type { Technique } from '@/types';

// Core Book (Appendix A) technique list — verified against Demiplane Nexus
// with Source filtered to Core Book. No sub-style Forms for Airbending.
export const airbending: Technique[] = [
  {
    name: 'Air Cushion',
    training: ['Airbending'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Soften the blows an ally takes and get them back on their feet faster.
    \nMark 1-fatigue to do one of the following:
    \n- Clear 2-fatigue
    \n- Clear one condition
    \n- Clear one status from an ally within reach who was struck by an attack this exchange`,
  },
  {
    name: 'Air Scooter',
    training: ['Airbending'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Summon a ball or ring of air under yourself. While riding it, you are *Favored*.
    \nYou can sacrifice your air scooter to avoid marking fatigue or conditions when you are struck by an attack.`,
  },
  {
    name: 'Air Swipe',
    training: ['Airbending'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Prepare to cast an arc of pressurized air to knock away incoming attacks and throw enemies off-balance.
    \nIf any enemy attacks you, you may mark 1-fatigue to cast the arc and block or divert the strike.
    \nIf no enemy has attacked you by the end of the exchange, you may cast the arc to inflict 2-fatigue on up to three enemies.`,
  },
  {
    name: 'Breath of Wind',
    training: ['Airbending'],
    approach: 'attack',
    rare: true,
    legendary: false,
    details: `Exhale mightily via pursed lips. 
    \nMark 1-fatigue to knock down a single target and inflict *Stunned* on them unless they mark 4-fatigue.`,
  },
  {
    name: 'Cannonball',
    training: ['Airbending'],
    approach: 'attack',
    rare: false,
    legendary: false,
    details: `Rush forward with the might of the wind behind you and crash into a foe.
    \nMark 1-fatigue to target a foe you aren’t currently engaged with and rush at them.
    \nYou become engaged with them (disengaging with other current foes) and inflict a condition on them.`,
  },
  {
    name: 'Concussive Wake',
    training: ['Airbending'],
    approach: 'attack',
    rare: true,
    legendary: false,
    details: `Run in a circle to build up momentum and then release a highly com pressed blast of air in the shape of your silhouette.
    \nMark 2-fatigue. Inflict 4-fatigue or two conditions on your target, their choice. 
    \nThey also choose to either become *Stunned* or to allow themselves to be flung away, well out of reach.`,
  },
  {
    name: 'Cushion the Forceful Fist',
    training: ['Airbending'],
    approach: 'evade',
    rare: true,
    legendary: false,
    details: `Put a cushion of twisting air around your body that keeps physical strikes at bay. Mark 2-fatigue to become *Favored*.
    \nYou are immune to hard, physical, forceful attacks and blows (a hurled rock, a direct and forceful blast of flame, a jet of water) until the end of the next exchange.`,
  },
  {
    name: 'Directed Funnel',
    training: ['Airbending'],
    approach: 'attack',
    rare: false,
    legendary: false,
    details: `Create a spinning funnel of air that can fire objects at high speed. Mark 1-fatigue.
    \nEach ally in reach can mark 1-fatigue to toss an appropriate small object into the funnel—inflict 2-fatigue on a target within reach for each ally who does.`,
  },
  {
    name: 'Reed in the Wind',
    training: ['Airbending'],
    approach: 'evade',
    rare: true,
    legendary: false,
    details: `Adjust your movements to perfectly match and avoid the movements of a foe.
    \nMark 2-fatigue and secretly name the approach you believe your foe will use in the next exchange.
    \nReveal it after approaches are chosen in the next exchange. 
    \nIf you were incorrect, you may shift your chosen approach. If you were correct, you become immediately *Favored* for that exchange, and they cannot target you with any techniques.`,
  },
  {
    name: 'Shockwave',
    training: ['Airbending'],
    approach: 'evade',
    rare: true,
    legendary: false,
    details: `Leap into the air and hurtle back to the ground, sending a massive burst of pressurized air all around you. Mark 2-fatigue.
    \nEveryone in the area, including allies, is thrown away, disengaging and becoming *Stunned* unless they mark 4-fatigue`,
  },
  {
    name: 'Small Vortex',
    training: ['Airbending'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Spin a single enemy off the ground on a small vortex. Mark 3-fatigue.
    \nYour target becomes *Impaired* and *Stunned*.`,
  },
  {
    name: 'Suction',
    training: ['Airbending'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Snatch a small object off the ground or from a foe’s hand with a sucking wind.
    \nThe object snaps to your hand unless someone marks 2-fatigue to hold it or block its movement`,
  },
  {
    name: 'Twisting Wind',
    training: ['Airbending'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Effortlessly flow around blows like the wind itself.
    \nFor each foe engaged with you who chose an advance and attack approach, clear 1-fatigue and hold 1-momentum. 
    \nIf you *advance and attack* next exchange, you may spend your momentum instead of fatigue.`,
  },
  {
    name: 'Wind Run',
    training: ['Airbending'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Race at high speeds, dodging attacks and seeking escape.
    \nMark 1-fatigue to slip to a particular point of escape, disengaging from foes. You don’t engage any new foes.
    \nIf no one re-engages with you or blocks your retreat by the end of the exchange, you escape the scene.`,
  },
];
