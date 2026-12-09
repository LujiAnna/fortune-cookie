export default function Logo({
  className = 'w-9 h-9',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Fortune Cookie"
    >
      <rect
        x="58"
        y="6"
        width="12"
        height="26"
        rx="3"
        fill="#FFF6E5"
        stroke="currentColor"
        strokeWidth="3"
        transform="rotate(18 64 19)"
      />
      <path
        d="M14 72 C10 44 34 24 52 24 C74 24 90 44 88 72 Z"
        fill="#E8A94E"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M30 64 C36 46 50 38 62 40"
        fill="none"
        stroke="#B97F2E"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
