import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

// Tiny motion-graphics kit built on the browser's Web Animations API (no library).
// Scenes are laid out in "units": the stage is `w` units wide and scales with its container.

export interface Pose { o?: number; x?: number; y?: number; s?: number; sx?: number; sy?: number; r?: number; clip?: number; e?: string }
export type Key = [seconds: number, pose: Pose];
export type Tracks = Record<string, Key[]>;

const POP = 'cubic-bezier(.34,1.56,.64,1)';
const EASE = 'cubic-bezier(.45,0,.15,1)';

export const pop = (t: number, end?: number): Key[] => [[t, { o: 0, s: 0.6, e: POP }], [t + 0.45, { o: 1, s: 1 }], ...out(end)];
export const rise = (t: number, end?: number, y = 2): Key[] => [[t, { o: 0, y }], [t + 0.45, { o: 1, y: 0 }], ...out(end)];
const out = (end?: number): Key[] => (end ? [[end, {}], [end + 0.3, { o: 0 }]] : []);
/** Cross-fades element `a` into element `b` at time t. */
export const swap = (a: string, b: string, t: number): Tracks => ({
  [a]: [[t, { o: 1, y: 0 }], [t + 0.3, { o: 0, y: -1 }]],
  [b]: [[t + 0.1, { o: 0, y: 1 }], [t + 0.45, { o: 1, y: 0 }]],
});
/** Starts every track `by` seconds later. */
export const delay = (by: number, tracks: Tracks): Tracks =>
  Object.fromEntries(Object.entries(tracks).map(([name, keys]) => [name, keys.map(([t, p]): Key => [t + by, p])]));
/** Click ring under a cursor. */
export const tap = (...times: number[]): Key[] => times.flatMap((t): Key[] => [[t, { o: 0.7, s: 0.2 }], [t + 0.45, { o: 0, s: 1.6 }], [t + 0.46, { o: 0, s: 0.2 }]]);
export const fadeLoop = (d: number): Key[] => [[0, { o: 0 }], [0.4, { o: 1 }], [d - 0.4, {}], [d, { o: 0 }]];

const toFrames = (keys: Key[], d: number, w: number): Keyframe[] => {
  const len = (n = 0) => `${((n * 100) / w).toFixed(3)}cqw`;
  let prev: Pose = {};
  const frames = keys.map(([t, p]) => {
    prev = { ...prev, e: undefined, ...p }; // values carry over from the previous key
    const { o = 1, x, y, s = 1, sx = 1, sy = 1, r = 0, clip, e } = prev;
    return {
      offset: Math.min(t / d, 1), opacity: o, easing: e ?? EASE,
      transform: `translate(${len(x)}, ${len(y)}) rotate(${r}deg) scale(${s * sx}, ${s * sy})`,
      ...(clip !== undefined && { clipPath: `inset(0 ${100 - clip}% 0 0)` }),
    };
  });
  if (frames[0].offset > 0) frames.unshift({ ...frames[0], offset: 0 });
  const last = frames[frames.length - 1];
  if (last.offset < 1) frames.push({ ...last, offset: 1 });
  return frames;
};

interface StageProps { w: number; h: number; seconds: number; poster: number; tracks: Tracks; children: ReactNode }

/** Plays `tracks` in a loop on elements marked data-a="name"; paused off screen, still for reduced motion. */
export const Stage = ({ w, h, seconds, poster, tracks, children }: StageProps) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const anims = Object.entries(tracks).flatMap(([name, keys]) =>
      [...root.querySelectorAll(`[data-a="${name}"]`)].map((el) => {
        const a = el.animate(toFrames(keys, seconds, w), { duration: seconds * 1000, iterations: Infinity });
        a.pause();
        return a;
      }));
    const cancel = () => anims.forEach((a) => a.cancel());
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      anims.forEach((a) => { a.currentTime = poster * 1000; });
      return cancel;
    }
    const io = new IntersectionObserver(([e]) => anims.forEach((a) => (e.isIntersecting ? a.play() : a.pause())), { threshold: 0.25 });
    io.observe(root);
    return () => { io.disconnect(); cancel(); };
  }, [w, seconds, poster, tracks]);
  return (
    <div ref={ref} style={{ containerType: 'inline-size', aspectRatio: `${w} / ${h}` }}>
      <div className="relative size-full select-none font-medium leading-none" style={{ '--u': `calc(100cqw / ${w})` } as CSSProperties}>{children}</div>
    </div>
  );
};

