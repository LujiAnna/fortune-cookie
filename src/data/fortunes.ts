export const fortunes: string[] = [
  'You will finish what you start. Today, at least one thing.',
  'This cookie crumbled specifically for you. That is loyalty.',
  'A quiet day is storing energy for a loud one.',
  'You are exactly as lucky as you decide to be.',
  'The next message you send will land better than you expect.',
  'Small crumbs today, big wins tomorrow.',
  'Several someones are glad you exist. Statistically, many.',
  'Your patience is about to pay interest.',
  'Squash doubt. Not cookies. Actually, both.',
  'An unexpected snack will improve your week.',
  'You already know what to do. This cookie just confirms it.',
  'Good fortune travels in pairs. Share half.',
  'The paper is small, but the luck is not.',
  'Something you lost will soon turn up. Probably under the couch.',
  'Your next small risk will be rewarded disproportionately.',
  'Boredom is loading. Something interesting is nearly here.',
  'The job you want is also looking for someone exactly like you.',
  "You don't have to fix your whole life today. Just today.",
  'What you keep thinking about is thinking about you too.',
  'The moon is in your corner this week.',
  'Your rest was not wasted. It was loading.',
  'Something you almost gave up on is about to wave at you.',
  'The universe is not late. It is deliberate.',
  "You are someone's favorite notification.",
  'Ask for the thing. The worst answer is a story you get to tell.',
  'Money is about to remember your address.',
  'Breathe. Your name is known to good things.',
  'The door you keep checking is already unlocked.',
  'A stranger will soon become important. Be kind to strangers.',
  'Your glow is not on pause. It is charging.',
  'Those who care will make the effort.',
  'Journey is its own reward.',
  "Believe you can and you're halfway there.",
  'You will have goodluck and overcome many hardships.',
  'You are talented in many ways',
  'You will fall in love',
];

export function drawFortune(): string {
  return fortunes[Math.floor(Math.random() * fortunes.length)];
}

export function luckyNumbers(): string {
  const s = new Set<number>();
  while (s.size < 6) s.add(1 + Math.floor(Math.random() * 49));
  return [...s].join('  ');
}
