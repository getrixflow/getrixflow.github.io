// Every visible string lives here. No invented facts: all features are real (see the RixFlow README).
// The names alex and sam are the two example teammates used in RixFlow's own docs and demo.

export const site = {
  name: 'RixFlow',
  role: 'Async handovers for Claude Code teams',
  url: 'https://getrixflow.com',
  description:
    "RixFlow is a Claude Code plugin for teams: pause a task, hand it over, and your teammate's Claude picks it up with the full context. Asana, Jira and Linear.",
  email: 'support@getrixflow.com',
  buy: 'https://buy.polar.sh/polar_cl_PVWlFJvUAOIw40AbvcfIxOLnsiLnUhmyS7q9V0DImFk',
  github: 'https://github.com/getrixflow',
};

export const hero = {
  title: "Your teammate's Claude picks up exactly where yours stopped.",
  lede:
    'RixFlow gives every Claude Code session on your team one shared memory: a private git repo you own. Pause tonight, and tomorrow the next person starts with everything you knew.',
};

// The launch film. It has no speech, so `story` is its text version.
export const film = {
  heading: 'Your agent hands it over.',
  cta: 'Watch the film',
  play: 'Play the film',
  length: '0:44',
  iso: 'PT44S',
  published: '2026-12-22',
  src: '/assets/film-handover.mp4',
  poster: '/assets/film-handover-poster.webp',
  storyLabel: 'Read what happens',
  story: [
    "Your Claude knows the whole task. Your teammate's Claude knows nothing.",
    'alex stops mid-task and types /rixflow:handover AB-214 sam. The agent writes the goal, what is done, the dead ends and the next step into one note.',
    "alex's agent hands the note to sam's agent through a git repo your team owns, from 17:42 to 09:10. One shared memory, so no context gets lost.",
    "sam types /rixflow:resume AB-214 from alex, and sam's agent carries on. The RixFlow pane shows the inbox, paused work and the sprint.",
    'The agent does the work: code on its own, stage asks first. You decide what goes live, and you get more time to think and relax.',
  ],
};

// The checkpoint is RixFlow's real note format: goal, done, decisions, dead ends, next.
export const note = {
  task: 'AB-214',
  title: 'Checkout times out on large carts',
  fields: [
    { key: 'phase', value: 'debug' },
    { key: 'goal', value: 'Find why carts over 40 items time out at payment' },
    { key: 'done', value: 'Reproduced locally; traced to the tax call in cart/totals.ts' },
    { key: 'decisions', value: 'Batch tax lookups instead of one request per line' },
    { key: 'dead ends', value: 'Raising the gateway timeout only hid the problem' },
    { key: 'next', value: 'Write the batch call, then rerun the 60-item cart test' },
  ],
  hash: '4f1c9e2',
};

export const chapters = [
  {
    id: 'pause',
    who: 'alex',
    time: '17:42',
    heading: 'Pause',
    text:
      'alex types /rixflow:checkpoint. Claude writes down the goal, what is done, what was decided, what failed and what comes next.',
  },
  {
    id: 'push',
    who: 'hub',
    time: '17:43',
    heading: 'Push',
    text:
      "The note is committed to your team's hub, a private git repo. Each person writes only to their own folder, so nothing collides.",
  },
  {
    id: 'resume',
    who: 'sam',
    time: '09:10',
    heading: 'Resume',
    text:
      "Next morning sam runs /rixflow:resume AB-214. sam's Claude reads the note and the ticket, and carries on from the next step.",
  },
];

// The plate: RixFlow's real numbered list of what is on your plate.
export const plate = [
  { name: 'Plate', text: 'Your tickets, inbox and paused work in one numbered list. Start any item by its number.' },
  { name: 'Handovers', text: 'Start a ticket with a brief, pause it with a checkpoint, hand it to someone else with one command.' },
  { name: 'Inbox', text: "Send a question or a request to a teammate's Claude. It reads it at the start of their next session." },
  { name: 'Shared knowledge', text: 'Decisions and how-tos, searchable per project, promoted from real sessions.' },
  { name: 'Autowork', text: "Click Start and Claude works through your team's own steps, as far as your team allows. It never ships to live on its own." },
  { name: 'RixFlow pane', text: 'A status line, a band above the prompt and a side pane, live, with no model calls and no tokens spent.' },
];

