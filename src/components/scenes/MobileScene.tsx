import { Bell, Calendar, Camera, Check, CreditCard, Flower2, MapPin, Scissors, Sparkle } from 'lucide-react';
import type { ReactNode } from 'react';
import { Box, CENTER, Captions, Icon, Stage, Txt, captionTracks, pop, rise, swap, tap, u, type Tracks } from './stage';

// Story: the screens assemble, a booking takes three taps, the same app runs on both phones.
const TILES = [[Camera, 5, 7], [MapPin, 8, 23], [CreditCard, 52, 7], [Bell, 49, 23]] as const;
const SERVICES = [[Scissors, 'Haircut'], [Flower2, 'Massage'], [Sparkle, 'Facial']] as const;
const TIMES = ['9:00', '10:30', '1:00', '3:30'];

const TRACKS: Tracks = {
  ...Object.fromEntries(TILES.map((_, i) => [`t${i}`, pop(0.5 + i * 0.15, 5.6)])),
  main: [[0, { o: 0, y: 3 }], [0.4, { o: 1, y: 0 }], [5.7, { x: 0, r: 0 }], [6.4, { x: -11.5, r: -4 }], [8.6, {}], [9, { o: 0 }]],
  twin: [[5.6, { o: 0, x: 0, r: 0 }], [5.7, { o: 1 }], [6.4, { x: 11.5, r: 4 }], [8.6, {}], [9, { o: 0 }]],
  hello: rise(0.6),
  hero: [[0.7, { o: 0, x: -14 }], [1.3, { o: 1, x: 0 }]],
  ...Object.fromEntries(SERVICES.map((_, i) => [`s${i}`, [[1 + i * 0.18, { o: 0, x: i % 2 ? -14 : 14 }], [1.6 + i * 0.18, { o: 1, x: 0 }]]])),
  detail: [[3.1, { x: 19 }], [3.5, { x: 0 }]],
  picked: pop(4.15),
  ...swap('book', 'booked', 5),
  touch: [[2.3, { o: 0, x: 40, y: 32 }], [2.5, { o: 1 }], [2.95, { x: 32, y: 19 }], [3.05, { s: 0.7 }], [3.2, { s: 1 }], [3.6, {}], [4, { x: 36.2, y: 13 }], [4.1, { s: 0.7 }], [4.25, { s: 1 }], [4.4, {}], [4.8, { x: 32, y: 27.3 }], [4.9, { s: 0.7 }], [5.05, { s: 1 }], [5.3, {}], [5.5, { o: 0 }]],
  ring: tap(3, 4.05, 4.85),
  note: [[6.8, { o: 0, y: -5 }], [7.2, { o: 1, y: 0 }]],
  ...captionTracks([0.4, 2.5], [2.9, 5.4], [5.9, 8.5]),
};

const Phone = ({ a, children }: { a: string; children: ReactNode }) => (
  <Box p={[22.5, 1, 19, 38]} r={3} a={a} className="overflow-hidden border-2 border-line bg-surface shadow-2xl shadow-accent/30">
    {children}
    <Box p={[6.8, 1, 5, 0.9]} className="bg-line" />
  </Box>
);

/** The booking screen; `live` is the copy that reacts to the taps, the other is already booked. */
const Booking = ({ live }: { live?: boolean }) => (
  <Box p={[0, 0, 19, 38]} r={0} a={live ? 'detail' : undefined} className="bg-surface">
    <Txt p={[1.5, 4.2]} s={2.1} className="font-semibold">Haircut</Txt>
    <Txt p={[1.5, 7.3]} s={1.4} className="text-muted">Pick a time</Txt>
    {TIMES.map((t, i) => (
      <Box key={t} p={[1.5 + (i % 2) * 8.2, 10 + Math.floor(i / 2) * 4.8, 7.5, 4]} className={`border border-line bg-subtle ${CENTER}`}>
        <span style={{ fontSize: u(1.4) }}>{t}</span>
        {i === 1 && <Box p={[0, 0, 7.4, 3.9]} a={live ? 'picked' : undefined} className={`bg-accent text-accent-fg ${CENTER}`}><span style={{ fontSize: u(1.4) }}>{t}</span></Box>}
      </Box>
    ))}
    {live && <Box p={[1.5, 24, 15.7, 4.6]} r={3} a="book" className={`bg-accent text-accent-fg ${CENTER}`}><span style={{ fontSize: u(1.6) }}>Book</span></Box>}
    <Box p={[1.5, 24, 15.7, 4.6]} r={3} a={live ? 'booked' : undefined} className={`bg-emerald-500 text-white ${CENTER}`}><Icon i={Check} s={2} /><span style={{ fontSize: u(1.6) }}>Booked</span></Box>
    <Box p={[0.9, 2.5, 16.9, 6.8]} r={1.6} a="note" className="border border-line bg-subtle shadow-xl">
      <Box p={[1, 1.6, 3.4, 3.4]} className={`bg-pink-500 text-white ${CENTER}`}><Icon i={Bell} s={2} /></Box>
      <Txt p={[5.4, 1.7]} s={1.4} className="font-semibold">See you soon</Txt><Txt p={[5.4, 3.7]} s={1.2} className="text-muted">Haircut at 10:30</Txt>
    </Box>
  </Box>
);

export const MobileScene = () => (
  <Stage w={64} h={43} seconds={9} poster={8.2} tracks={TRACKS}>
    <Box p={[6, -2, 52, 44]} r={30} className="glow [--g:color-mix(in_srgb,var(--accent)_22%,transparent)]" />
    {TILES.map(([I, x, y], i) => (
      <Box key={i} p={[x, y, 7.5, 7.5]} r={2} a={`t${i}`} className={`border border-line bg-surface text-accent shadow-xl ${CENTER}`}><Icon i={I} s={3.6} /></Box>
    ))}
    <Phone a="twin"><Booking /></Phone>
    <Phone a="main">
      <Txt p={[1.5, 3.8]} s={1.7} a="hello" className="font-semibold">Good morning</Txt>
      <Box p={[1.5, 6.8, 15.7, 7.8]} r={1.4} a="hero" className="bg-linear-to-br from-accent to-pink-500 text-white">
        <Txt p={[1.4, 1.6]} s={1.6} className="font-semibold">Book a visit</Txt><Txt p={[1.4, 4.4]} s={1.3}>3 services</Txt>
        <Box p={[10.6, 2.2, 3.6, 3.6]}><Icon i={Calendar} s={3.6} /></Box>
      </Box>
      {SERVICES.map(([I, name], i) => (
        <Box key={name} p={[1.5, 15.8 + i * 5.2, 15.7, 4.5]} a={`s${i}`} className="border border-line bg-subtle">
          <Box p={[1.1, 1.1, 2.2, 2.2]}><Icon i={I} s={2.2} className="text-accent" /></Box><Txt p={[4.6, 1.5]} s={1.5}>{name}</Txt>
        </Box>
      ))}
      <Booking live />
    </Phone>
    <Box p={[-1.7, -1.7, 3.4, 3.4]} r={2} a="touch" className="z-20 border-2 border-white bg-accent/60 shadow-lg"><Box p={[-0.6, -0.6, 4.2, 4.2]} r={3} a="ring" className="border-2 border-accent" /></Box>
    <Captions y={37.6} items={['Screens come together', 'Booked in three taps', 'One app, Android and iPhone']} />
  </Stage>
);
