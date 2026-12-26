import { Check, RefreshCw } from 'lucide-react';
import { Box, CENTER, Captions, Cursor, Icon, Stage, Txt, Window, captionTracks, fadeLoop, pop, rise, tap, type Tracks } from './stage';

// Story: you drag a task, a teammate moves theirs live, the phone shows the same board.
const COLS = ['To do', 'Doing', 'Done'];
const PHONE = [['API routes', 'Done', '#10b981'], ['Database', 'Done', '#10b981'], ['Login page', 'Doing', 'var(--accent)'], ['Search', 'To do', 'var(--muted)']];

const TRACKS: Tracks = {
  scene: fadeLoop(9),
  cam: [[5.6, { x: 0, y: 0, s: 1 }], [6.3, { x: -3, y: 0, s: 0.9 }], [8.7, {}], [9, { x: 0, s: 1 }]],
  login: [[1.2, { x: 0, y: 0 }], [1.35, { s: 1.05, r: 3 }], [2.2, { x: 20.4, y: 7.4 }], [2.4, { s: 1, r: 0 }], [4.3, {}], [4.7, { y: 0 }]],
  search: [[1.5, { y: 0 }], [1.9, { y: -7.4 }]],
  you: [[0.4, { o: 0, x: 26, y: 32 }], [0.7, { o: 1 }], [1.2, { x: 14, y: 14 }], [1.35, {}], [2.2, { x: 34.4, y: 21.4 }], [2.6, {}], [3.2, { x: 30, y: 31 }], [5.4, {}], [5.7, { o: 0 }]],
  youTap: tap(1.2),
  mate: [[2.6, { o: 0, x: 58, y: 34 }], [2.9, { o: 1 }], [3.4, { x: 36, y: 13.5 }], [3.55, {}], [4.4, { x: 56.4, y: 20.9 }], [5.4, {}], [5.7, { o: 0 }]],
  api: [[3.4, { x: 0, y: 0 }], [3.55, { s: 1.05, r: 3 }], [4.4, { x: 20.4, y: 7.4 }], [4.6, { s: 1, r: 0 }]],
  apiTick: pop(4.6),
  phone: [[5.7, { o: 0, y: 14 }], [6.4, { o: 1, y: 0 }], [8.6, {}], [8.9, { o: 0 }]],
  sync: [...pop(6.5, 8.6)],
  spin: [[6.5, { r: 0 }], [7.7, { r: 360 }]],
  ...Object.fromEntries(PHONE.map((_, i) => [`m${i}`, rise(6.5 + i * 0.16)])),
  ...captionTracks([0.4, 2.6], [3, 5.4], [5.9, 8.5]),
};

const Card = ({ p, a, title, color, tick }: { p: [number, number]; a?: string; title: string; color: string; tick?: boolean }) => (
  <Box p={[p[0], p[1], 16.6, 6.4]} a={a} className="z-10 border border-line bg-surface shadow-lg">
    <Box p={[1.3, 1.3, 4, 0.9]} style={{ background: color }} />
    <Txt p={[1.3, 3.4]} s={1.6}>{title}</Txt>
    {tick && <Box p={[12.8, 1.8, 2.6, 2.6]} r={2} a={a && `${a}Tick`} className={`bg-emerald-500 text-white ${CENTER}`}><Icon i={Check} s={1.7} /></Box>}
  </Box>
);

export const BoardScene = () => (
  <Stage w={64} h={43} seconds={9} poster={8.2} tracks={TRACKS}>
    <div data-a="cam" className="absolute inset-0">
      <Window w={64} h={39.5}>
        <Box p={[0, 3.6, 64, 36]} a="scene" r={0}>
          {COLS.map((c, i) => <Box key={c} p={[2.2 + i * 20.4, 2, 18.8, 30.5]} r={1.2} className="bg-subtle"><Txt p={[1.4, 1.6]} className="text-muted">{c}</Txt></Box>)}
          <Card p={[3.3, 14]} a="search" title="Search" color="#06b6d4" />
          <Card p={[44.1, 6.6]} title="Database" color="#10b981" tick />
          <Card p={[23.7, 6.6]} a="api" title="API routes" color="#ec4899" tick />
          <Card p={[3.3, 6.6]} a="login" title="Login page" color="var(--accent)" />
        </Box>
      </Window>
      <Cursor a="you" tapA="youTap" label="You" color="#6366f1" />
      <Cursor a="mate" label="Teammate" color="#db2777" />
    </div>

    <Box p={[45, 5, 18, 34]} r={2.8} a="phone" className="z-20 border-2 border-line bg-surface shadow-2xl shadow-accent/30">
      <Box p={[6.2, 1.1, 5.2, 0.9]} className="bg-line" />
      <Txt p={[1.6, 3.8]} s={1.8} className="font-semibold">My board</Txt>
      {PHONE.map(([title, state, color], i) => (
        <Box key={title} p={[1.3, 7.4 + i * 5.8, 15, 5]} a={`m${i}`} className="border border-line bg-subtle">
          <Box p={[1.1, 1.2, 0.5, 2.5]} style={{ background: color }} />
          <Txt p={[2.5, 1]} s={1.4}>{title}</Txt><Txt p={[2.5, 2.9]} s={1.2} className="text-muted">{state}</Txt>
        </Box>
      ))}
    </Box>
    <Box p={[42.4, 3, 5.4, 5.4]} r={3} a="sync" className={`z-30 bg-emerald-500 text-white shadow-lg ${CENTER}`}><span data-a="spin" className="flex"><Icon i={RefreshCw} s={2.8} /></span></Box>
    <Captions y={37.6} items={['Drag a task', 'Teammates see it live', 'In sync on every device']} />
  </Stage>
);
