import { useMemo } from 'react';
import { motion } from 'framer-motion';

const COLORS = ['#E8C57C', '#8F6FD8', '#C2402A', '#FFF6E5'];

function Shape({
  kind,
  color,
  size,
}: {
  kind: number;
  color: string;
  size: number;
}) {
  const base = { width: size, height: size };
  if (kind === 0)
    return (
      <span
        className="block rounded-full"
        style={{ ...base, background: color }}
      />
    );
  if (kind === 1)
    return (
      <span
        className="block rounded-[2px]"
        style={{ ...base, background: color }}
      />
    );
  if (kind === 2)
    return (
      <span
        className="block"
        style={{ ...base, background: color, borderRadius: '42% 58% 55% 45%' }}
      />
    );
  const d =
    kind === 3
      ? 'M12 2 L14 9 L22 12 L14 15 L12 22 L10 15 L2 12 L10 9 Z'
      : 'M12 21 C12 21 4 15.5 4 9.8 C4 6.8 6.4 4.5 9 4.5 C10.4 4.5 11.6 5.2 12 6.4 C12.4 5.2 13.6 4.5 15 4.5 C17.6 4.5 20 6.8 20 9.8 C20 15.5 12 21 12 21 Z';
  return (
    <svg viewBox="0 0 24 24" style={base}>
      <path d={d} fill={color} />
    </svg>
  );
}

export default function Crumbs({ count = 22 }: { count?: number }) {
  const crumbs = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        kind: i % 5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 6 + Math.random() * 10,
        x: Math.random() * 240 - 120,
        spin: Math.random() * 540 - 270,
        delay: Math.random() * 0.15,
        dur: 1 + Math.random() * 0.5,
      })),
    [count]
  );

  return (
    <div className="fixed inset-0 z-20 pointer-events-none">
      {crumbs.map((c, i) => (
        <motion.div
          key={i}
          className="absolute left-1/2 top-1/3"
          initial={{ x: c.x * 0.2, y: 0, opacity: 1, rotate: 0 }}
          animate={{
            x: c.x,
            y: window.innerHeight * 0.8,
            opacity: [1, 1, 0],
            rotate: c.spin,
          }}
          transition={{
            duration: c.dur,
            delay: c.delay,
            ease: [0.5, 0.05, 0.9, 0.4],
          }}
        >
          <Shape kind={c.kind} color={c.color} size={c.size} />
        </motion.div>
      ))}
    </div>
  );
}
