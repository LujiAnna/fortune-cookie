export interface Moon {
  name: string;
  emoji: string;
  advice: string;
}

export function moonToday(): Moon {
  const synodic = 29.53058867;
  const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14);
  const days = (Date.now() - knownNewMoon) / 86400000;
  const phase = ((days % synodic) + synodic) % synodic;
  const i = Math.floor(((phase / synodic) * 8 + 0.5) % 8);

  const names = [
    'New moon',
    'Waxing crescent',
    'First quarter',
    'Waxing gibbous',
    'Full moon',
    'Waning gibbous',
    'Last quarter',
    'Waning crescent',
  ];
  const emojis = ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'];
  const advice = [
    'plant a seed intention',
    'trust small beginnings',
    'commit out loud',
    'push your luck a little',
    'let it all out tonight',
    'share what you have',
    'release what is done',
    'rest, it is working',
  ];

  return { name: names[i], emoji: emojis[i], advice: advice[i] };
}
