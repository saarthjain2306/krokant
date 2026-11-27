export type CookieId =
  | 'sea-salt-choc'
  | 'uji-matcha'
  | 'brown-butter-pecan'
  | 'red-velvet-core'
  | 'pistachio-kunafa'
  | 'espresso-biscoff';

export interface HeroCookie {
  id: CookieId;
  name: string;
  depth: number;
  left: string;
  top: string;
  width: string;
  zIndex: number;
  baseRotate: number;
  floatDelay: number;
  image: string;
}

export interface CookieProduct {
  id: CookieId;
  category: string;
  name: string;
  weightTag: string;
  priceLabel: string;
  priceIdr: number;
  shortDesc: string;
  counterNote: string;
  image: string;
  accentHex: string;
}

export interface TinSlotPosition {
  left: string;
  top: string;
  width: string;
  rotate: number;
}

const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const TEAL_BG_TEXTURE = asset('images/teal-bg.webp');
export const COOKIE_WHOLE_IMG = asset('images/cookie-sea-salt-choc.png');
export const COOKIE_BROKEN_FULL_IMG = asset('images/cookie-broken-full.png');
export const COOKIE_BROKEN_TOP_IMG = asset('images/cookie-broken-top.png');
export const COOKIE_BROKEN_BOTTOM_IMG = asset('images/cookie-broken-bottom.png');

export const HERO_COOKIES: HeroCookie[] = [
  {
    id: 'espresso-biscoff',
    name: 'Espresso Biscoff Swirl',
    depth: 0.4,
    left: '-4%',
    top: '5%',
    width: '23%',
    zIndex: 1,
    baseRotate: 18,
    floatDelay: 0,
    image: asset('images/cookie-espresso-biscoff.png'),
  },
  {
    id: 'uji-matcha',
    name: 'Uji Matcha White Choc',
    depth: 0.55,
    left: '34%',
    top: '4%',
    width: '16%',
    zIndex: 1,
    baseRotate: -12,
    floatDelay: 0.4,
    image: asset('images/cookie-uji-matcha.png'),
  },
  {
    id: 'pistachio-kunafa',
    name: 'Pistachio Kunafa Crunch',
    depth: 0.48,
    left: '72%',
    top: '3%',
    width: '19%',
    zIndex: 1,
    baseRotate: 14,
    floatDelay: 0.8,
    image: asset('images/cookie-pistachio-kunafa.png'),
  },
  {
    id: 'sea-salt-choc',
    name: 'Sea Salt 72% Chunk',
    depth: 1.05,
    left: '4%',
    top: '46%',
    width: '26%',
    zIndex: 3,
    baseRotate: -14,
    floatDelay: 0.2,
    image: asset('images/cookie-sea-salt-choc.png'),
  },
  {
    id: 'red-velvet-core',
    name: 'Red Velvet Cream Core',
    depth: 1.2,
    left: '44%',
    top: '54%',
    width: '17%',
    zIndex: 3,
    baseRotate: 9,
    floatDelay: 0.6,
    image: asset('images/cookie-red-velvet-core.png'),
  },
  {
    id: 'brown-butter-pecan',
    name: 'Brown Butter Pecan',
    depth: 0.92,
    left: '73%',
    top: '42%',
    width: '25%',
    zIndex: 3,
    baseRotate: -8,
    floatDelay: 1.0,
    image: asset('images/cookie-brown-butter-pecan.png'),
  },
];

