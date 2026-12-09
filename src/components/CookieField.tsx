import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Cookie from './Cookie';

export default function CookieField({ onPick }: { onPick: () => void }) {
  const [shuffle, setShuffle] = useState(0);
  const [shaking, setShaking] = useState(false);

  const rows = useMemo(
    () =>
      [0, 1].map((r) =>
        Array.from({ length: 8 }, (_, i) => ({
          key: `${shuffle}-${r}-${i}`,
          y: Math.random() * 16 - 8,
          rot: Math.random() * 24 - 12,
        }))
      ),
    [shuffle]
  );

  const shake = () => {
    setShaking(true);
    setShuffle((s) => s + 1);
    setTimeout(() => setShaking(false), 500);
  };

  return (
    <div className="w-full max-w-xs mt-6">
      <motion.div
        animate={shaking ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
        transition={{ duration: 0.45 }}
        className="relative overflow-hidden py-2"
      >
        {rows.map((row, r) => (
          <div
            key={r}
            className={`flex w-max gap-6 ${
              r === 0 ? 'fcw-drift' : 'fcw-drift fcw-rev'
            }`}
            style={{ marginTop: r === 1 ? '10px' : 0 }}
          >
            {[...row, ...row].map((c, i) => (
              <motion.button
                key={`${c.key}-${i}`}
                whileHover={{ scale: 1.12, y: -4 }}
                whileTap={{ scale: 0.88 }}
                onClick={onPick}
                className="p-1"
                aria-label="Pick this cookie"
              >
                <span
                  className="inline-block"
                  style={{
                    transform: `translateY(${c.y}px) rotate(${c.rot}deg)`,
                  }}
                >
                  <Cookie className="w-12" />
                </span>
              </motion.button>
            ))}
          </div>
        ))}
      </motion.div>
      <button
        onClick={shake}
        className="mx-auto mt-3 block text-xs text-mist underline"
      >
        Shake the jar to mix them
      </button>
    </div>
  );
}
