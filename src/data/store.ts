/**
 * Every app under /applications/, in the order of the front page (the first one is the big tile).
 * New app: add it here, its pictures in public/images/apps/store/ (icon-, back- and screenshots), its colour in
 * global.css (`[data-app]`), its saved numbers in github.ts, and its line in `appMenu` (site.ts).
 */
import { rrRoulette } from './apps';
import type { AppIcon } from './app-icons';

export interface Shot { src: string; alt: string; caption: string; width: number; height: number }
/** Where an app runs, in the order the logos are shown. */
export type System = 'windows' | 'apple' | 'linux';
const everywhere: System[] = ['windows', 'apple', 'linux'];

export interface StoreApp {
  slug: string; repo: string; name: string; tag?: string;
  line: string; about: string; /** The Description section: what it does, from start to end. */ story: string; seoTitle: string; description: string;
  category: string; platform: string; madeWith: string; systems: System[]; tools: [AppIcon, string][]; license?: string; version?: string;
  download: { label: string; href: string; note: string };
  shots: Shot[];
  /** Short names of what it can do, shown as tags next to the story. */
  features: string[];
  faqs?: { q: string; a: string }[];
}

const dir = '/images/apps/store';
export const github = (repo: string) => `https://github.com/sanfor2004/${repo}`;
const code = (repo: string) => `${github(repo)}/archive/refs/heads/main.zip`;
export const iconOf = (slug: string) => `${dir}/icon-${slug}.webp`;
export const backOf = (slug: string) => `${dir}/back-${slug}.webp`;

