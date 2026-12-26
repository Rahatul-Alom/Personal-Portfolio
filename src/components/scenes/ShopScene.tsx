import { Backpack, Check, Headphones, Home, Package, Plus, ShoppingCart, Sparkles, Truck, Watch } from 'lucide-react';
import { Box, CENTER, Captions, Cursor, Icon, Stage, Txt, Window, captionTracks, delay, fadeLoop, pop, rise, tap, type Tracks } from './stage';

// Story: the AI chatbot suggests a product, it flies into the cart, checkout succeeds, the delivery is tracked.
const PRODUCTS = [
  { I: Headphones, name: 'Headphones', price: '$59', bg: 'from-cyan-500/30 to-accent/20' },
  { I: Watch, name: 'Watch', price: '$89', bg: 'from-accent/40 to-pink-500/30' },
  { I: Backpack, name: 'Backpack', price: '$45', bg: 'from-pink-500/30 to-cyan-500/20' },
];
const STEPS = [[Package, 'Packed'], [Truck, 'Shipped'], [Home, 'Delivered']] as const;
// Bursts upwards only, so it never lands on the "Order placed" text.
const CONFETTI = Array.from({ length: 12 }, (_, i) => { const a = Math.PI + (i / 11) * Math.PI; return [Math.cos(a) * 11, Math.sin(a) * 7]; });
const COLORS = ['#ec4899', '#06b6d4', 'var(--accent)', '#10b981'];

const TRACKS: Tracks = {
  scene: fadeLoop(11.6),
  p0: rise(0.2), p1: [...rise(0.32), [2.3, {}], [2.6, { y: -0.8 }], [4.7, {}], [5, { y: 0 }]], p2: rise(0.44),
  chat: pop(0.6, 2.9), ask: pop(1), tip: pop(1.8),
  ...captionTracks([0.4, 2.8], [3, 5.2], [5.6, 8], [8.5, 11.1]),
  ...delay(2.5, {
  cur: [[0.8, { o: 0, x: 50, y: 36 }], [1, { o: 1 }], [1.6, { x: 38.6, y: 33 }], [1.72, { s: 0.8 }], [1.86, { s: 1 }], [3.3, {}], [4, { x: 53, y: 31.8 }], [4.12, { s: 0.8 }], [4.26, { s: 1 }], [4.5, {}], [4.8, { o: 0 }]],
  tap: tap(1.7, 4.1),
  // x and y use different easings, which bends the path into an arc.
  flyX: [[1.8, { x: 0, e: 'linear' }], [2.6, { x: 27.5 }]],
  flyY: [[1.79, { o: 0, y: 0, s: 1 }], [1.8, { o: 1, e: 'cubic-bezier(.2,.7,.4,1)' }], [2.5, { y: -14.5, s: 0.35 }], [2.6, { o: 0 }]],
  badge: pop(2.5),
  cart: [[2.5, { s: 1 }], [2.65, { s: 1.25 }], [2.85, { s: 1 }]],
  drawer: [[2.9, { x: 25 }], [3.4, { x: 0 }], [4.8, {}], [5.1, { x: 25 }]],
  item: rise(3.3),
  dim: [[4.6, { o: 0 }], [4.9, { o: 1 }]],
  paid: pop(4.75),
  tick: pop(5),
  ...Object.fromEntries(CONFETTI.map(([x, y], i) => [`c${i}`, [[5, { o: 0, x: 0, y: 0, s: 0.4, e: 'cubic-bezier(.1,.8,.3,1)' }], [5.05, { o: 1 }], [5.8, { x, y, s: 1, r: 200 }], [6.1, { o: 0, y: y + 1 }]]])),
  route: rise(5.9),
  fill: [[6.2, { sx: 0 }], [7, { sx: 0.5 }], [7.25, {}], [8, { sx: 1 }]],
  s0: pop(6.1), s1: pop(6.9), s2: pop(7.9),
  }),
};