export const COOKIE_PRODUCTS: CookieProduct[] = [
  {
    id: 'sea-salt-choc',
    category: 'SIGNATURE CHUNK',
    name: 'Sea Salt 72% Chunk',
    weightTag: '145g · Molten Core',
    priceLabel: 'Rp 38.000',
    priceIdr: 38000,
    shortDesc: '72% dark cacao pools and Maldon flakes.',
    counterNote:
      'Browned Lembang butter dough folded with hand-chopped 72% cacao shards and crisp Maldon sea salt.',
    image: asset('images/cookie-sea-salt-choc.png'),
    accentHex: '#8FE3C8',
  },
  {
    id: 'uji-matcha',
    category: 'CEREMONIAL TEA',
    name: 'Uji Matcha White Choc',
    weightTag: '140g · Crisp Rim',
    priceLabel: 'Rp 42.000',
    priceIdr: 42000,
    shortDesc: 'First-harvest Uji matcha with ivory chunks.',
    counterNote:
      'Vibrant Kyoto matcha crumb studded with caramelized Belgian white chocolate and a delicate grassy finish.',
    image: asset('images/cookie-uji-matcha.png'),
    accentHex: '#7AD4BA',
  },
  {
    id: 'brown-butter-pecan',
    category: 'CARAMEL NUT',
    name: 'Brown Butter Pecan',
    weightTag: '150g · Gooey Toffee',
    priceLabel: 'Rp 44.000',
    priceIdr: 44000,
    shortDesc: 'Toasted pecan halves & amber butterscotch.',
    counterNote:
      'Slow-toasted pecan halves nestled in nutty browned butter dough with bubbling house butterscotch.',
    image: asset('images/cookie-brown-butter-pecan.png'),
    accentHex: '#E9A94B',
  },
  {
    id: 'red-velvet-core',
    category: 'STUFFED EDITION',
    name: 'Red Velvet Cream Core',
    weightTag: '155g · Stuffed',
    priceLabel: 'Rp 45.000',
    priceIdr: 45000,
    shortDesc: 'Velvet cocoa crumb with whipped vanilla core.',
    counterNote:
      'Deep natural cocoa crimson dough baked around a chilled tangy mascarpone cream cheese truffle.',
    image: asset('images/cookie-red-velvet-core.png'),
    accentHex: '#8FE3C8',
  },
  {
    id: 'pistachio-kunafa',
    category: 'LIMITED BATCH',
    name: 'Pistachio Kunafa Crunch',
    weightTag: '160g · Crispy Core',
    priceLabel: 'Rp 49.000',
    priceIdr: 49000,
    shortDesc: 'Roasted Bronte pistachio & toasted kataifi.',
    counterNote:
      'Crunchy butter-toasted kataifi pastry blended into roasted green pistachio praline inside dark dough.',
    image: asset('images/cookie-pistachio-kunafa.png'),
    accentHex: '#B5E0D2',
  },
  {
    id: 'espresso-biscoff',
    category: 'DARK ROAST',
    name: 'Espresso Biscoff Swirl',
    weightTag: '145g · Spiced Crust',
    priceLabel: 'Rp 40.000',
    priceIdr: 40000,
    shortDesc: 'Double-shot ristretto & caramelized speculoos.',
    counterNote:
      'Bandung Arabica espresso fold swirled with spiced caramelized biscuit butter and crisp cinnamon edge.',
    image: asset('images/cookie-espresso-biscoff.png'),
    accentHex: '#E9A94B',
  },
];

export const TIN_SLOT_LAYOUTS: Record<1 | 2 | 3 | 4, TinSlotPosition[]> = {
  1: [{ left: '34%', top: '26%', width: '32%', rotate: -6 }],
  2: [
    { left: '21%', top: '27%', width: '29%', rotate: -8 },
    { left: '50%', top: '27%', width: '29%', rotate: 7 },
  ],
  3: [
    { left: '14%', top: '29%', width: '26%', rotate: -9 },
    { left: '37%', top: '24%', width: '26%', rotate: 5 },
    { left: '60%', top: '29%', width: '26%', rotate: -4 },
  ],
  4: [
    { left: '12%', top: '28%', width: '23%', rotate: -8 },
    { left: '31%', top: '24%', width: '23%', rotate: 6 },
    { left: '49%', top: '29%', width: '23%', rotate: -5 },
    { left: '66%', top: '25%', width: '23%', rotate: 8 },
  ],
};

export const TICKER_ITEMS = [
  '175°C DECK OVEN PULLS',
  '72% SINGLE-ORIGIN CACAO',
  '48-HOUR COLD DOUGH REST',
  'UJI CEREMONIAL MATCHA',
  'BROWN BUTTER PECAN',
  'PISTACHIO KUNAFA CRUNCH',
  'TEAL GIFT TINS DAILY',
];

export const BREAK_LAB_SPECS = [
  {
    tag: '01 · CRUST',
    title: '18-Min Edge Caramelisation',
    desc: 'Baked hot at 190°C for the first 6 minutes so the outer rim sets into a crisp snap.',
  },
  {
    tag: '02 · STRETCH',
    title: '72% Single-Origin Dark Cacao',
    desc: 'Hand-chopped irregular chocolate blocks create thick molten ribbons that pull when snapped.',
  },
  {
    tag: '03 · FINISH',
    title: 'Flaky Maldon & Brown Butter',
    desc: 'Nutty cultured butter browned slowly over copper flame, crowned with sea salt crystals.',
  },
];

export const BAKEHOUSE_REELS = [
  {
    id: 'reel-rack-pull',
    title: 'The 08:00 Rack Pull',
    duration: '0:08',
    caption: 'Twelve trays pulled steaming onto brushed teal steel.',
    poster: asset('images/editorial-oven-pull.png'),
    videoUrl: asset('videos/rack-pull.mp4'),
    accent: '#8FE3C8',
  },
  {
    id: 'reel-molten-break',
    title: '72% Molten Snap',
    duration: '0:06',
    caption: 'Slow-motion crack revealing the warm cacao ribbons inside.',
    poster: asset('images/editorial-tin-box.png'),
    videoUrl: asset('videos/molten-break.mp4'),
    accent: '#E9A94B',
  },
  {
    id: 'reel-figma-tin',
    title: 'Warm Teal Cookie Tins',
    duration: '0:05',
    caption: 'Figma-authored motion reel exported natively as 1080p MP4.',
    poster: asset('images/editorial-tin-box.png'),
    videoUrl: asset('videos/figma-motion-reel.mp4'),
    accent: '#B5E0D2',
  },
];

