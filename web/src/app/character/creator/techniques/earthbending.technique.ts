import type { Technique } from '@/types';

// Core Book (Appendix A) technique list — verified against Demiplane Nexus
// with Source filtered to Core Book. `training` carries a second, short Form
// tag (e.g. 'Metal', 'Lava', 'Seismic Sense') for the sub-styles the book
// itself distinguishes.
export const earthbending: Technique[] = [
  {
    name: 'Dust Stepping',
    training: ['Earthbending'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Step up into the air on thin pillars of dust and stone.
    \nAdvance to a higher position and become *Favored* and *Prepared*. Any foe engaged with you can mark 2-fatigue to block this effect.`,
  },
  {
    name: 'Earth Armor',
    training: ['Earthbending'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Gather earth, crystal, or other available material around you to create armor. Hold 3.
    \nSpend one hold to negate one condition or 2-fatigue inflicted upon you.
    \nWhile you have hold, you are *8Favored*. You must spend hold—at least one—whenever an incoming attack would inflict fatigue or conditions.`,
  },
  {
    name: 'Earth Gauntlet',
    training: ['Earthbending'],
    approach: 'attack',
    rare: false,
    legendary: false,
    details: `Wrap your arm or fist in rock and strike. Mark 1-fatigue.
    \nInflict one condition or 2-fatigue.
    \nYou can also knock your foe out of reach and disengage. They must mark an additional fatigue to resist.`,
  },
  {
    name: 'Earth Launch',
    training: ['Earthbending'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Throw yourself into the air with a massive burst of force. Mark 1-fatigue and become *Favored*.
    \nYou disengage with all foes who can’t reach you high in the air for the rest of this exchange, but you come right back down into their midst at the end of this exchange.`,
  },
  {
    name: 'Earth Sinking',
    training: ['Earthbending'],
    approach: 'attack',
    rare: true,
    legendary: false,
    details: `Sink a foe into the earth itself.
    \nMark 2-fatigue to trap an enemy standing on the ground in the earth. They become *Trapped*.`,
  },
  {
    name: 'Earthquake',
    training: ['Earthbending'],
    approach: 'attack',
    rare: true,
    legendary: false,
    details: `Ripple the earth and stone all around you with terrible force.
    \nAny structures around you are damaged or destroyed, inflicting up to 4-fatigue (GM’s choice) on anyone inside and *impairing* and *trapping* them.`,
  },
  {
    name: 'Eat Dirt',
    training: ['Earthbending'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Even the smallest pebble can cause a gator-phant to stumble. Cause a foe to lose their footing.
    \nYour target is *Impaired* and unable to choose defend and maneuver in the next exchange.`,
  },
  {
    name: 'Ground Shift',
    training: ['Earthbending'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Twist the ground itself to displace or unbalance foes. Target an individual foe or an area.
    \nIf you target an area, mark 1-fatigue. All affected foes become *Impaired* for an exchange, or *Stunned* if they are already *Impaired*.`,
  },
  {
    name: 'Rock Column',
    training: ['Earthbending'],
    approach: 'attack',
    rare: false,
    legendary: false,
    details: `Pin a foe with a column of earth. Inflict *Impaired* on a single combatant.
    \nIf they are already *Impaired*, inflict *Trapped*. If they are already *Trapped*, inflict *Doomed*.`,
  },
  {
    name: 'Stone Shield',
    training: ['Earthbending'],
    approach: 'defend',
    rare: true,
    legendary: false,
    details: `Raise a defensive shield of stone that protects you or someone else. Mark 1-fatigue to raise the shield.
    \nAnyone protected by the Stone Shield gains *Impaired* -- it’s tough to move inside.
    \nThis shield blocks the first attack directed toward it each exchange. The Stone Shield cannot move and is not destroyed by an attack — it remains in place until you decide it comes down.
    \nYou can elect to use the raw material in the wall for an earthbending technique, reducing its cost by 1-fatigue and removing the Stone Shield.`,
  },
  {
    name: 'Thick Mud',
    training: ['Earthbending'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Transform the earth and stone around you into sticky, sucking mud.
    \nAny foes engaged with and acting against you in this exchange become stuck and *Impaired*.
    \nYou may use *Strike* against each stuck foe in the next exchange, regardless of your chosen approach and in addition to your normal techniques.`,
  },
  {
    name: 'Detect the Heavy Step',
    training: ['Earthbending', 'Seismic Sense'],
    approach: 'defend',
    rare: true,
    legendary: false,
    details: `Use seismic sense to detect the instant an enemy is about to move against you.
    \nBecome *Prepared*, and at any time during this exchange, you may lose your *Prepared* status and mark 1-fatigue to interrupt an enemy as they use a technique.
    \nThey must mark an additional 3-fatigue or you disrupt their attempt to act, canceling the technique.`,
  },
  {
    name: 'Hurl Metal',
    training: ['Earthbending', 'Metal'],
    approach: 'attack',
    rare: true,
    legendary: false,
    details: `Rip and bend big pieces of metal in the surrounding area to strike at a foe.
    \nMark 1-fatigue and inflict 2-fatigue or one condition, your choice, on your target.
    \nThey also either lose a positive status or suffer *Impaired* as they are knocked off-balance.`,
  },
  {
    name: 'Metal Bindings',
    training: ['Earthbending', 'Metal'],
    approach: 'evade',
    rare: true,
    legendary: false,
    details: `Catch an enemy’s limbs in metal you control.
    \nThey become *Impaired* and cannot remove the status unless they are able to metalbend or the fight ends.
    \nWhile they are *Impaired* and you are engaged with them, you are *Favored*.`,
  },
  {
    name: 'Lava Star',
    training: ['Earthbending', 'Lava'],
    approach: 'defend',
    rare: true,
    legendary: false,
    details: `Create a floating, spinning star of lava that can cut through nearly anything. Mark 1-fatigue and become *Favored* as long as the star is active.
    \nEvery time you use the star as part of an attack, you can also cut through or destroy part of the scenery as if you had used the *Smash* basic technique, at no additional cost.
    \nYou may mark 1-fatigue at the end of each exchange to keep the star active.`,
  },
  {
    name: 'Lava Wave',
    training: ['Earthbending', 'Lava'],
    approach: 'attack',
    rare: true,
    legendary: false,
    details: `Raise and push a wave of lava from the earth around you. The wave destroys and sets fire to anything in the environment that it touches.
    \nFoes in its path have to fling themselves out of the way, marking 2-fatigue and becoming *Impaired*, or becoming *Stunned* and *Doomed* as the wave knocks them to the side and catches them aflame.`,
  },
];
