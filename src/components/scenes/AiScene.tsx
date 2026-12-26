import { Check, Database, FileText, Mail, Sparkles } from 'lucide-react';
import { Box, CENTER, Cursor, Icon, Stage, Txt, fadeLoop, pop, rise, swap, tap, type Tracks } from './stage';

// Story: ask in plain words, the AI reads the business data, answers, and acts on it.
const SOURCES = [Database, FileText, Mail];
const ROWS = [['Invoice 204', '12 days'], ['Invoice 198', '9 days'], ['Invoice 191', '4 days']];
const beam = (i: number): Tracks[string] => [0, 0.55].flatMap((d) => {
  const t = 1.8 + i * 0.12 + d;
  return [[t, { o: 0, x: 0, y: 0 }], [t + 0.08, { o: 1 }], [t + 0.45, { x: 9, y: (1 - i) * 9.5 }], [t + 0.5, { o: 0 }], [t + 0.51, { x: 0, y: 0 }]] as Tracks[string];
});

const TRACKS: Tracks = {
  scene: fadeLoop(8),
  ask: pop(0.4),
  typed: [[0.7, { clip: 0, e: 'steps(27)' }], [1.6, { clip: 100 }]],
  orb: [[1.7, { s: 1 }], [2, { s: 1.15 }], [2.3, { s: 1 }], [2.6, { s: 1.15 }], [2.9, { s: 1 }]],
  halo: [[1.8, { o: 0.5, s: 0.8 }], [2.9, { o: 0, s: 2 }]],
  ...Object.fromEntries(SOURCES.map((_, i) => [`b${i}`, beam(i)])),
  answer: pop(3),
  ...Object.fromEntries(ROWS.map((_, i) => [`r${i}`, rise(3.3 + i * 0.16)])),
  act: pop(4.1),
  ...swap('send', 'sent', 5.5),
  cur: [[4.4, { o: 0, x: 50, y: 37 }], [4.6, { o: 1 }], [5.3, { x: 38, y: 32.6 }], [5.42, { s: 0.8 }], [5.56, { s: 1 }], [6.2, {}], [6.5, { o: 0 }]],
  tap: tap(5.4),
};

export const AiScene = () => (
  <Stage w={54} h={38} seconds={8} poster={7} tracks={TRACKS}>
    <svg viewBox="0 0 54 38" className="absolute inset-0 size-full" fill="none" stroke="var(--line)" strokeWidth=".3" strokeDasharray=".8 .8">
      {[9.5, 19, 28.5].map((y) => <path key={y} d={`M4 ${y}L14 19`} />)}<path d="M14 19H20" />
    </svg>
    {SOURCES.map((I, i) => (
      <div key={i}>
        <Box p={[4, 9 + i * 9.5, 1.2, 1.2]} a={`b${i}`} className="bg-cyan-500" />
        <Box p={[0.5, 6.4 + i * 9.5, 6.4, 6.4]} r={1.6} className={`border border-line bg-surface text-muted ${CENTER}`}><Icon i={I} s={3} /></Box>
      </div>
    ))}
    <Box p={[10.5, 15.5, 7, 7]} r={4} a="halo" className="bg-accent" />
    <Box p={[10.5, 15.5, 7, 7]} r={4} a="orb" className={`bg-gradient-to-br from-accent via-pink-500 to-cyan-500 text-white shadow-lg shadow-accent/40 ${CENTER}`}><Icon i={Sparkles} s={3.6} /></Box>

    <Box p={[20, 0.5, 34, 37]} r={1.8} className="border border-line bg-surface shadow-xl shadow-accent/15">
      <Box p={[0, 0, 34, 36.6]} a="scene">
        <Box p={[7.5, 2, 24.5, 5]} r={2} a="ask" className="bg-accent text-accent-fg"><Txt p={[1.8, 1.7]} s={1.6} a="typed">Which invoices are overdue?</Txt></Box>
        <Box p={[2, 9, 27, 26]} r={2} a="answer" className="border border-line bg-subtle" style={{ transformOrigin: '0 20%' }}>
          <Txt p={[1.8, 1.9]} s={1.7} className="font-semibold">3 are overdue</Txt>
          {ROWS.map(([name, late], i) => (
            <Box key={name} p={[1.6, 5 + i * 4.8, 23.6, 4]} a={`r${i}`} className="border border-line bg-surface">
              <Txt p={[1.2, 1.1]} s={1.5}>{name}</Txt>
              <span className="absolute text-pink-500" style={{ right: 'calc(var(--u) * 1.2)', top: 'calc(var(--u) * 1.2)', fontSize: 'calc(var(--u) * 1.4)' }}>{late}</span>
            </Box>
          ))}
          <Box p={[1.6, 20, 23.6, 4.2]} r={2} a="act">
            <Box p={[0, 0, 23.6, 4.2]} r={2} a="send" className={`bg-accent text-accent-fg ${CENTER}`}><span style={{ fontSize: 'calc(var(--u) * 1.6)' }}>Send reminders</span></Box>
            <Box p={[0, 0, 23.6, 4.2]} r={2} a="sent" className={`bg-emerald-500 text-white ${CENTER}`}><Icon i={Check} s={2} /><span style={{ fontSize: 'calc(var(--u) * 1.6)' }}>Reminders sent</span></Box>
          </Box>
        </Box>
      </Box>
    </Box>
    <Cursor a="cur" tapA="tap" />
  </Stage>
);
