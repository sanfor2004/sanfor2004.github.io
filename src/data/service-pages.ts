/**
 * Content for the individual service pages, rendered by /services/[slug].astro.
 * ERP has its own richer page (/services/erp/), so it is not listed here.
 */
export const servicePages: {
  slug: string;
  label: string;
  eyebrow: string;
  title: string;
  intro: string;
  includes: { h: string; p: string }[];
}[] = [
  {
    slug: 'backend',
    label: 'Backend & APIs',
    eyebrow: 'Services · Backend & APIs',
    title: 'Backend & APIs that stay fast under real traffic.',
    intro:
      'Laravel, Django and Node services built to handle real load — clean APIs, solid data models, and the boring reliability that keeps a product up.',
    includes: [
      { h: 'API design', p: 'Versioned, documented endpoints your front-end and partners can depend on.' },
      { h: 'Data modelling', p: 'PostgreSQL and MySQL schemas that stay sane as the product grows.' },
      { h: 'Performance', p: 'Caching, query tuning and background jobs so things stay fast under load.' },
      { h: 'Integrations', p: 'Third-party APIs, webhooks and services wired in cleanly.' },
    ],
  },
  {
    slug: 'automation',
    label: 'Automation',
    eyebrow: 'Services · Automation',
    title: 'Turn copy-paste work into pipelines that run themselves.',
    intro:
      'The spreadsheet shuffling and manual steps eating your week, rebuilt as automated workflows that run on a schedule and tell you when something breaks.',
    includes: [
      { h: 'Workflow automation', p: 'Multi-step processes turned into reliable, scheduled jobs.' },
      { h: 'Data pipelines', p: 'Pull, clean, transform and move data between your tools.' },
      { h: 'Reporting', p: 'Numbers gathered and delivered automatically, on time.' },
      { h: 'Alerting', p: 'You hear about failures before your customers do.' },
    ],
  },
  {
    slug: 'ai',
    label: 'AI integration',
    eyebrow: 'Services · AI integration',
    title: 'LLMs wired into real workflows — with guardrails, not demos.',
    intro:
      'AI features that actually ship: grounded in your data, with sensible limits, evaluation and fallbacks, so they help your users instead of guessing at them.',
    includes: [
      { h: 'RAG & retrieval', p: 'Answers grounded in your own documents and data.' },
      { h: 'Agents & tools', p: 'LLMs that take actions through your systems, safely.' },
      { h: 'Guardrails & evals', p: 'Limits, checks and testing so output stays trustworthy.' },
      { h: 'Cost control', p: 'Caching and model choice that keep the bill sane.' },
    ],
  },
  {
    slug: 'payments',
    label: 'Payments',
    eyebrow: 'Services · Payments',
    title: 'Checkout, subscriptions and payouts that reconcile to the cent.',
    intro:
      'Payment flows built right: Stripe and friends, subscriptions, webhooks and reconciliation, with the edge cases handled so the money always adds up.',
    includes: [
      { h: 'Checkout & billing', p: 'One-off and subscription payments that just work.' },
      { h: 'Webhooks', p: 'Reliable handling of payment events, retries included.' },
      { h: 'Reconciliation', p: 'Ledgers that match your processor, to the cent.' },
      { h: 'Payouts', p: 'Marketplace and multi-party payouts done correctly.' },
    ],
  },
  {
    slug: 'security',
    label: 'Application security',
    eyebrow: 'Services · Application security',
    title: 'Your app, checked by someone who also builds them.',
    intro:
      'I read your code the way an attacker would: logins, permissions, inputs, payments and AI features. You get each problem in plain words, with the fix.',
    includes: [
      { h: 'Code review', p: 'The risky parts first: who can log in, who can see what, and where the money moves.' },
      { h: 'Inputs & uploads', p: 'Forms, files and API calls that can carry an attack, checked and cleaned.' },
      { h: 'AI features', p: 'Limits on what a model can read and do, so a clever message can not take it over.' },
      { h: 'Packages & settings', p: 'Old libraries with known holes, open settings and secrets left in the code.' },
      { h: 'Fixes, not only a list', p: 'I write the fix as well, and a test so the problem does not come back.' },
      { h: 'Honest limits', p: 'A review finds a lot, never everything. You will know what was checked and what was not.' },
    ],
  },
];