export const ShopScene = () => (
  <Stage w={64} h={43} seconds={11.6} poster={10.8} tracks={TRACKS}>
    <Window w={64} h={39.5}>
      <Box p={[0, 3.6, 64, 36]} a="scene" r={0}>
        <Txt p={[2.6, 1.8]} s={2} className="font-semibold">Store</Txt>
        <Box p={[14, 1.2, 30, 3]} r={2} className="border border-line bg-subtle" />
        <Box p={[58, 1.4, 2.6, 2.6]} a="cart"><Icon i={ShoppingCart} s={2.6} /></Box>
        <Box p={[60, 0.5, 2.2, 2.2]} r={2} a="badge" className={`bg-pink-500 text-white ${CENTER}`}><span style={{ fontSize: 'calc(var(--u) * 1.3)' }}>1</span></Box>

        {PRODUCTS.map(({ I, name, price, bg }, i) => (
          <Box key={name} p={[2.4 + i * 20, 6, 19, 25.5]} r={1.2} a={`p${i}`} className="border border-line bg-subtle">
            <Box p={[1, 1, 16.8, 15.5]} className={`bg-gradient-to-br ${bg} ${CENTER}`}><Icon i={I} s={7.5} /></Box>
            <Txt p={[1.4, 18.4]} s={1.6}>{name}</Txt>
            <Txt p={[1.4, 21.4]} s={1.8} className="font-semibold text-accent">{price}</Txt>
            <Box p={[13.6, 20.2, 3.8, 3.8]} r={2} className={`bg-accent text-accent-fg ${CENTER}`}><Icon i={Plus} s={2.2} /></Box>
          </Box>
        ))}

        <Box p={[41, 9, 21.5, 22]} r={1.6} a="chat" className="border border-accent/60 bg-surface shadow-2xl shadow-accent/30" style={{ transformOrigin: 'bottom right' }}>
          <Box p={[1.4, 1.3, 3.6, 3.6]} r={2} className={`bg-linear-to-br from-accent via-pink-500 to-cyan-500 text-white ${CENTER}`}><Icon i={Sparkles} s={2} /></Box>
          <Txt p={[6, 2.3]} s={1.6} className="font-semibold">AI chatbot</Txt>
          <Box p={[3.6, 7, 16.4, 4.4]} r={1.6} a="ask" className={`bg-accent text-accent-fg ${CENTER}`}><span style={{ fontSize: 'calc(var(--u) * 1.45)' }}>A gift under $100?</span></Box>
          <Box p={[1.4, 13, 14.5, 4.4]} r={1.6} a="tip" className={`border border-line bg-subtle ${CENTER}`}><span style={{ fontSize: 'calc(var(--u) * 1.45)' }}>Try the Watch</span></Box>
        </Box>

        <Box p={[27.5, 11, 9, 9]} a="flyX"><Box p={[0, 0, 9, 9]} r={2} a="flyY" className={`bg-accent text-accent-fg shadow-xl ${CENTER}`}><Icon i={Watch} s={6} /></Box></Box>

        <Box p={[40, 0, 24, 36]} r={0} a="drawer" className="border-l border-line bg-surface shadow-2xl">
          <Txt p={[2, 2.4]} s={2} className="font-semibold">Your cart</Txt>
          <Box p={[2, 7, 20, 7]} a="item" className="border border-line bg-subtle">
            <Box p={[1, 1, 4.8, 4.8]} className={`bg-accent/25 ${CENTER}`}><Icon i={Watch} s={3} /></Box>
            <Txt p={[7, 1.7]} s={1.6}>Watch</Txt><Txt p={[7, 4]} s={1.4} className="text-muted">Qty 1</Txt>
          </Box>
          <Txt p={[2, 20]} s={1.6} className="text-muted">Total</Txt><Txt p={[17.6, 19.8]} s={1.9} className="font-semibold">$89</Txt>
          <Box p={[2, 25, 20, 4.6]} r={3} className={`bg-accent text-accent-fg ${CENTER}`}><span style={{ fontSize: 'calc(var(--u) * 1.7)' }}>Check out</span></Box>
        </Box>

        <Box p={[0, 0, 64, 36]} r={0} a="dim" className="bg-bg/75" />
        <Box p={[12, 3, 40, 28]} r={1.8} a="paid" className="border border-line bg-surface shadow-2xl">
          {CONFETTI.map((_, i) => <Box key={i} p={[19.4, 6.4, 1.2, 1.2]} r={i % 2 ? 1 : 0.2} a={`c${i}`} style={{ background: COLORS[i % 4] }} />)}
          <Box p={[17, 3.5, 6, 6]} r={4} a="tick" className={`bg-emerald-500 text-white ${CENTER}`}><Icon i={Check} s={3.6} /></Box>
          <div className="absolute inset-x-0 text-center font-semibold" style={{ top: 'calc(var(--u) * 11.6)', fontSize: 'calc(var(--u) * 2.2)' }}>Order placed</div>
          <Box p={[0, 16, 40, 10]} a="route">
            <Box p={[7, 2.6, 26, 0.5]} className="bg-line"><Box p={[0, 0, 26, 0.5]} a="fill" className="bg-accent" style={{ transformOrigin: 'left' }} /></Box>
            {STEPS.map(([I, label], i) => (
              <Box key={label} p={[4.8 + i * 13, 0.6, 4.4, 4.4]} r={3} className={`border border-line bg-subtle text-muted ${CENTER}`}>
                <Icon i={I} s={2.3} />
                <Box p={[0, 0, 4.3, 4.3]} r={3} a={`s${i}`} className={`bg-accent text-accent-fg ${CENTER}`}><Icon i={I} s={2.3} /></Box>
                <span className="absolute left-1/2 -translate-x-1/2" style={{ top: 'calc(var(--u) * 5.6)', fontSize: 'calc(var(--u) * 1.4)' }}>{label}</span>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Window>
    <Cursor a="cur" tapA="tap" />
    <Captions y={37.6} items={['Ask the AI chatbot', 'Add to cart', 'Check out in one step', 'Follow the delivery']} />
  </Stage>
);
