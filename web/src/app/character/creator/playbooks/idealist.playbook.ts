import type { Playbook } from './playbook';
import iconImg from '../../../../assets/playbooks/idealist.jpg';
import backgroundImg from '../../../../assets/playbooks/background/idealist.jpg';
import bannerImg from '../../../../assets/playbooks/banner/idealist.jpg';

// Shared between the Feature section's bulleted list (below) and
// featureChoices' checklist (see FeatureChoice in ../playbook.ts), so the two
// can't drift apart.
const IDEALS = [
  'Always speak the truth.',
  'Always stand up to bullies.',
  'Always keep your promises.',
  'Never strike the first blow.',
  'Never deny a request for help.',
  'Never leave a friend behind.',
];

// Verified against Demiplane Nexus's full Playbook page (Core Book).
export const idealist: Playbook = {
  id: 'idealist',
  iconColor: '#5c8a8a',
  iconImage: iconImg,
  backgroundImage: backgroundImg,
  bannerFile: bannerImg,
  // PLACEHOLDER keys — upload the matching objects to the MEDIA bucket under
  // `playbooks/` for these to resolve (see resolvePlaybookMedia in ../data).
  bannerImageKey: 'idealist.jpg',
  secondaryImageKey: 'idealist-secondary.jpg',
  name: 'The Idealist',
  tagline: 'A survivor of some terrible harm, now struggling to maintain hope and a belief in the good of the world and others.',
  description: [
    'The Idealist has a past, full of suffering and tragedy, that strengthened their beliefs. Play the Idealist if you want to awaken the hope in everyone around you.',
    'Noble, pained, kind, committed. The Idealist has suffered some tragedy in their past, something terrible that left them with pain and anger…but also, with hope. Even in the face of tragedy, they felt and pursued a belief that people could be great, that the world could be better. The Idealist pursues that belief, taking action to help people, connect them, and solve problems.',
    'The Idealist still has an edge to them, however, and a capacity for unforgiveness. After all, something terrible happened to them, and it can be hard not to crave vengeance against those responsible. At their best, the Idealist can turn that drive into a push to change the world for the better. At their worst, it can drive the Idealist to extreme, dangerous action.',
  ],
  principles: ['Forgiveness', 'Action'],
  principlesDescription: [
    'The Idealist’s two principles of Forgiveness and Action represent these two poles. Their Forgiveness principle is all about their desire and ability to forgive, to move on past transgressions and offenses through empathy, understanding, and emotional catharsis. Forgiveness doesn’t mean the Idealist offers it to everyone, unambiguously—it just means the Idealist is committed to resolving and moving on from past pain and injury. Sometimes it needs someone repentant on the other side; other times, the Idealist expressing forgiveness is more important than the perpetrator asking for it.',
    'The Idealist’s Action principle, on the other hand, drives them to take action, to do things and change the world directly. Sometimes, Action expresses itself as vengeance, attempts to punish those responsible for wrongdoing. Other times, it expresses itself as using the drive toward justice to directly act and make things better, destroying dangers, protecting the innocent, and making real, immediate change.',
    'The Idealist tries to balance these two principles by finding a way to both take action and make change…and to be compassionate, merciful, and forgiving. Their Moment of Balance signifies finding this perfect equilibrium. The Idealist stops the actions of others, whether through their skills and training or through their words, and finds a way to fix a major problem through compassionate action.',
  ],
  stats: { creativity: 0, focus: -1, harmony: 1, passion: 1 },
  demeanorOptions: ['Lonely', 'Compassionate', 'Joyful', 'Grieving', 'Earnest', 'Resolute'],
  moves: [
    {
      name: 'The Strength of Your Heart',
      category: 'Playbook',
      subcategory: 'The Idealist',
      rollsWith: null,
      details: `When you use *Seize a Position*, foes must mark 2-fatigue to block your movement.`,
    },
    {
      name: 'Whatever I Can',
      category: 'Playbook',
      subcategory: 'The Idealist',
      rollsWith: 'harmony',
      details: `When you spend time talking to the locals about their problems, roll with **HARMONY**.
      \n On a hit, you hear about the most significant and serious problem at hand. The GM will tell you who it affects and what is the cause.
      \n On a 10+, you can ask a follow up question about the problem or cause. You take +1 ongoing when you act on the answer.
      \n On a miss, you wind up creating a whole new problem with your questions and ideas.
      `,
    },
    {
      name: 'Your Rules Stink',
      category: 'Playbook',
      subcategory: 'The Idealist',
      rollsWith: 'passion',
      details: `When you stand up to an adult by telling them their rules are stupid, roll with **PASSION**.
      \n On a hit, they are surprised by your argument; they must shift their balance or offer you a way forward, past the rules.
      \n On a 10+, both.
      \n On a miss, your efforts to move them only reveal how strongly they believe in the system—mark a condition as their resistance leaves you reeling.
      `,
    },
    {
      name: 'It Doesn’t Belong to You!',
      category: 'Playbook',
      subcategory: 'The Idealist',
      rollsWith: 'harmony',
      details: `When you secretly pocket something owned by someone undeserving, roll with **HARMONY**.
      \n On a hit, you swipe something from them (your choice) without them noticing you took it.
      \n On a 7–9, the thing you took isn’t exactly what you thought it was; the GM will tell you how.
      \n On a miss, you grab the goods, but they notice—and pursue—as soon as you exit the scene.
      `,
    },
    {
      name: 'Can’t Knock Me Down',
      category: 'Playbook',
      subcategory: 'The Idealist',
      rollsWith: 'harmony',
      details: `When you are engaged in combat with superior opposition and openly refuse to back down or flee, roll with **HARMONY** for the rest of the battle whenever you *defend and maneuver*.
      \nYou cannot choose to escape the scene by using *Seize a Position* for the rest of the fight.`,
    },
  ],
  movesAdvice: [
    'For The Strength of Your Heart, foes must mark 1-fatigue beyond the normal amount to block your movement. Most of the time, that means they’ll mark 2-fatigue, but, for example, a foe who has an advanced technique that lets them block your movement at no fatigue cost has to mark 1-fatigue.',
    'For Whatever I Can, you gain a better sense of the overall problem by talking to the locals who open up to you a bit. The problem you hear about genuinely is the most significant and serious problem, and you know it—even if the people you’re talking to don’t quite frame it that way.',
    'For Your Rules Stink, you do have to stand up to an adult, specifically, even if you too are a young adult. You can’t call out a kid’s rules as stupid in the same way. If they offer you a way forward, past the rules, then they remove an obstacle in your path or otherwise retreat, giving you what you were after.',
    'For It Doesn’t Belong to You!, be sure to ask for any interesting things around you when you think you’ve found a good target—someone undeserving of those things. You can always assess a situation to try to get some guidance, but there are almost always some baubles or interesting artifacts the GM can point out. In the worst case, on a hit, you swipe something, even if you aren’t paying close attention to what, and the GM can tell you exactly what you grabbed. Of course, on a 7–9, you grabbed something different from even what you might have intended.',
    'For Can’t Knock Me Down, you trigger the change when you make clear, to everyone watching, how you won’t back down in the face of this obviously superior opposition. If the opposition is equal to you, but not superior, then you don’t trigger the effect. If you only internally decide not to back down, then you don’t trigger the effect. Once the effect is triggered, you cannot choose to escape the scene by using Seize a Position—you’re in it until someone loses their balance or is taken out, or until your opposition flees.',
  ],
  feature: {
    name: 'Never Turn My Back',
    effect: [
      { text: 'You’ve seen sadness and grief. You’re no stranger to loss and pain. But you know the world can be a better place. And nothing happens without good people fighting for what’s right…' },
      { text: 'You have a code—choose three ideals from the list to define it:', list: IDEALS },
      { text: 'When you live up to your ideals at a significant cost, someone who witnessed (or hears about) your sacrifice approaches you to affirm their allegiance to your group’s purpose; write their name down on the list of allies below.' },
      { text: 'Allies: you can always plead with these allies—they always care what you think; they always open up to you if you guide and comfort them; and you can call on them to live up to their principles as if you had rolled a 10+ by erasing their name from your list of allies.' },
    ],
  },
  featureMoves: [],
  featureChoices: [{ kind: 'select', key: 'ideals', label: 'Ideals', count: 3, options: IDEALS }],
  startingTechnique: {
    name: 'Disorient',
    approach: 'attack',
    details: `Pummel an engaged foe with quick blows; mark 1-fatigue to shift their balance away from center.`,
  },
  growth: 'Did you improve the lives of a community of average citizens or help an ordinary person with their problems?',
  growthDescription: 'The Idealist’s growth question points them always toward helping people, wherever they go. Be it a whole community of average citizens or an ordinary person, the Idealist grows when they aid the innocent, the less powerful, or the needy. Their growth question won’t drive them to help the powerful or the mighty, of course.',
  history: [
    'What tragedy befell you at a young age?',
    'Who do you hold most responsible for the tragedy? Why?',
    'Who helped you through your grief? What did they teach you?',
    'What symbol, heirloom, or mark do you carry to remind you of what you lost?',
    'Why are you committed to this group or purpose?',
  ],
  connectionPrompts: [
    'I recognize some of the pain I have felt inside of ___; I’m going to try to help them.',
    '___ frustrates me so much when they act without thinking about the consequences!',
  ],
  momentOfBalance: 'The pain of the world can be overwhelming, but balance brings peace. You bring everything around you to a stop—villains, arguments, disaster—and set the world right. Tell the GM how your compassionate actions end a conflict utterly and completely.',
};
