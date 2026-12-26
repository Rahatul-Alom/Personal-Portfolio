import { BarChart3, Check, Package, ShoppingCart, Sparkles, Users } from 'lucide-react';
import { Box, CENTER, Captions, Cursor, Icon, Stage, Txt, Window, captionTracks, fadeLoop, pop, rise, swap, tap, type Tracks } from './stage';

// Story: an order arrives and is approved, stock adjusts itself, AI reads the live numbers.
const NAV = [[ShoppingCart, 'Orders'], [Package, 'Stock'], [Users, 'Team'], [BarChart3, 'Reports']] as const;
const KPI = [['Orders', '128', '129'], ['In stock', '540', '528'], ['Sales', '24.1k', '24.6k']];
const STOCK = [['Chairs', 0.8], ['Desks', 0.9], ['Lamps', 0.62], ['Shelves', 0.72]] as const;
const BARS = [5, 7, 6, 9, 8, 11, 10, 14.5];

const TRACKS: Tracks = {
  scene: fadeLoop(9),
  pill: [[2.9, { y: 0 }], [3.4, { y: 4 }], [5.8, {}], [6.3, { y: 12 }]],
  orders: [[2.9, { o: 1, x: 0 }], [3.2, { o: 0, x: -3 }]],
  shift: [[0.8, { y: -5 }], [1.3, { y: 0 }]],
  fresh: pop(1.1),
  ...swap('approve', 'approved', 2.2),
  ...swap('k0a', 'k0b', 2.4), ...swap('k1a', 'k1b', 4.2), ...swap('k2a', 'k2b', 7),
  cur: [[1, { o: 0, x: 44, y: 34 }], [1.25, { o: 1 }], [2, { x: 57, y: 17 }], [2.12, { s: 0.8 }], [2.26, { s: 1 }], [2.7, {}], [3, { o: 0 }]],
  tap: tap(2.1),
  stock: [[3.2, { o: 0, x: 3 }], [3.6, { o: 1, x: 0 }], [5.8, {}], [6.1, { o: 0, x: -3 }]],
  drop: [[4, { sx: 1 }], [4.7, { sx: 0.5 }]],
  minus: pop(4.3),
  reorder: pop(4.9),
  report: [[6.1, { o: 0, x: 3 }], [6.4, { o: 1, x: 0 }]],
  ...Object.fromEntries(BARS.map((_, i) => [`bar${i}`, [[6.4 + i * 0.08, { sy: 0.02 }], [7.1 + i * 0.08, { sy: 1 }]]])),
  line: [[6.9, { clip: 0 }], [7.9, { clip: 100 }]],
  ready: rise(7.5, 8.6),
  ...captionTracks([0.4, 2.8], [3.2, 5.7], [6.1, 8.5]),
};

const Row = ({ y, a, name, state }: { y: number; a: string; name: string; state?: string }) => (
  <Box p={[0, y, 47, 4.3]} a={a} className="border border-line bg-subtle">
    <Box p={[1.2, 0.95, 2.3, 2.3]} r={2} className={state ? 'bg-line' : 'bg-accent'} />
    <Txt p={[4.8, 1.3]}>{name}</Txt>
    {state && <Txt p={[38.5, 1.4]} s={1.4} className="text-muted">{state}</Txt>}
    {!state && <>
      <Box p={[36.5, 0.6, 9.6, 3]} a="approve" className={`bg-accent text-accent-fg ${CENTER}`}><span style={{ fontSize: 'calc(var(--u) * 1.4)' }}>Approve</span></Box>
      <Box p={[36.5, 0.6, 9.6, 3]} a="approved" className={`bg-emerald-500/15 text-emerald-500 ${CENTER}`}><Icon i={Check} s={1.6} /><span style={{ fontSize: 'calc(var(--u) * 1.4)' }}>Done</span></Box>
    </>}
  </Box>
);