export const u = (n: number) => `calc(var(--u) * ${n})`;

interface BoxProps { p: [x: number, y: number, w: number, h: number]; r?: number; a?: string; className?: string; style?: CSSProperties; children?: ReactNode }
export const Box = ({ p: [x, y, w, h], r = 1, a, className = '', style, children }: BoxProps) => (
  <div data-a={a} className={`absolute ${className}`} style={{ left: u(x), top: u(y), width: u(w), height: u(h), borderRadius: u(r), ...style }}>{children}</div>
);
export const Txt = ({ p: [x, y], s = 1.6, a, className = '', children }: { p: [number, number]; s?: number; a?: string; className?: string; children: ReactNode }) => (
  <span data-a={a} className={`absolute whitespace-nowrap ${className}`} style={{ left: u(x), top: u(y), fontSize: u(s) }}>{children}</span>
);
export const Icon = ({ i: I, s = 2, className = '' }: { i: LucideIcon; s?: number; className?: string }) => (
  <I className={`shrink-0 ${className}`} style={{ width: u(s), height: u(s) }} />
);
export const CENTER = 'flex items-center justify-center';

export const Cursor = ({ a, tapA, label, color = 'var(--fg)' }: { a: string; tapA?: string; label?: string; color?: string }) => (
  <div data-a={a} className="absolute left-0 top-0 z-20" style={{ transformOrigin: '0 0' }}>
    {tapA && <Box a={tapA} p={[-2.5, -2.5, 5, 5]} r={5} className="border-2 border-accent" />}
    <svg viewBox="0 0 24 24" className="relative drop-shadow-md" style={{ width: u(3), height: u(3), fill: color, stroke: 'var(--bg)', strokeWidth: 1.5 }}><path d="M2 1l7 20 3.2-8.2L21 9.500z" /></svg>
    {label && <span className="absolute whitespace-nowrap font-semibold text-white" style={{ left: u(2.4), top: u(2.6), fontSize: u(1.4), padding: `${u(0.5)} ${u(0.9)}`, borderRadius: u(1), background: color }}>{label}</span>}
  </div>
);

/** Browser window frame. */
export const Window = ({ w, h, children }: { w: number; h: number; children: ReactNode }) => (
  <Box p={[0, 0, w, h]} r={1.4} className="overflow-hidden border border-line bg-surface shadow-2xl shadow-accent/15">
    <Box p={[0, 0, w, 3.6]} r={0} className="border-b border-line bg-subtle">
      {[0, 1, 2].map((i) => <Box key={i} p={[1.6 + i * 1.7, 1.3, 1, 1]} className="bg-muted/40" />)}
      <Box p={[8, 0.9, 20, 1.8]} className="bg-line/70" />
    </Box>
    {children}
  </Box>
);

/** One caption per story beat, sitting on the window's bottom edge. */
export const Captions = ({ y, items }: { y: number; items: string[] }) => (
  <>{items.map((text, i) => (
    <span key={text} data-a={`cap${i}`} className="absolute left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent font-semibold text-accent-fg shadow-lg shadow-accent/30"
      style={{ top: u(y), fontSize: u(2), padding: `${u(1.1)} ${u(2.2)}` }}>{text}</span>
  ))}</>
);
export const captionTracks = (...beats: [number, number][]): Tracks =>
  Object.fromEntries(beats.map(([from, to], i) => [`cap${i}`, rise(from, to)]));