export const CRAFT_TEMPS_DATA = {
  title: 'Three temperatures for one snap',
  heroImage: asset('images/editorial-dough-craft.png'),
  heroAlt: 'Baker scooping brown-butter chocolate chunk cookie dough on teal marble',
  steps: [
    {
      badge: 'Stage 01 · 4°C',
      title: 'Cold hydrate 48h',
      body: 'Browned butter dough rests chilled for two full days so flour hydrates completely and caramel notes deepen.',
    },
    {
      badge: 'Stage 02 · -18°C',
      title: 'Frozen core shock',
      body: '145g dough pucks enter the oven ice-cold so the edges bake crisp long before the molten chocolate core sets.',
    },
    {
      badge: 'Stage 03 · 190°C',
      title: 'Deck blast & rest',
      body: 'Pulled at 11 minutes with soft trembling centers, then rested on cold stone for the signature jagged snap.',
    },
  ],
  sourcing: [
    {
      image: asset('images/editorial-oven-pull.png'),
      alt: 'Warm cookies cooling on brushed teal steel tray',
      title: 'Single-estate cacao & Uji tea',
      body: '72% cacao couverture from West Java paired with stone-ground first-harvest matcha shipped cold from Uji.',
    },
    {
      image: asset('images/editorial-tin-box.png'),
      alt: 'Open matte teal metal tin box filled with cookies',
      title: 'Embossed teal keepsake tins',
      body: 'Every pre-order tin locks in aroma with parchment seals and doubles as a refillable kitchen tin.',
    },
  ],
};

export const REVIEWS_DATA = {
  title: 'Snapped clean around town',
  score: '4.9',
  scoreLabel: 'from 1,890 cookie lovers',
  featured: {
    quote:
      '“You snap the Sea Salt 72% open while it is still warm and the chocolate literally ribbons between your hands.”',
    author: 'Nadia Kusuma',
    item: 'Sea Salt 72% Chunk',
  },
  cards: [
    {
      quote:
        '“The matte teal cookie tin survived a two-hour train ride and still smelled like brown butter when we popped the lid.”',
      author: 'Raka Pratama',
      item: '8-Piece Teal Tin',
    },
    {
      quote:
        '“Uji Matcha White Choc is bitter-sweet perfection—zero artificial neon taste, just crisp caramelized edges.”',
      author: 'Sienna Tan',
      item: 'Uji Matcha White Choc',
    },
    {
      quote:
        '“Pistachio Kunafa actually crunches inside a fudgy dark dough. Easily our studio Friday ritual now.”',
      author: 'Bram Wijaya',
      item: 'Pistachio Kunafa Crunch',
    },
    {
      quote:
        '“Sent three catering tins to a product launch in Dago and watched forty cookies vanish in eleven minutes.”',
      author: 'Claire Vermeer',
      item: 'Studio Cookie Spread',
    },
  ],
};

export const CATERING_COOKIES = {
  bannerImage: asset('images/editorial-catering-stack.png'),
  bannerAlt: 'Matte teal cookie gift boxes stacked with iced matcha lattes',
  title: 'Teal tins for launches or late nights',
  lead: 'Studios, weddings, boutique hotels and creative offices wake up—or stay up—with warm Krokant tins.',
  ctaLabel: 'Book a cookie spread',
  tiers: [
    {
      title: 'Studio Quartet',
      price: 'Rp 165k',
      sub: '4 thick cookies · Matte teal mini tin',
      note: 'Mixed house favorites packed warm with parchment dividers.',
    },
    {
      title: 'Launch Stack',
      price: 'Rp 620k',
      sub: '16 cookies · 2 embossed teal tins',
      note: 'All six flavors plus custom wax-sealed ribbon notes for teams.',
    },
    {
      title: 'Event Cookie Bar',
      price: 'Ask us',
      sub: '40 to 250 cookies · Live warming rack',
      note: 'Custom flavors, branded sleeves and scheduled evening drops across Bandung.',
    },
  ],
};

export const COOKIE_GALLERY = [
  {
    span: 2 as const,
    aspect: '16 / 8.2',
    image: asset('images/editorial-oven-pull.png'),
    caption: '08:04, steaming off the brushed teal cooling rack',
  },
  {
    span: 1 as const,
    aspect: '4 / 4.2',
    image: asset('images/editorial-tin-box.png'),
    caption: 'The refillable matte teal tin',
  },
  {
    span: 1 as const,
    aspect: '4 / 4.2',
    image: asset('images/editorial-dough-craft.png'),
    caption: '48-hour cold-rested dough scoops',
  },
  {
    span: 1 as const,
    aspect: '4 / 4.2',
    image: asset('images/cookie-sea-salt-choc.png'),
    caption: 'Maldon crystals on warm 72% cacao',
  },
  {
    span: 1 as const,
    aspect: '4 / 4.2',
    image: asset('images/cookie-pistachio-kunafa.png'),
    caption: 'Toasted kataifi & Bronte pistachio',
  },
  {
    span: 2 as const,
    aspect: '16 / 8.2',
    image: asset('images/editorial-catering-stack.png'),
    caption: 'Afternoon matcha & teal box drops',
  },
];

export function formatIdr(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}
