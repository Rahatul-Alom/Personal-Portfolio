import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import type { SceneName } from './scenes';

// The animations live in their own chunk, fetched only when one is about to scroll into view.
// If it can't be fetched, the page simply goes without them.
const Scene = lazy(() => import('./scenes').catch(() => ({ default: () => null })));

export const LazyScene = ({ name }: { name: SceneName }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '400px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // The fixed ratio reserves the space, so nothing jumps when the scene arrives.
  return <div ref={ref} aria-hidden style={{ aspectRatio: name === 'ai' ? '54 / 38' : '64 / 43' }}>{near && <Suspense fallback={null}><Scene name={name} /></Suspense>}</div>;
};