export const ErpScene = () => (
  <Stage w={64} h={43} seconds={9} poster={8.2} tracks={TRACKS}>
    <Window w={64} h={39.5}>
      <Box p={[0, 3.6, 64, 36]} a="scene" r={0}>
        <Box p={[0, 0, 13, 36]} r={0} className="border-r border-line">
          <Box p={[1.2, 1.8, 10.6, 3.4]} a="pill" className="bg-accent/20" />
          {NAV.map(([I, label], i) => (
            <div key={label}><Box p={[2.2, 2.6 + i * 4, 1.8, 1.8]}><Icon i={I} s={1.8} className="text-accent" /></Box><Txt p={[5, 2.8 + i * 4]} s={1.5}>{label}</Txt></div>
          ))}
        </Box>
        {KPI.map(([label, before, after], i) => (
          <Box key={label} p={[15 + i * 16, 1.8, 15, 7]} className="border border-line bg-subtle">
            <Txt p={[1.4, 1.3]} s={1.3} className="text-muted">{label}</Txt>
            <Txt p={[1.4, 3.5]} s={2.5} a={`k${i}a`} className="font-semibold">{before}</Txt>
            <Txt p={[1.4, 3.5]} s={2.5} a={`k${i}b`} className="font-semibold text-accent">{after}</Txt>
          </Box>
        ))}

        <Box p={[15, 11, 47, 21]} a="orders">
          <Row y={0} a="fresh" name="Order 1042" />
          <Row y={5} a="shift" name="Order 1041" state="Packed" />
          <Row y={10} a="shift" name="Order 1040" state="Shipped" />
          <Row y={15} a="shift" name="Order 1039" state="Shipped" />
        </Box>

        <Box p={[15, 11, 47, 21]} a="stock" className="border border-line bg-subtle">
          {STOCK.map(([label, v], i) => (
            <div key={label}>
              <Txt p={[1.6, 2.4 + i * 4.6]} s={1.5}>{label}</Txt>
              <Box p={[9, 2.3 + i * 4.6, 25, 1.7]} className="bg-line">
                <Box p={[0, 0, 25 * v, 1.7]} a={i === 1 ? 'drop' : undefined} className={i === 1 ? 'bg-accent' : 'bg-muted/50'} style={{ transformOrigin: 'left' }} />
              </Box>
            </div>
          ))}
          <Txt p={[35, 7]} s={1.7} a="minus" className="font-semibold text-pink-500">−12</Txt>
          <Box p={[38.4, 6.2, 8, 3]} a="reorder" className={`bg-emerald-500/15 text-emerald-500 ${CENTER}`}><span style={{ fontSize: 'calc(var(--u) * 1.3)' }}>Reordered</span></Box>
        </Box>

        <Box p={[15, 11, 47, 21]} a="report" className="border border-line bg-subtle">
          <Box p={[1.6, 1.4, 6.6, 2.7]} r={2} className={`gap-[.4em] bg-emerald-500/15 text-emerald-500 ${CENTER}`}><span className="rounded-full bg-emerald-500" style={{ width: 'calc(var(--u) * .8)', height: 'calc(var(--u) * .8)' }} /><span style={{ fontSize: 'calc(var(--u) * 1.3)' }}>Live</span></Box>
          {BARS.map((h, i) => (
            <Box key={i} p={[3 + i * 5.3, 18.5 - h, 3.4, h]} r={0.6} a={`bar${i}`} className={i === 7 ? 'bg-accent' : 'bg-accent/30'} style={{ transformOrigin: 'bottom' }} />
          ))}
          <svg data-a="line" viewBox="0 0 47 21" className="absolute inset-0 size-full" fill="none" stroke="#06b6d4" strokeWidth=".45" strokeLinecap="round" strokeLinejoin="round">
            <polyline points={BARS.map((h, i) => `${4.7 + i * 5.3},${16.6 - h}`).join(' ')} />
          </svg>
        </Box>
      </Box>
    </Window>
    <Box p={[39.5, 0.6, 24, 4.4]} a="ready" className={`z-10 gap-[.5em] border border-accent/60 bg-surface shadow-xl shadow-accent/30 ${CENTER}`}>
      <Icon i={Sparkles} s={2} className="text-pink-500" /><span style={{ fontSize: 'calc(var(--u) * 1.5)' }}>AI: desks sell fastest</span>
    </Box>
    <Cursor a="cur" tapA="tap" />
    <Captions y={37.6} items={['Approve the order', 'Stock updates itself', 'AI analyses it live']} />
  </Stage>
);
