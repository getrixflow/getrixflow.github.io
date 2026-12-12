// Docs, changelog and integration pages. One block model renders both the HTML pages and their
// Markdown twins. Text may use `code` and [links](url). Facts come from the RixFlow README and git history.

export type Block =
  | { p: string }
  | { code: string; lang?: string }
  | { list: string[] }
  | { table: { head: string[]; rows: string[][] } };

export interface Section { id: string; h: string; blocks: Block[] }

export const docs = {
  title: 'RixFlow docs',
  description: 'How to install RixFlow in Claude Code, set up a team hub, connect Asana, Jira or Linear, and use the handover commands.',
  lede: 'Everything you need to install RixFlow, set up your team and hand work over between Claude Code sessions.',
  sections: [
    { id: 'how', h: 'How it works', blocks: [
      { p: "Each teammate runs Claude Code with the RixFlow plugin. Their sessions share a team hub: a private git repository your team owns, holding plain Markdown notes in `people/`, `inbox/` and `shared/`. RixFlow commits and syncs it for you (pull with rebase, then push, with bounded retries)." },
      { list: [
        "Each person writes only to their own folder. They may drop new messages into someone else's inbox but never edit them. A pre-commit check in the hub enforces this.",
        'Hooks brief Claude at the start of a session ("2 new requests from pm") and write a short session summary when a session ends.',
        'Your ticket tracker is read only: RixFlow reads Asana, Jira or Linear and never writes to it.',
      ] },
    ] },
    { id: 'install', h: 'Install', blocks: [
      { p: 'RixFlow is a paid plugin. Each seat comes with a license key and read access to the private RixFlow repository on GitHub: accept the invitation GitHub emails you, and make sure `git` can clone private GitHub repositories (`gh auth login`, an ssh key or a credential helper). For automatic background updates, also set `GITHUB_TOKEN` in your environment.' },
      { p: 'Register the marketplace in Claude Code, then install:' },
      { code: '/plugin marketplace add getrixflow/rixflow\n/plugin install rixflow-ui@rixflow' },
      { p: '`rixflow-ui` is the live interface (status line, a band above the prompt and the RixFlow pane). It makes no model calls, so it costs no tokens, and installing it also installs the `rixflow` core. For the core alone:' },
      { code: '/plugin install rixflow@rixflow' },
    ] },
    { id: 'setup', h: 'First-time setup', blocks: [
      { p: 'In Claude Code, run `/rixflow:setup`. It prints the exact setup command for your machine. Run that command in your own terminal: it opens a guided setup.' },
      { p: 'Setup starts with your license key, which is in your Polar purchase email and in the Polar customer portal. A key works on up to 3 machines; free a machine in the customer portal or with `license remove`. RixFlow checks the key with Polar about once a day and keeps working for 7 days without a connection.' },
      { p: 'On a fresh machine you choose to join a team or create one. Once the machine is set up, the same command opens a menu for changes. The hub URL must work without a password prompt (ssh-agent for ssh, a credential helper for https).' },
    ] },
    { id: 'join', h: 'Join a team', blocks: [
      { p: 'The wizard clones the team hub, asks for your name and projects folder, then connects your own ticket account: a personal access token for Asana, your login email plus an API token for Jira Cloud, a personal access token for self-hosted Jira, or a personal API key for Linear. Tokens are typed as masked input and stored in the system keychain, or in a file only you can read. The wizard then installs the hub pre-commit check.' },
    ] },
    { id: 'create', h: 'Create a team', blocks: [
      { p: 'The wizard connects your ticket system, asks for the team projects and teammates, and maps your tickets to those projects, statuses, sprints and urgency. It then creates the hub, pushes it to the private git repository you give it (or one it creates with the GitHub CLI), and prints what to share with teammates.' },
      { p: 'The hub must be private: setup refuses a repository anyone can read. Restricted tickets (Jira tickets with a security level) stay off the hub; their description and comments go to a private file on your machine.' },
    ] },
    { id: 'change', h: 'Change the setup', blocks: [
      { p: 'Run the setup command again on a set-up machine. The menu offers: add or remove a teammate, add a project, rename or move a project, redo the ticket mapping, reconnect your ticket account, or start over on this machine. Each change is one commit, synced like any other hub write.' },
    ] },
    { id: 'commands', h: 'Commands', blocks: [
      { table: { head: ['Command', 'What it does'], rows: [
        ['`/rixflow:plate`', 'Everything on your plate: tickets, inbox, paused work'],
        ['`/rixflow:start <ticket or plate number>`', 'Start a ticket with a handover brief'],
        ['`/rixflow:checkpoint [task]`', 'Pause the current task and save where you left off'],
        ['`/rixflow:resume <task> [from <person>]`', "Resume a task from its handover and checkpoint, or pick up a teammate's"],
        ['`/rixflow:handover <task> <person> [note]`', 'Hand a task to a teammate: pushes your work branch (after asking), saves a checkpoint and sends them a handover'],
        ['`/rixflow:wrapup [task]`', 'Finish the task and capture what the team should know'],
        ['`/rixflow:inbox [message]`', 'Show your inbox, or open one message'],
        ['`/rixflow:send <person> <task> [note]`', "Send a teammate's Claude a request about a task"],
        ['`/rixflow:ask [person] <question>`', 'Search the hub first, then ask a teammate'],
        ['`/rixflow:setup`', 'Show how to set up this machine'],
        ['`/rixflow-ui [refresh]`', 'Toggle the RixFlow pane, or refresh it now'],
      ] } },
      { p: 'With the pane focused, `c` checkpoints, `w` wraps up and `r` refreshes. The interface runs only in interactive terminal sessions.' },
    ] },
    { id: 'workflow', h: 'The workflow file', blocks: [
      { p: "The team's ticket mapping lives in the hub as `config/workflow.yml`, written by the setup wizard. For Jira:" },
      { lang: 'yaml', code: 'requires: 0.3.0\ntracker: { type: jira, url: https://acme.atlassian.net, flavor: cloud, projects: [WEB] }\nproject: { from: component, values: { Storefront: AC } }\nstatus: { field: null, todo: [To Do], in_progress: [In Progress], waiting: [Blocked], done: [Done] }\nsprints: { mode: jira-sprints, board: null }\nurgent: { field: Priority, values: [Highest] }' },
      { p: '`requires` is the lowest RixFlow version that understands the file; an older RixFlow skips the ticket features and says so.' },
    ] },
    { id: 'epics', h: 'Epics, subtasks and team steps', blocks: [
      { p: "When you start a subtask, the brief also carries its epic: the epic's description, its latest comments and all its subtasks (who has each, which are done). Starting the epic itself lists its subtasks. This works with Asana subtasks, Jira sub-tasks and, on Jira Cloud, an epic's child issues." },
      { p: 'Subtasks named for a team step get extra help. When the brief says `Step: Stage`, Claude works out what moving the work to stage needs and asks you to confirm before acting. By default the steps are recognized by the words `dev`, `stage` or `staging`, and `live`, `production` or `prod` in the subtask title. Set your own words in `workflow.yml`:' },
      { lang: 'yaml', code: 'steps: { dev: [build], stage: [uat, acceptance], live: [release] }' },
    ] },
    { id: 'autowork', h: 'Autowork', blocks: [
      { p: "With autowork, clicking Start on a ticket in the RixFlow pane starts the work: Claude reads the brief, opens the right project, uses the skills in your session and works through your team's own steps. It is off until a team sets it up." },
      { p: 'For the team, once: run the setup again and choose "Set up autowork". List your steps from ticket to live, write in a sentence or two how your team does each one, and choose whether Claude may do it `on its own`, `asks first` or `never`. Optionally name skills Claude must always use. The steps are saved in `workflow.yml`:' },
      { lang: 'yaml', code: 'autowork:\n  skills: [our-review]\n  steps:\n    - { name: Code, how: "Branch from main, write the change and tests, run npm test.", claude: on its own }\n    - { name: Stage, how: "Merge the PR into the staging branch; CI deploys it.", claude: asks first }\n    - { name: Live, how: "Tag a release; the ops team deploys.", claude: never }' },
      { p: 'A live step is always `never`. A hub with autowork needs RixFlow 1.5.0 or newer on every machine.' },
      { p: 'For each person: by default Claude shows a short plan first and waits for your OK. To have it start right away, run the `autowork set auto` command that `/rixflow:setup` prints, and add `--stop-after <step>` to stop earlier than the team allows. Auto applies to the steps you chose it for: if the team changes them, Claude shows a plan again.' },
      { p: 'Whatever the settings, Claude never deploys to live or production, never merges its own pull request, never touches secrets or `.env` files, never writes to your ticket tracker and never force-pushes. When it is unsure, it saves a checkpoint and asks. Claude Code permission prompts still apply.' },
    ] },
    { id: 'security', h: 'Security', blocks: [
      { list: [
        'Ticket access is read only by construction: the Asana and Jira clients can only send GET requests, and the Linear client can only send a fixed list of read-only queries.',
        'Tokens, keys and passwords are scrubbed out of everything written to the hub, and the hub pre-commit check refuses anything that slips through.',
        'The hub is a private git repository your team owns. RixFlow has no server; the only outside service it calls besides your tracker is Polar, to check the license key.',
      ] },
    ] },
    { id: 'updating', h: 'Updating', blocks: [
      { p: 'Setup offers to turn on automatic updates. With them on, Claude Code installs new RixFlow versions by itself shortly after a session starts. To turn them on yourself: run `/plugin`, open Marketplaces, choose `rixflow` and enable auto-update. After an update, the next session start and the band above the prompt say what is new.' },
      { p: 'To update by hand:' },
      { code: '/plugin marketplace update rixflow' },
      { p: 'This refreshes the marketplace and updates both plugins. Restart Claude Code afterwards.' },
    ] },
    { id: 'other-clients', h: 'Other MCP clients', blocks: [
      { p: 'The plugin format is Claude Code\'s own, but the RixFlow core is a plain command line tool plus a stdio MCP server, so other MCP clients such as OpenCode can use the hub. Add the server to `opencode.json` and set `RIXFLOW_DIR` (the hub clone) and `RIXFLOW_CONFIG_DIR` (this machine\'s config) yourself:' },
      { lang: 'json', code: '{ "mcp": { "hub": { "type": "local", "command": ["node", "plugin/dist/mcp.cjs"] } } }' },
    ] },
  ] satisfies Section[],
};

