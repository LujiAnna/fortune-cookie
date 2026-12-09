import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { toBlob } from 'html-to-image';
import Cookie from './components/Cookie';
import CookieField from './components/CookieField';
import Crumbs from './components/Crumbs';
import Logo from './components/Logo';
import ShareCard from './components/ShareCard';
import Starfield from './components/Starfield';
import { drawFortune, luckyNumbers } from './data/fortunes';
import { crack, crunch, chime, isMuted, setMuted } from './lib/sound';
import { moonToday } from './lib/moon';
import {
  getDaily,
  saveDaily,
  todayKey,
  getHistory,
  addHistory,
  deleteHistoryAt,
  clearHistory,
  type HistoryEntry,
} from './lib/storage';

type Stage = 'choose' | 'chosen' | 'cracked' | 'squashing' | 'done';

const buzz = (pattern: number | number[]) => navigator.vibrate?.(pattern);

export default function App() {
  const [stage, setStage] = useState<Stage>('choose');
  const [pressed, setPressed] = useState(false);
  const [fortune, setFortune] = useState<string | null>(null);
  const [numbers, setNumbers] = useState('');
  const [dailyClaimed, setDailyClaimed] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [muted, setMutedState] = useState(isMuted());
  const pressStart = useRef(0);
  const shareRef = useRef<HTMLDivElement>(null);
  const moon = useMemo(() => moonToday(), []);

  useEffect(() => {
    setHistory(getHistory());
    const d = getDaily();
    if (d && d.date === todayKey()) {
      setFortune(d.fortune);
      setNumbers(d.numbers);
      setDailyClaimed(true);
      setStage('done');
    }
  }, []);

  const doSquash = () => {
    buzz([30, 40, 60]);
    crunch();
    const f = drawFortune();
    const n = luckyNumbers();
    setFortune(f);
    setNumbers(n);
    saveDaily({ date: todayKey(), fortune: f, numbers: n });
    setDailyClaimed(true);
    setHistory(addHistory({ date: todayKey(), fortune: f, numbers: n }));
    setStage('squashing');
  };

  const onPressDown = () => {
    if (stage === 'chosen') {
      buzz(30);
      crack();
      setStage('cracked');
    } else if (stage !== 'cracked') {
      return;
    }
    setPressed(true);
    pressStart.current = performance.now();
  };

  const onPressUp = () => {
    if (!pressed) return;
    setPressed(false);
    if (performance.now() - pressStart.current < 250) return;
    doSquash();
  };

  const resetAll = () => {
    localStorage.removeItem('fc-daily');
    clearHistory();
    setHistory([]);
    setDailyClaimed(false);
    setFortune(null);
    setStage('choose');
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setMutedState(next);
  };

  const share = async () => {
    const node = shareRef.current;
    if (!node) return;
    try {
      const blob = await toBlob(node, { pixelRatio: 2 });
      if (!blob) return;
      const file = new File([blob], 'fortune.png', { type: 'image/png' });
      if (
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({ files: [file], title: 'My fortune' });
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'fortune.png';
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      // user closed the share sheet
    }
  };

  const onSquashDone = () => {
    chime();
    setStage('done');
  };

  const firstDay =
    history.length > 0 ? history[history.length - 1].date : todayKey();
  const dayNumber = (date: string) =>
    Math.round(
      (new Date(date).getTime() - new Date(firstDay).getTime()) / 86400000
    ) + 1;

  const captions: Record<Stage, string> = {
    choose: 'Pick one from the jar. The universe baked them for you.',
    chosen: 'Press and hold. Let it crack.',
    cracked: 'It cracked. Hold longer if you dare.',
    squashing: 'Oh no.',
    done: 'The universe has spoken.',
  };

  return (
    <>
      <Starfield />
      <div className="relative z-10 min-h-full flex flex-col items-center gap-4 p-6 select-none">
        <div className="w-full max-w-xs flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <Logo className="w-8 h-8" />
            <span className="font-medium">Fortune Cookie</span>
          </div>
          <button
            onClick={toggleMute}
            aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
            className="p-2 rounded-lg border border-cream/20"
          >
            {muted ? (
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M11 5 6 9H3v6h3l5 4V5z" />
                <line x1="16" y1="9" x2="21" y2="14" />
                <line x1="21" y1="9" x2="16" y2="14" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M11 5 6 9H3v6h3l5 4V5z" />
                <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                <path d="M18.5 5.5a9 9 0 0 1 0 13" />
              </svg>
            )}
          </button>
        </div>

        <p className="text-xs text-mist -mt-1">
          {moon.emoji} {moon.name} — {moon.advice}
        </p>

        {stage === 'choose' ? (
          <CookieField onPick={() => setStage('chosen')} />
        ) : (
          <div className="relative mt-8 w-full max-w-xs">
            {(stage === 'chosen' || stage === 'cracked') && (
              <div
                className="cursor-pointer touch-none select-none"
                onPointerDown={onPressDown}
                onPointerUp={onPressUp}
                onPointerLeave={onPressUp}
                onPointerCancel={onPressUp}
                onContextMenu={(e) => e.preventDefault()}
              >
                <Cookie open={stage === 'cracked'} pressed={pressed} />
              </div>
            )}
            {stage === 'squashing' && (
              <motion.div
                animate={{ x: [0, -5, 5, -3, 3, 0] }}
                transition={{ duration: 0.35 }}
              >
                <Cookie squashing onSquashDone={onSquashDone} />
              </motion.div>
            )}
            {stage === 'done' && (
              <>
                <Crumbs />
                <div className="relative max-w-xs mx-auto">
                  <svg
                    viewBox="0 0 114 56"
                    className="w-36 mx-auto relative z-10 -mb-2 -rotate-6"
                  >
                    <path
                      d="M10,54 C8,28 32,12 58,12 C86,12 106,30 104,54 Z"
                      fill="var(--color-gold)"
                      stroke="var(--color-gold-deep)"
                      strokeWidth="1.5"
                    />
                  </svg>
                  <motion.div
                    initial={{ scaleY: 0.2, opacity: 0 }}
                    animate={{ scaleY: 1, opacity: 1 }}
                    style={{
                      transformOrigin: 'top center',
                      boxShadow: '0 0 45px rgba(232,197,124,0.30)',
                    }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="relative bg-[#FFFDF5] text-night rounded-xl p-5 text-center rotate-[1.5deg]"
                  >
                    <div className="pointer-events-none absolute left-4 right-4 top-1/3 h-px bg-night/5 -rotate-1" />
                    <div className="pointer-events-none absolute left-6 right-6 top-2/3 h-px bg-night/5 rotate-2" />
                    <p className="font-fortune text-xl font-semibold leading-7">
                      “{fortune}”
                    </p>
                    <p className="mt-2 text-xs text-[#8F6FD8] tabular-nums">
                      Lucky numbers ·{' '}
                      {numbers.split('  ').map((n, i) => (
                        <motion.span
                          key={`${numbers}-${i}`}
                          className="inline-block mx-0.5"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 + i * 0.08 }}
                        >
                          {n}
                        </motion.span>
                      ))}
                    </p>
                  </motion.div>
                  <svg
                    viewBox="0 0 114 26"
                    className="w-36 mx-auto relative z-10 -mt-2 rotate-3"
                  >
                    <path
                      d="M10,4 C30,18 84,18 104,4 L104,16 L10,16 Z"
                      fill="var(--color-gold)"
                      stroke="var(--color-gold-deep)"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
              </>
            )}
          </div>
        )}

        {stage === 'done' && (
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={share}
            className="flex items-center gap-2 px-5 py-2 rounded-xl border border-cream/25 font-medium"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.6" y1="10.5" x2="15.4" y2="6.5" />
              <line x1="8.6" y1="13.5" x2="15.4" y2="17.5" />
            </svg>
            Share your fortune
            <motion.svg
              viewBox="0 0 24 24"
              className="w-4 h-4 text-gold"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 6, ease: 'linear' }}
            >
              <path
                d="M12 2 L13.8 10.2 L22 12 L13.8 13.8 L12 22 L10.2 13.8 L2 12 L10.2 10.2 Z"
                fill="currentColor"
              />
            </motion.svg>
          </motion.button>
        )}

        <p className="text-xs text-cream/50">
          {stage === 'done' && dailyClaimed
            ? 'Your daily pull is spent. Return tomorrow.'
            : captions[stage]}
        </p>

        {history.length > 0 && (
          <div className="w-full max-w-xs mt-2">
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs text-cream/50">Past fortunes</p>
              <button
                onClick={() => {
                  clearHistory();
                  setHistory([]);
                }}
                className="text-xs text-cream/40 underline"
              >
                Clear all
              </button>
            </div>
            <ul className="divide-y divide-cream/10">
              {history.map((h, i) => (
                <li
                  key={i}
                  className="py-2 text-sm flex items-start justify-between gap-2"
                >
                  <div>
                    <span className="block text-xs text-gold">
                      Day {dayNumber(h.date)}
                      <span className="text-cream/30">
                        {' '}
                        · {new Date(h.date).toLocaleDateString()}
                      </span>
                    </span>
                    {h.fortune}
                  </div>
                  <button
                    onClick={() => setHistory(deleteHistoryAt(i))}
                    aria-label="Delete this fortune"
                    className="text-cream/30 hover:text-luck px-1"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
            <button
              onClick={resetAll}
              className="mt-2 text-xs text-cream/40 underline"
            >
              Reset daily and history (testing)
            </button>
          </div>
        )}

        <div style={{ position: 'fixed', left: -10000, top: 0 }}>
          {fortune && (
            <ShareCard
              ref={shareRef}
              fortune={fortune}
              numbers={numbers}
              date={new Date().toLocaleDateString()}
            />
          )}
        </div>
      </div>
    </>
  );
}
