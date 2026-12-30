/** Facts for the pages under /applications/. A new release: change `version` and `date`, the links follow. */
const version = '0.1';
const repo = 'https://github.com/sanfor2004/RR_Roulette_Community';

export const rrRoulette = {
  name: 'Sanfor RR Roulette',
  edition: 'Community',
  version,
  date: '2026-12-30',
  download: `${repo}/releases/download/v${version}/Sanfor-RR-Roulette-Community-${version}-Windows.zip`,
  release: `${repo}/releases/tag/v${version}`,
  repo,
  guide: `${repo}/blob/main/docs/guide.md`,
  facts: [
    { k: 'Price', v: 'Free' },
    { k: 'Version', v: version },
    { k: 'Runs on', v: 'Windows' },
    { k: 'Languages', v: '7' },
  ],
  /** Picture on one side, what it does on the other. `fill`: the picture covers its whole side. */
  parts: [
    {
      title: 'It watches the table for you.',
      image: { src: '/images/apps/rr-roulette-window.webp', width: 620, height: 246, fill: false, alt: 'The app window: the last numbers, how often each colour came up, the picks for the next spin and your chips' },
      features: [
        { h: 'Reads the table', p: 'It takes the winning number and your chips from the screen, and saves every spin.' },
        { h: 'Shows the real odds', p: 'The true chance of every bet. No bet beats the house, and the app says so.' },
        { h: 'Speaks 7 languages', p: 'English, Arabic, French, German, Spanish, Portuguese and Russian.' },
      ],
    },
    {
      title: 'It helps you play with a plan.',
      image: { src: '/images/apps/rr-roulette-table.webp', width: 1260, height: 640, fill: true, alt: 'The roulette table of the game, with blue and red rings around the picks and the amount to bet on each' },
      features: [
        { h: 'Marks the picks', p: "Rings on the game's own table show where each pick is. This needs a 16:9 screen." },
        { h: 'Plans your bets', p: 'Bet sizes from your chips, with a loss limit and a win goal that tell you when to stop.' },
        { h: 'Tests ideas', p: 'A simulator plays plans like Martingale or Paroli, so you see what they really do.' },
      ],
    },
  ],
  steps: [
    { title: 'Download the zip', desc: 'It is one file, about 71 MB.' },
    { title: 'Unzip it', desc: 'Keep all the files together: the app needs them.' },
    { title: 'Open the app, then the roulette', desc: 'Windows may show a blue warning, because the app isn\'t signed. Press "More info", then "Run anyway".' },
  ],
  /** Shown on the page, in its FAQPage data and in /llms-full.txt. */
  faqs: [
    { q: 'Is Sanfor RR Roulette free?', a: 'Yes. The Community edition is free and open source under the MIT license.' },
    { q: 'Can it predict the next number?', a: 'No. Roulette is luck, and nobody can predict the next number. The app shows the real odds and helps you keep to a plan.' },
    { q: 'Can I get banned for using it?', a: "There is some risk. ROB RUN uses Easy Anti-Cheat, and there is no clear rule on screen readers. The app only takes pictures of the screen: it never clicks, types or touches the game's memory. You use it at your own risk." },
    { q: 'What do I need to run it?', a: 'A Windows PC. You do not need Python. Reading your chips and marking the table also need a 16:9 screen.' },
    { q: 'Why does Windows show a blue warning?', a: 'Because the app is not signed. Press "More info", then "Run anyway". Download it only from the GitHub releases page or from this site.' },
  ],
};