export const changelog = {
  title: 'Changelog',
  description: 'Every RixFlow release: new features and fixes for the Claude Code handover plugin.',
  releases: [
    { v: '1.5.1', date: '2026-12-12', items: [
      'Setup can turn on automatic updates, so Claude Code installs new RixFlow versions by itself.',
      'After an update, the next session start and the band above the prompt say what is new.',
    ] },
    { v: '1.5.0', date: '2026-12-12', items: [
      "Autowork: click Start on a ticket and Claude works through your team's own steps, each set to on its own, asks first or never. Live steps are always never.",
      'Each person chooses plan-first (the default) or auto, and can stop Claude earlier than the team allows.',
      'Fixed limits whatever the settings: no live deploys, no merging its own pull request, no secrets, no tracker writes, no force-push.',
      'Start in the pane runs the command straight away.',
    ] },
    { v: '1.4.1', date: '2026-12-12', items: ['The license message links to the new website, getrixflow.com.'] },
    { v: '1.4.0', date: '2026-12-11', items: [
      'Per-seat license keys through Polar. Setup asks for the key first; a key works on up to 3 machines.',
      'RixFlow checks the key about once a day and keeps working for 7 days without a connection.',
      'The repository moved to the getrixflow organization on GitHub.',
    ] },
    { v: '1.3.0', date: '2026-12-11', items: [
      'Linear as a ticket tracker: teams, cycles as sprints, priorities and labels, read only.',
      'More secret formats scrubbed before anything reaches the hub, including Atlassian, Slack, OpenAI, Stripe and Google keys, GitHub tokens, JWTs and private keys.',
      'The hub lock holds through slow network syncs, and network git operations time out.',
      'Commercial license from this version on.',
    ] },
    { v: '1.2.1', date: '2026-11-08', items: ['The band above the prompt keeps what other plugins draw there.'] },
    { v: '1.2.0', date: '2026-10-15', items: ['Hand a task to a teammate with `/rixflow:handover`: it pushes your work branch, saves a checkpoint and sends them a handover.'] },
    { v: '1.1.0', date: '2026-10-15', items: ['Starting a task brings its epic, the other subtasks and guidance for team steps such as stage and live.'] },
    { v: '1.0.0', date: '2026-10-15', items: [
      'First stable release: the plate, handovers and checkpoints, the team inbox, shared knowledge and the RixFlow pane.',
      'Asana and Jira (Cloud and self-hosted), read only, with a guided setup to join or create a team.',
    ] },
  ],
};

