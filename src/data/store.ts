/**
 * Every app under /applications/, in the order of the front page (the first one is the big tile).
 * New app: add it here, its pictures in public/images/apps/store/ (icon-, back- and screenshots), its colour in
 * global.css (`[data-app]`), its saved numbers in github.ts, and its line in `appMenu` (site.ts).
 */
import { rrRoulette } from './apps';

export interface Shot { src: string; alt: string; caption: string; width: number; height: number }
export interface StoreApp {
  slug: string; repo: string; name: string; tag?: string;
  line: string; about: string; seoTitle: string; description: string;
  category: string; platform: string; madeWith: string; license?: string; version?: string;
  download: { label: string; href: string; note: string };
  shots: Shot[];
  features: { h: string; p: string }[];
  steps: { title: string; desc: string }[];
  links?: { label: string; href: string }[];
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
    seoTitle: 'Sanfor RR Roulette: Free ROB RUN Roulette Guide',
    description: 'A free Windows app for the roulette in ROB RUN. It reads the table from your screen, saves every spin and shows the real odds of each bet.',
    category: 'Game guide', platform: 'Windows', madeWith: 'Python, OpenCV', license: 'MIT', version: rrRoulette.version,
    download: { label: 'Download for Windows', href: rrRoulette.download, note: 'Free, about 71 MB. No Python and no account.' },
    shots: [
      { src: '/images/apps/rr-roulette.webp', width: 800, height: 500, caption: 'The app over the game', alt: 'The app window over the roulette table of the game, with the picks marked' },
      { src: '/images/apps/rr-roulette-window.webp', width: 620, height: 246, caption: 'Last numbers, odds and your chips', alt: rrRoulette.parts[0].image.alt },
      { src: '/images/apps/rr-roulette-table.webp', width: 1260, height: 640, caption: 'Rings mark the picks on the table', alt: rrRoulette.parts[1].image.alt },
    ],
    features: rrRoulette.parts.flatMap((p) => p.features),
    steps: rrRoulette.steps,
    links: [{ label: 'Player guide', href: rrRoulette.guide }, { label: 'Release notes', href: rrRoulette.release }],
    faqs: rrRoulette.faqs,
  },
  {
    slug: '360vision', repo: '360vision', name: '360Vision',
    line: 'Turn 360° photos into a tour people can walk through.',
    about: 'A studio for property tours. Link the rooms with hotspots, add a floor plan, and let visitors look around. It runs on your own computer, with no account.',
    seoTitle: '360Vision: Open Source 360° Property Tour Studio',
    description: 'An open source studio for 360° property tours. Link rooms with hotspots, add a floor plan and let visitors look around, all on your own computer.',
    category: 'Real estate', platform: 'Any computer with Node.js', madeWith: 'Next.js, Three.js', license: 'MIT',
    download: { label: 'Download the code', href: code('360vision'), note: 'Free. It needs Node.js 22 or newer.' },
    shots: [
      { src: `${dir}/360vision-studio.webp`, width: 1200, height: 750, caption: 'The studio, where you build a tour', alt: '360Vision studio: a living room with the settings and the floor plan on the right' },
      { src: `${dir}/360vision-viewer.webp`, width: 1200, height: 750, caption: 'What your visitors see', alt: '360Vision viewer: a living room with a floor plan and small pictures of the rooms' },
      { src: `${dir}/360vision-kitchen.webp`, width: 1200, height: 750, caption: 'Move between rooms on the plan', alt: '360Vision viewer: a kitchen, with its place marked on the floor plan' },
      { src: `${dir}/360vision-dashboard.webp`, width: 1200, height: 750, caption: 'All your tours in one place', alt: '360Vision dashboard: three saved tours' },
    ],
    features: [
      { h: 'Hotspots', p: 'Put rooms, notes, links, pictures and video right inside the photo.' },
      { h: 'Floor plans', p: 'Add a plan with more than one floor. Visitors press a point to jump to that room.' },
      { h: 'Automatic tour', p: 'The viewer can walk through every room by itself.' },
      { h: 'Yours, on your computer', p: 'It saves while you work. Each tour is a simple file you can copy and back up.' },
    ],
    steps: [
      { title: 'Download and unzip the code', desc: 'You need Node.js 22 or newer on your computer.' },
      { title: 'Start it', desc: 'In the folder, run "npm install" and then "npm run dev".' },
      { title: 'Make your first tour', desc: 'Open localhost:3000/dashboard in your browser, press "New tour" and add your 360° photos.' },
    ],
    links: [{ label: 'How I built it', href: '/blog/360vision-nextjs-virtual-tour-studio/' }],
  },
  {
    slug: 'mint-woodland-pet', repo: 'mint-woodland-pet', name: 'Mint Woodland Pet',
    line: 'A small pixel-art friend for your Windows desktop.',
    about: 'It sits at the edge of your desktop. Pet it, drag it around and chat with it. It has eleven moods, works without internet, and needs no account.',
    seoTitle: 'Mint Woodland Pet: Pixel-Art Desktop Pet for Windows',
    description: 'An open source pixel-art pet for your Windows desktop. Pet it, drag it and chat with it. Eleven moods, no internet and no account, written in C++.',
    category: 'Desktop pet', platform: 'Windows', madeWith: 'C++', license: 'MIT (code)',
    download: { label: 'Download the code', href: code('mint-woodland-pet'), note: 'Free. There is no ready app file yet: you build it with Visual Studio.' },
    shots: [
      { src: `${dir}/mint-talk.webp`, width: 675, height: 435, caption: 'It asks, you answer', alt: 'The pet asks "Hi, how you doing?" with two answers to choose from' },
      { src: `${dir}/mint-moods.webp`, width: 960, height: 720, caption: 'All eleven moods', alt: 'Eleven drawings of the pet: idle, look, wave, happy, sad, angry, sleep, eat, drink, thirsty and thunder' },
      { src: `${dir}/mint-banner.webp`, width: 1200, height: 675, caption: 'Mint at home', alt: 'The pet in a sunny forest, next to its name' },
    ],
    features: [
      { h: 'Eleven moods', p: 'Happy, sleepy, hungry, angry and more, each with its own small animation.' },
      { h: 'Small talks', p: 'It asks you questions, and you choose one of two answers.' },
      { h: 'Never in your way', p: 'Drag it anywhere, move it to another screen, pick one of four sizes, or turn on quiet mode.' },
      { h: 'Private', p: 'No internet, no account and no microphone. It never looks at what you type.' },
    ],
    steps: [
      { title: 'Download and unzip the code', desc: 'You need Visual Studio 2022 with the C++ tools, and CMake.' },
      { title: 'Build it', desc: 'The README on GitHub has the two commands to copy.' },
      { title: 'Open MintWoodlandPet.exe', desc: 'It is in the build\\Release folder. Keep its data and assets folders next to it.' },
    ],
    links: [{ label: 'How I made the pet', href: '/blog/ai-reference-review-loops-mint-woodland-pet/' }],
  },
  {
    slug: 'xgs', repo: 'XGS', name: 'XGS',
    line: 'Google dorks, from your terminal.',
    about: 'Google dorks are search commands that find pages normal searches miss. XGS runs them from your terminal, on normal and .onion sites, with a list of commands to learn from.',
    seoTitle: 'XGS: Google Dork Search Tool for the Terminal',
    description: 'An open Python tool that runs Google dorks from your terminal, on normal and .onion sites, with a built-in list of search commands to learn from.',
    category: 'Security', platform: 'Any computer with Python', madeWith: 'Python',
    download: { label: 'Download the code', href: code('XGS'), note: 'Free. It needs Python 3 and nothing else.' },
    shots: [
      { src: `${dir}/xgs-menu.webp`, width: 429, height: 251, caption: 'The menu', alt: 'XGS menu in a black terminal, with six options' },
      { src: `${dir}/xgs-search.webp`, width: 585, height: 491, caption: 'A normal search', alt: 'XGS search results, with the addresses hidden' },
      { src: `${dir}/xgs-onion.webp`, width: 703, height: 463, caption: 'A search on .onion sites', alt: 'XGS results from onion sites, with the addresses hidden' },
      { src: `${dir}/xgs-dorks.webp`, width: 557, height: 776, caption: 'The dorks you can learn', alt: 'A list of Google search commands such as filetype, inurl and site, each with an example' },
    ],
    features: [
      { h: 'Normal search', p: 'Type a dork and a page number, and get a clean list of addresses.' },
      { h: 'Onion search', p: 'The same dork, only on .onion sites that Google can see.' },
      { h: 'Learn the commands', p: 'A list inside the tool explains filetype, inurl, intitle, site and more, with examples.' },
      { h: 'One small file', p: 'Nothing to install: one Python file, easy to read and change.' },
    ],
    steps: [
      { title: 'Download and unzip the code', desc: 'You need Python 3 on your computer.' },
      { title: 'Run it', desc: 'In the folder, run "python XGS.py".' },
      { title: 'Choose a search', desc: 'N is a normal search, D is for onion sites, and L shows the commands. Use it only on sites you are allowed to test.' },
    ],
  },
  {
    slug: 'xcve', repo: 'XCVE', name: 'XCVE',
    line: 'Look up known security holes, fast.',
    about: 'Every known security hole has a CVE number. Type a number or a product name in your terminal, and XCVE asks the official CVE list for you.',
    seoTitle: 'XCVE: Search the CVE List from Your Terminal',
    description: 'An open Python tool that searches the official CVE list from your terminal. Type a CVE number or a product name and read the details right there.',
    category: 'Security', platform: 'Any computer with Python', madeWith: 'Python',
    download: { label: 'Download the code', href: code('XCVE'), note: 'Free. It needs Python 3 and nothing else.' },
    shots: [
      { src: `${dir}/xcve-menu.webp`, width: 458, height: 229, caption: 'The menu', alt: 'XCVE menu in a black terminal, with four options' },
      { src: `${dir}/xcve-results.webp`, width: 465, height: 509, caption: 'The results of a search', alt: 'XCVE results: three CVE numbers, each with its description' },
    ],
    features: [
      { h: 'Search by number or name', p: 'Type a CVE number, or the name of a program or device.' },
      { h: 'Read it right there', p: 'Each result shows its CVE number and its description.' },
      { h: 'One small file', p: 'Nothing to install: one Python file, easy to read and change.' },
    ],
    steps: [
      { title: 'Download and unzip the code', desc: 'You need Python 3 on your computer.' },
      { title: 'Run it', desc: 'In the folder, run "python XCVE.py".' },
      { title: 'Press S and search', desc: 'Type a CVE number or a product name, then press Enter.' },
    ],
  },
];