export const storeApps: StoreApp[] = [
  {
    slug: 'rr-roulette', repo: 'RR_Roulette_Community', name: rrRoulette.name, tag: rrRoulette.edition,
    line: 'See the real odds before you bet.',
    about: 'A free guide for the roulette in the game ROB RUN. It reads the table from your screen, saves every spin and shows the real odds of each bet.',
    story: 'RR Roulette sits next to the game and looks at the roulette table, the same way you do. Every time the ball stops, it reads the winning number and your chips from the screen and saves them. Then it shows how often each color and number came up, the true chance of every bet, and how much to bet with the chips you have. It can mark its picks on the table, tell you when to stop, and test a betting plan in a simulator first. It can never know the next number, because roulette is luck.',
    seoTitle: 'Sanfor RR Roulette: Free ROB RUN Roulette Guide',
    description: 'A free Windows app for the roulette in ROB RUN. It reads the table from your screen, saves every spin and shows the real odds of each bet.',
    category: 'Game guide', platform: 'Windows', madeWith: 'Python, OpenCV', systems: ['windows'], tools: [['python', 'Python'], ['opencv', 'OpenCV']], license: 'MIT', version: rrRoulette.version,
    download: { label: 'Download for Windows', href: rrRoulette.download, note: 'Free, about 71 MB. No Python and no account.' },
    shots: [
      { src: '/images/apps/rr-roulette.webp', width: 800, height: 500, caption: 'The app over the game', alt: 'The app window over the roulette table of the game, with the picks marked' },
      { src: '/images/apps/rr-roulette-window.webp', width: 620, height: 246, caption: 'Last numbers, odds and your chips', alt: rrRoulette.parts[0].image.alt },
      { src: '/images/apps/rr-roulette-table.webp', width: 1260, height: 640, caption: 'Rings mark the picks on the table', alt: rrRoulette.parts[1].image.alt },
    ],
    features: ['Reads the table', 'Real odds', 'Marks the picks', 'Bet planner', 'Simulator', '7 languages'],
    faqs: rrRoulette.faqs,
  },
  {
    slug: '360vision', repo: '360vision', name: '360Vision',
    line: 'Turn 360° photos into a tour people can walk through.',
    about: 'A studio for property tours. Link the rooms with hotspots, add a floor plan, and let visitors look around. It runs on your own computer, with no account.',
    story: '360Vision turns normal 360° photos into a place people can visit from their browser. You open the studio, add a photo for each room, and put points inside the photos that lead to the next room, show a note or play a video. Add the floor plan, and visitors always know where they are. When you finish, you open the tour and walk through it, or let it play by itself. Everything is saved on your own computer.',
    seoTitle: '360Vision: Open Source 360° Property Tour Studio',
    description: 'An open source studio for 360° property tours. Link rooms with hotspots, add a floor plan and let visitors look around, all on your own computer.',
    category: 'Real estate', platform: 'Any computer with Node.js', madeWith: 'Next.js, Three.js', systems: everywhere, tools: [['next', 'Next.js'], ['three', 'Three.js']], license: 'MIT', version: '0.1',
    download: { label: 'Download the code', href: code('360vision'), note: 'Free. It needs Node.js 22 or newer.' },
    shots: [
      { src: `${dir}/360vision-studio.webp`, width: 1200, height: 750, caption: 'The studio, where you build a tour', alt: '360Vision studio: a living room with the settings and the floor plan on the right' },
      { src: `${dir}/360vision-viewer.webp`, width: 1200, height: 750, caption: 'What your visitors see', alt: '360Vision viewer: a living room with a floor plan and small pictures of the rooms' },
      { src: `${dir}/360vision-kitchen.webp`, width: 1200, height: 750, caption: 'Move between rooms on the plan', alt: '360Vision viewer: a kitchen, with its place marked on the floor plan' },
      { src: `${dir}/360vision-dashboard.webp`, width: 1200, height: 750, caption: 'All your tours in one place', alt: '360Vision dashboard: three saved tours' },
    ],
    features: ['Hotspots', 'Floor plans', 'Automatic tour', 'Saves by itself', 'No account'],
  },
  {
    slug: 'mint-woodland-pet', repo: 'mint-woodland-pet', name: 'Mint Woodland Pet',
    line: 'A small pixel-art friend for your Windows desktop.',
    about: 'It sits at the edge of your desktop. Pet it, drag it around and chat with it. It has eleven moods, works without internet, and needs no account.',
    story: 'Mint lives at the edge of your screen while you work. It breathes, looks around, gets hungry, falls asleep and changes its mood. When you pet it, it reacts, and sometimes it asks you how you are and waits for your answer. You can drag it anywhere, choose its size, turn its voice on, or ask it to be quiet. It only needs your computer: nothing goes to the internet.',
    seoTitle: 'Mint Woodland Pet: Pixel-Art Desktop Pet for Windows',
    description: 'An open source pixel-art pet for your Windows desktop. Pet it, drag it and chat with it. Eleven moods, no internet and no account, written in C++.',
    category: 'Desktop pet', platform: 'Windows', madeWith: 'C++', systems: ['windows'], tools: [['cpp', 'C++']], license: 'MIT (code)',
    download: { label: 'Download the code', href: code('mint-woodland-pet'), note: 'Free. There is no ready app file yet: you build it with Visual Studio.' },
    shots: [
      { src: `${dir}/mint-talk.webp`, width: 675, height: 435, caption: 'It asks, you answer', alt: 'The pet asks "Hi, how you doing?" with two answers to choose from' },
      { src: `${dir}/mint-moods.webp`, width: 960, height: 720, caption: 'All eleven moods', alt: 'Eleven drawings of the pet: idle, look, wave, happy, sad, angry, sleep, eat, drink, thirsty and thunder' },
      { src: `${dir}/mint-banner.webp`, width: 1200, height: 675, caption: 'Mint at home', alt: 'The pet in a sunny forest, next to its name' },
    ],
    features: ['Eleven moods', 'Small talks', 'Four sizes', 'Quiet mode', 'No internet'],
  },
  {
    slug: 'xgs', repo: 'XGS', name: 'XGS',
    line: 'Google dorks, from your terminal.',
    about: 'Google dorks are search commands that find pages normal searches miss. XGS runs them from your terminal, on normal and .onion sites, with a list of commands to learn from.',
    story: 'You type a search the way a security researcher does, for example for one type of file on one website, and XGS asks Google and gives you a clean list of addresses. It can do the same search for .onion sites. If you don\'t know the commands yet, the tool has its own small lesson with an example for each one. It is made for learning and for checking your own websites.',
    seoTitle: 'XGS: Google Dork Search Tool for the Terminal',
    description: 'An open Python tool that runs Google dorks from your terminal, on normal and .onion sites, with a built-in list of search commands to learn from.',
    category: 'Security', platform: 'Any computer with Python', madeWith: 'Python', systems: everywhere, tools: [['python', 'Python']], version: '2.0',
    download: { label: 'Download the code', href: code('XGS'), note: 'Free. It needs Python 3 and nothing else.' },
    shots: [
      { src: `${dir}/xgs-menu.webp`, width: 429, height: 251, caption: 'The menu', alt: 'XGS menu in a black terminal, with six options' },
      { src: `${dir}/xgs-search.webp`, width: 585, height: 491, caption: 'A normal search', alt: 'XGS search results, with the addresses hidden' },
      { src: `${dir}/xgs-onion.webp`, width: 703, height: 463, caption: 'A search on .onion sites', alt: 'XGS results from onion sites, with the addresses hidden' },
      { src: `${dir}/xgs-dorks.webp`, width: 557, height: 776, caption: 'The dorks you can learn', alt: 'A list of Google search commands such as filetype, inurl and site, each with an example' },
    ],
    features: ['Normal search', 'Onion search', 'Learn the commands', 'One small file'],
  },
  {
    slug: 'xcve', repo: 'XCVE', name: 'XCVE',
    line: 'Look up known security holes, fast.',
    about: 'Every known security hole has a CVE number. Type a number or a product name in your terminal, and XCVE asks the official CVE list for you.',
    story: 'When someone finds a security hole in a program, it gets a public CVE number. XCVE searches that public list for you. Type the number, or only the name of a program or device, and it shows every match with its number and a description of the problem. It is a fast way to check if something you use has a known hole, without leaving your terminal.',
    seoTitle: 'XCVE: Search the CVE List from Your Terminal',
    description: 'An open Python tool that searches the official CVE list from your terminal. Type a CVE number or a product name and read the details right there.',
    category: 'Security', platform: 'Any computer with Python', madeWith: 'Python', systems: everywhere, tools: [['python', 'Python']], version: '2.0',
    download: { label: 'Download the code', href: code('XCVE'), note: 'Free. It needs Python 3 and nothing else.' },
    shots: [
      { src: `${dir}/xcve-menu.webp`, width: 458, height: 229, caption: 'The menu', alt: 'XCVE menu in a black terminal, with four options' },
      { src: `${dir}/xcve-results.webp`, width: 465, height: 509, caption: 'The results of a search', alt: 'XCVE results: three CVE numbers, each with its description' },
    ],
    features: ['Search by number', 'Search by name', 'One small file'],
  },
];