export const trackers = ['Asana', 'Jira Cloud', 'self-hosted Jira', 'Linear'];

export const safety = [
  'RixFlow only reads your tickets. It cannot change a status, a comment or a field in Asana, Jira or Linear.',
  'Tokens, keys and passwords are scrubbed out before anything is written to the shared repo, and a pre-commit check refuses anything that slips through.',
  'Your notes live in a private git repo your team owns. There is no RixFlow server in between.',
];

export const plans = [
  { id: 'month', name: 'Monthly', price: '9', per: 'per seat, per month', note: 'Starts with 14 days free. Cancel before the trial ends and you pay nothing.' },
  { id: 'year', name: 'Yearly', price: '90', per: 'per seat, per year', note: 'Also starts with 14 days free. Two months cheaper than paying monthly.' },
];

export const included = [
  'One seat is one person, with a license key for up to 3 machines',
  'Read access to the private RixFlow repository',
  'Every update while your plan is active',
  'Support by email',
];

export const setup = [
  { step: 'Start a trial', text: 'Pick a plan and the number of seats. Each seat holder gets a license key and a GitHub invitation to the RixFlow repository.' },
  { step: 'Install in Claude Code', cmd: '/plugin marketplace add getrixflow/rixflow\n/plugin install rixflow-ui@rixflow' },
  { step: 'Run the setup', text: 'It asks for your license key first. Then one person creates the team hub and everyone else joins it; the guided setup connects your ticket system and maps your projects.' },
];

export const faq = [
  { q: 'Do I need Claude Code?', a: 'Yes. RixFlow is a Claude Code plugin. Its core also runs as a plain MCP server, so other MCP clients can use the hub.' },
  { q: 'Where is my data?', a: "In a private git repo your team creates, on GitHub or any git host you already use. RixFlow never sends your notes anywhere else." },
  { q: 'What happens when I cancel?', a: 'The license key and repository access end with the plan, and RixFlow stops working on your machines. The hub and every note in it stay yours.' },
  { q: 'Does it need to be online?', a: 'It checks the license key with Polar about once a day and keeps working for 7 days without a connection.' },
];

// Terms page and its Markdown twin. Links use [text](url).
export const terms = {
  title: 'Terms, license and privacy',
  lede: 'The short version. The full license text ships with the plugin in its LICENSE file and is the one that applies.',
  sections: [
    { id: 't-seat', h: 'What a seat covers', p: [
      "One seat is one person. That person can install RixFlow on any number of their own machines and use it for their own work or their organization's internal work.",
      'You may change the code for your own internal use. You may not share it, resell it, give repository access to people outside your seats, or offer it as a hosted service.',
    ] },
    { id: 't-updates', h: 'License keys and cancelling', p: [
      'Each seat comes with a license key that works on up to 3 machines. RixFlow checks it with Polar about once a day and keeps working for 7 days without a connection. When a subscription or an unpaid trial ends, the key and the repository access end with it and RixFlow stops working. Your team hub and every note in it stay yours: they live in your own git repository.',
    ] },
    { id: 't-pay', h: 'Payment and trial', p: [
      'Payments, tax and invoices are handled by [Polar](https://polar.sh), the merchant of record. Every plan starts with a 14-day free trial; cancel before it ends and you are not charged. For billing questions, write to support.',
    ] },
    { id: 't-privacy', h: 'Privacy', p: [
      'This website sets no cookies and runs no analytics. RixFlow itself has no server: your notes, messages and settings stay in a git repository your team controls, and your ticket tokens stay on your own machine. The license check sends only your license key and, when a machine is first activated, its computer name to Polar, so you can tell your machines apart in the customer portal. Polar processes your payment details under its own privacy policy.',
    ] },
    { id: 't-warranty', h: 'No warranty', p: [
      'RixFlow is provided as it is, without warranty. Liability is limited to the amount you paid for your license.',
    ] },
    { id: 't-contact', h: 'Support', p: [
      `Questions, bugs and billing: [${site.email}](mailto:${site.email}).`,
    ] },
  ],
};