export interface Integration {
  slug: string;
  name: string;
  title: string;
  description: string;
  intro: string;
  connect: string;
  maps: string[];
  readonly: string;
}

export const integrations: Integration[] = [
  {
    slug: 'asana', name: 'Asana',
    title: 'Asana handovers in Claude Code',
    description: 'Use Asana tasks with Claude Code: RixFlow briefs Claude from your assigned Asana tasks and hands work over between teammates. Read only.',
    intro: "RixFlow reads the Asana tasks assigned to you, so `/rixflow:plate` lists them next to your inbox and paused work, and `/rixflow:start` gives Claude a brief built from the task, its subtasks and its latest comments.",
    connect: 'Each teammate connects with their own Asana personal access token during setup. The token is typed as masked input and kept in the system keychain or a file only you can read.',
    maps: [
      'Projects: from an Asana custom field or project, mapped to your team project codes and folders.',
      'Status and urgency: from your Asana status and priority fields, learned during setup.',
      'Subtasks: starting a subtask brings its parent task and the other subtasks with it.',
    ],
    readonly: 'RixFlow only sends GET requests to Asana. It cannot change a task, a comment or a field.',
  },
  {
    slug: 'jira', name: 'Jira',
    title: 'Jira handovers in Claude Code',
    description: 'Use Jira Cloud or self-hosted Jira with Claude Code: RixFlow briefs Claude from your Jira issues and sprint and hands work over between teammates. Read only.',
    intro: 'RixFlow reads your assigned Jira issues and the active sprint, so `/rixflow:plate` lists them and `/rixflow:start WEB-142` gives Claude a brief built from the issue, its epic, the other sub-tasks and the latest comments.',
    connect: 'Jira Cloud connects with your login email and an API token; self-hosted Jira with a personal access token. RixFlow remembers the Jira address each machine connected to and sends the token only there.',
    maps: [
      'Projects: from a component, label, custom field or Jira project, mapped to your team project codes and folders.',
      'Status, sprint and urgency: from your Jira workflow statuses, board sprints and priority.',
      'Restricted issues (with a security level) stay off the hub: only the key, title and your own notes are shared.',
    ],
    readonly: 'RixFlow only sends GET requests to Jira. It cannot transition an issue, comment or edit a field.',
  },
  {
    slug: 'linear', name: 'Linear',
    title: 'Linear handovers in Claude Code',
    description: 'Use Linear issues with Claude Code: RixFlow briefs Claude from your Linear issues and active cycle and hands work over between teammates. Read only.',
    intro: 'RixFlow reads your assigned Linear issues and the active cycle, so `/rixflow:plate` lists them and `/rixflow:start ENG-12` gives Claude a brief built from the issue, its parent, its sub-issues and the latest comments.',
    connect: 'Each teammate connects with their own Linear personal API key during setup, typed as masked input and stored in the system keychain or a file only you can read.',
    maps: [
      'Projects: by Linear team, Linear project or label, mapped to your team project codes and folders.',
      'Status: from your workflow states. Sprint: the active cycle. Urgency: Linear priority.',
      'Labels and the issue priority come along in the brief.',
    ],
    readonly: "Linear's API only takes POST requests, so RixFlow is read only a different way: it can send nothing but a fixed list of read-only queries written into its code, to one fixed address.",
  },
];
