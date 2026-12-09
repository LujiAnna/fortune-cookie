import { motion } from 'framer-motion';

interface CookieProps {
  open?: boolean;
  pressed?: boolean;
  squashing?: boolean;
  onSquashDone?: () => void;
  className?: string;
}

export default function Cookie({
  open = false,
  pressed = false,
  squashing = false,
  onSquashDone,
  className = 'w-56 mx-auto',
}: CookieProps) {
  return (
    <motion.svg
      viewBox="0 0 114 66"
      className={className}
      style={{ transformOrigin: '50% 60%' }}
      animate={
        squashing
          ? {
              scaleY: [1, 0.6, 0.05],
              scaleX: [1, 1.3, 1.45],
              opacity: [1, 1, 0],
            }
          : pressed
          ? { scaleY: 0.82, scaleX: 1.08 }
          : { scaleY: 1, scaleX: 1, opacity: 1 }
      }
      transition={{ duration: squashing ? 0.5 : 0.15, ease: 'easeOut' }}
      onAnimationComplete={() => {
        if (squashing) onSquashDone?.();
      }}
    >
      <ellipse cx="57" cy="60" rx="48" ry="5" fill="#000000" opacity="0.3" />
      <motion.g
        animate={{ y: open ? 2 : 0, scaleY: pressed ? 0.85 : 1 }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      >
        <path
          d="M10,48 L34,52 L56,46 L78,52 L104,48 L104,54 L10,54 Z"
          fill="var(--color-gold-deep)"
          stroke="var(--color-gold-deep)"
          strokeWidth="1.5"
        />
      </motion.g>
      <motion.rect
        x="49"
        y="34"
        width="16"
        height="18"
        rx="2"
        fill="#FFFFFF"
        stroke="var(--color-ink)"
        strokeOpacity="0.3"
        strokeWidth="1.2"
        animate={{ opacity: open ? 1 : 0 }}
      />
      <motion.g
        animate={
          open
            ? { y: pressed ? -5 : -10, rotate: pressed ? -3 : -5 }
            : { y: 0, rotate: 0 }
        }
        style={{ transformBox: 'fill-box', transformOrigin: 'center bottom' }}
      >
        <path
          d="M10,54 C8,28 32,12 58,12 C86,12 106,30 104,54 L10,54 Z"
          fill="var(--color-gold)"
          stroke="var(--color-gold-deep)"
          strokeWidth="1.5"
        />
        <ellipse
          cx="46"
          cy="30"
          rx="22"
          ry="8"
          fill="#F7D9A0"
          opacity="0.55"
          transform="rotate(-12 46 30)"
        />
        <path
          d="M24,50 C36,34 48,27 58,27 C68,27 80,34 92,50"
          fill="none"
          stroke="var(--color-gold-deep)"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.85"
        />
      </motion.g>
    </motion.svg>
  );
}
