import type { Technique } from '@/types';

// Available to every character regardless of training. A playbook's own
// starting technique (see each playbook's `startingTechnique`) is shown
// alongside these, not listed here, so it isn't duplicated for playbooks
// that happen to share a name.
// Core Book (Appendix A) technique list — verified against Demiplane Nexus
// with Source filtered to Core Book.
export const universal: Technique[] = [
  { 
    name: 'Attack Weakness', 
    training: ['Universal'], 
    approach: 'attack', 
    rare: false, 
    legendary: false, 
    details: `Strike an enemy at a weak point where they've already been injured. Mark 1-fatigue to target an engaged, **Impaired** enemy in reach. They suffer fatigue equal to however many conditions they already have marked.`
  },
  {
    name: 'Bolster or Hinder',
    training: ['Universal'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Aid or impede a nearby character, inflicting an appropriate status.`
  },
  {
    name: 'Break',
    training: ['Universal'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Target a foe’s vulnerable equipment. Render it useless or broken — possibly inflicting or overcoming a fictionally appropriate status.` 
  },
  { 
    name: 'Charge', 
    training: ['Universal'], 
    approach: 'attack', 
    rare: false, 
    legendary: false, 
    details: `Advance straight at an enemy to strike them full force. 
    \nMark 1-fatigue to close the distance and engage with an enemy you aren’t currently engaged with, inflicting one condition or 2-fatigue (their choice). Become **Favored** for the next exchange.
    `
  },
  {
    name: 'Commit',
    training: ['Universal'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Recenter yourself amidst the fray. Shift your balance toward one of your principles. The next time you live up to that principle, do not mark fatigue.`
  },
  {
    name: 'Disorient',
    training: ['Universal'],
    approach: 'attack',
    rare: false,
    legendary: false,
    details: `Pummel an engaged foe with quick blows. Mark 1-fatigue to shift their balance away from center.`
  },
  {
    name: 'Divert',
    training: ['Universal'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Step into the way of blows intended for allies. When any ally within reach suffers a blow this exchange, you can suffer it for them. If you also use *Retaliate* this exchange, deal an additional 1-fatigue each time.`
  },
  {
    name: 'Duck and Twist',
    training: ['Universal'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Rely on your fast movement to help keep you out of the worst of harm’s way. Mark 1-fatigue to clear one condition and become **Favored**.`
  },
  {
    name: 'Forceful Blow',
    training: ['Universal'],
    approach: 'attack',
    rare: false,
    legendary: false,
    details: `Swing at an enemy with all your might, sending them flying. Mark 1-fatigue and inflict 2-fatigue or one condition on your target (your choice). Then push them to a new position of your choice unless they mark 2-fatigue.`
  },
  {
    name: 'Furious Assault',
    training: ['Universal'],
    approach: 'attack',
    rare: true,
    legendary: false,
    details: `Make an unbalanced, impassioned strike. Become **Impaired** due to your overwhelming passion, shift your balance away from center, and inflict conditions equal to your Passion on an enemy; NPCs instead inflict conditions equal to their current balance. You may only remove **Impaired** when your balance is at your center.`
  },
  {
    name: 'Overpower',
    training: ['Universal'],
    approach: 'attack',
    rare: false,
    legendary: false,
    details: `Throw a punch with all your weight behind it. Mark 3-fatigue to inflict Stunned on an engaged foe.`
  },
  {
    name: 'Pinpoint Aim',
    training: ['Universal'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Take the time you need to line up a perfect shot & become **Prepared**.
    \nIn the next exchange, if you *advance and attack*, roll with **FOCUS** or **PASSION**, your choice. If you use *Strike*, you do not have to mark fatigue to choose what you inflict.
    `
  },
  {
    name: 'Pounce',
    training: ['Universal'],
    approach: 'attack',
    rare: true,
    legendary: false,
    details: `Press the advantage against an enemy who is off-balance. Mark 1-fatigue to inflict **Impaired** on a foe, or inflict **Stunned** on an **Impaired** foe, or inflict 5-fatigue on a **Stunned** foe.`
  },
  {
    name: 'Pressure',
    training: ['Universal'],
    approach: 'attack',
    rare: false,
    legendary: false,
    details: `Impress or intimidate a foe. Choose an approach—your foe cannot choose to use that approach in the next exchange.`
  },
  {
    name: 'Protect',
    training: ['Universal'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Protect an ally within reach. Mark 1-fatigue to intercept and stop an attack made against them in this exchange; if no attack is made against them in this exchange, you both become **Inspired**.`
  },
  {
    name: 'Rapid Assessment',
    training: ['Universal'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Quickly take in your situation far faster than normal. Ask one question about the situation at hand. Become **Prepared** to act on the answer, and you may call out your plan to an ally to make them **Prepared** as well.`
  },
  {
    name: 'Ready',
    training: ['Universal'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Mark 1-fatigue to ready yourself or your environment, assigning or clearing a fictionally appropriate status of nearby characters or yourself.`
  },
  {
    name: 'Retaliate',
    training: ['Universal'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Steel yourself for their blows. Each time a foe inflicts fatigue, a condition, or shifts your balance in this exchange, inflict 1-fatigue on that foe.`
  },
  {
    name: 'Seek Vulnerabilities',
    training: ['Universal'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Examine your foe for weak points. The next time you inflict a condition or fatigue on them, you may also shift their balance. If you know what their principle is, then you may mark 1-fatigue to shift their balance a second time.`
  },
  {
    name: 'Seize a Position',
    training: ['Universal'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Move to a new location. You can do the following:
    \n- Engage/disengage with a foe
    \n- Overcome a negative status or danger
    \n- Establish an advantageous positionx
    \n- Escape the scene
    \nAny foe engaged with you can mark 1-fatigue to block this technique.`
  },
  {
    name: 'Sense Environment',
    training: ['Universal'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Look for opportunities to usefully reshape your environment. The next time you advance and attack or defend and maneuver, you may use Smash or Ready, as appropriate, in addition to any other techniques you use, even on a miss. When you use Smash or Ready this way, do not mark fatigue.`
  },
  {
    name: 'Slide Around The Blow',
    training: ['Universal'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `You move perfectly, slipping past strikes and demanding an opponent’s attention. A foe you are engaged with must remain engaged with you and can only use techniques against you in the next exchange.
    \nIf no foe is engaged with you, you may slip through the fight to engage a new foe (no foe may mark fatigue to stop you).
    `
  },
  {
    name: 'Smash',
    training: ['Universal'],
    approach: 'attack',
    rare: false,
    legendary: false,
    details: `Mark 1-fatigue to destroy or destabilize something in the environment — possibly inflicting or overcoming a fictionally appropriate positive or negative status.`
  },
  {
    name: 'Stand Strong',
    training: ['Universal'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Plant your feet and prepare yourself for incoming blows. Become *Prepared*, and you automatically block or avoid any negative statuses inflicted on you this exchange.`
  },
  {
    name: 'Steady Stance',
    training: ['Universal'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Assume a strong, steady stance.
    \nAny foes engaged with you who chose to advance and attack this exchange must mark 1-fatigue. Negate the first condition or negative status inflicted on you in this exchange.
    \nIf no conditions or negative statuses were inflicted on you in this exchange, become *Empowered* for the next exchange.
    `
  },
  {
    name: 'Strike',
    training: ['Universal'],
    approach: 'attack',
    rare: false,
    legendary: false,
    details: `Strike a foe in reach and forcing them to do one of the following:
    \n- Mark 2-fatigue
    \n- Mark a condition
    \n- Shift their balance away from center
    \nMark 1-fatigue to instead choose to hammer them with your blows, forcing them to mark 2-fatigue, or strike where they are weak, inflicting a condition.`
  },
  {
    name: 'Suck It Up',
    training: ['Universal'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Focus and absorb a blow, readying yourself to act immediately after.
    \nFor each attack that inflicts fatigue, conditions, or balance shifts on you this exchange, choose one additional technique next exchange (even if you roll a miss on the stance move).
    `
  },
  {
    name: 'Sweep the Leg',
    training: ['Universal'],
    approach: 'attack',
    rare: false,
    legendary: false,
    details: `You attack where an enemy is weakest or most off-balance.
    \nIf your foe has a total of three or more conditions and fatigue marked, inflict 2-fatigue. 
    \nIf your foe has fewer than three total conditions and fatigue marked, inflict 2-fatigue, but you must mark 1-fatigue as well.`
  },
  {
    name: 'Tag Team',
    training: ['Universal'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Work with an ally against the same foe. Choose an engaged foe and an ally — double any fatigue, conditions, or balance shifts that ally inflicts upon that foe.`
  },
  {
    name: 'Take Cover',
    training: ['Universal'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Swerve and maneuver into cover. The first attack on you this exchange strikes your cover, damaging or destroying it, but leaving you unharmed.`
  },
  {
    name: 'Test Balance',
    training: ['Universal'],
    approach: 'evade',
    rare: false,
    legendary: false,
    details: `Mark 1-fatigue to challenge an engaged foe’s balance. Ask what their principle is; they must answer honestly. If you already know their principle, instead shift their balance away from center by questioning or challenging their beliefs or perspective.`
  },
  {
    name: 'Wall of Perfection',
    training: ['Universal'],
    approach: 'defend',
    rare: false,
    legendary: false,
    details: `Create a perfect wall of defense around yourself and any allies directly next to you; mark 1-fatigue to block a single attack towards the wall or keep an enemy at bay who tries to penetrate the wall.`
 }
];
