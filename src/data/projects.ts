export const projects = [
  {
    slug: 'portal-heist',
    title: 'Portal Heist',
    icon: 'game',
    category: 'Game design',
    cover: '/heist/title-screen.webp',
    summary: 'A first-person heist where magic lets you move stone without touching it. Play the solo Lost Temple demo on Windows.',
    intro: 'I wanted one spell to change how you see a room. Learn Mage Hand and suddenly that stone you walked past looks like a way into the vault.',
    tools: ['Unity 6', 'C#', 'URP', 'Solo Windows demo'],
    heading: 'The spell bar gave it away.',
    story: {
      situation: 'I opened the same scene in Unity and in the Windows demo. The spell bar looked different.',
      task: 'I needed to find out which interface the player actually saw and whether I could reproduce the demo from a clean checkout.',
      action: 'I traced both startup paths. A check in the editor skipped the code that creates the interface. I also found five models missing from version control, recovered them and rebuilt the demo.',
      result: 'The clean build’s asset data matched the demo. The next check is a full playthrough on Windows, using the same controls a player would.',
    },
  },
  {
    slug: 'aistudio',
    title: 'AI Studio',
    icon: 'studio',
    category: 'AI tools · Game production',
    cover: '/img/ai-studio.webp',
    summary: 'I built a desk where I can assign work to AI agents and review the code and art they bring back.',
    intro: 'Changing one prop can hold up the lighting, the level and the next playtest. I built AI Studio to see which AI agents can keep working and which ones need a decision from me.',
    tools: ['C#', '.NET', 'Blazor', 'SQLite', 'Claude Code', 'Codex'],
    heading: 'Which version did I approve?',
    story: {
      situation: 'With several AI agents changing code and art, a file could change again after I reviewed it.',
      task: 'I needed to let work continue in parallel and still know exactly what I’d signed off on.',
      action: 'I gave each coding task its own Git branch and folder. In the asset library I can turn a model, inspect an image or play a clip. I tied each approval to the version I reviewed.',
      result: 'If an agent changes the file, the new version needs a fresh decision. I can see which jobs are waiting on that decision while the others keep running.',
    },
  },
  {
    slug: 'deanas-work-desk',
    title: 'Deana’s Work Desk',
    client: 'King Travel Design',
    clientUrl: 'https://kingtraveldesign.com/',
    icon: 'plane',
    category: 'Travel & AI',
    cover: '/img/work-desk/cover.webp',
    summary: 'I built a trip planner for King Travel Design that helps Deana prepare for calls, compare hotels and draft proposals.',
    intro: 'I built a workspace for Deana King to plan luxury group trips. It tracks 12 stages from the first inquiry to the return home. Before a consultation, Deana can turn the group’s email into a one-page call brief with Claude.',
    tools: ['Product design', 'JavaScript', 'Claude', 'Custom skills'],
    heading: 'From the first call to a client proposal',
    story: {
      situation: 'After a client call, Deana could spend hours comparing hotels and putting together a proposal. A detail like step-free access could change the entire shortlist.',
      task: 'I wanted to cut the time Deana spent reworking her notes while keeping her in charge of every recommendation.',
      action: 'I kept the original inquiry with the trip and built Claude skills for individual tasks. Deana can pull requirements from her notes, draft questions for hotels and turn her selections into a slide deck.',
      result: 'Depending on the trip, the desk saves Deana minutes to hours per client conversation. She presented the first version to other travel advisors.',
    },
  },
  {
    slug: 'gw2',
    title: 'Guild Wars 2 Achievement Helper',
    icon: 'game',
    category: 'Games & AI',
    cover: '/img/gw2/today.webp',
    summary: 'An AI companion that knows what’s in my bank and what I’m one step away from finishing.',
    intro: 'When I sit down to play Guild Wars 2, I want to spend my time in the game. I built a helper that checks my characters, inventory, and achievements so I can decide what to chase tonight.',
    tools: ['.NET 10', 'Microsoft Agent Framework', 'Azure OpenAI', 'Azure AI Search', 'Blazor', 'SQLite'],
    heading: 'What can I finish tonight?',
    story: {
      situation: 'A guide could tell me what an achievement required. It couldn’t tell me which ingredients I already had scattered across my characters and bank.',
      task: 'I wanted a short list of goals I could finish in one sitting, based on my own account.',
      action: 'I indexed 8,357 achievements in Azure AI Search and combined keyword and semantic search. C# tools count materials and calculate progress. The model explains the results in the voice of a Priory scholar.',
      result: 'I can see what’s closest to done, check what’s missing and save a goal to pick up next time. My account key stays on the server.',
    },
  },
] as const;

export const deskShots = [
  {
    label: 'Trips', src: '/img/work-desk/trips.webp', compact: '/img/work-desk/trips-small.webp',
    alt: 'King Travel Design trip board with upcoming departures and a new inquiry for the Amalfi Coast.',
    caption: 'I grouped trips by departure date so Deana can see who leaves next. Each card also shows where the trip stands, from a new inquiry to final preparations.',
  },
  {
    label: 'Trip steps', src: '/img/work-desk/steps.webp', compact: '/img/work-desk/steps-small.webp',
    alt: 'The first of 12 planning steps with a request for step-free access on an Amalfi Coast group trip.',
    caption: 'The group wants a sea view and a step-free entrance. I kept the original message beside the checklist so Deana can revisit the exact request before her call.',
  },
  {
    label: 'Assistant', src: '/img/work-desk/assistant.webp', compact: '/img/work-desk/assistant-small.webp',
    alt: 'The assistant offers call preparation, quote requests and proposal writing.',
    caption: 'I named each action for the work Deana wants to do. “Prep my call” suggests questions for the group. “Draft a quote request” helps her follow up with a supplier.',
  },
];

export const studioShots = [
  {
    label: 'Overview', src: '/img/studio/overview.webp',
    alt: 'AI Studio overview showing two fictional projects, seven AI agents, and three tasks waiting for a decision.',
    caption: 'A brass lantern is ready for review. I can see the lighting test it’s holding up in the same queue.',
  },
  {
    label: 'Project board', src: '/img/studio/project.webp',
    alt: 'Kite Harbor board with separate columns for running tasks, decisions, and queued work.',
    caption: 'The pier lighting has to wait for the lantern. Work on the skyline, glider and sound can keep going.',
  },
  {
    label: 'Agents', src: '/img/studio/agents.webp',
    alt: 'Roster of a human creative director and seven AI agents showing each role and current assignment.',
    caption: 'Pip made the lantern. Orion is waiting to test the light. I’m the one who decides whether the finish looks right.',
  },
  {
    label: 'Asset registry', src: '/img/studio/registry.webp',
    alt: 'Registry tracking file verification, creative approval, and inclusion in a game build for six sample assets.',
    caption: 'The files for revision three passed their checks. The lantern still needs my approval before it goes into the game.',
  },
];

export const gw2Shots = [
  { src: '/img/gw2/today.webp', alt: 'Daily lockouts and reset timer', caption: 'Today shows my daily lockouts, Wizard’s Vault, and time-gated crafts.' },
  { src: '/img/gw2/priory.webp', alt: 'The Ask the Priory chat panel', caption: 'Ask the Priory suggests questions about my account.' },
  { src: '/img/gw2/chat.webp', alt: 'A chat about the Bolt goal', caption: 'I can save the answer as a card to track.', tall: true },
  { src: '/img/gw2/projects.webp', alt: 'An achievement tree with a checklist', caption: 'Projects keeps a checklist with AI-written notes.' },
  { src: '/img/gw2/closest.webp', alt: 'Achievements sorted by percent complete', caption: 'Closest to done ranks my unfinished achievements by progress.' },
  { src: '/img/gw2/goal.webp', alt: 'Legendary weapon goal', caption: 'Goals counts crafting materials across every character.' },
];

export const earlier = [
  {
    title: 'Virtual Hangar scene importer',
    meta: 'Mass Virtual · Unity tooling',
    text: 'Setting up a training scene by hand took weeks. To help the team produce more content, I built a Unity importer that reads scene setup from JSON. The import took 30 seconds.',
  },
  {
    title: 'Mountain Men',
    meta: 'Train Jam 2019 · Virtual reality',
    text: 'Mike Morrone and I built a driving game for Oculus Go in 52 hours on a train to GDC. We put the interface right on the windshield and used a series of connected points to keep the car on the road. Meta featured both ideas on its developer blog.',
    url: 'https://developers.meta.com/vr/blog/train-jam-2019-road-to-gdc/',
  },
  {
    title: 'Virtual Hangar Classroom',
    meta: 'Mass Virtual · Simulation',
    text: 'I designed the multiplayer classroom for a U.S. Air Force training platform. The tricky part was letting trainees practice alone and then rejoin the group, with everyone seeing the right thing across seven platforms. Virtual Hangar won the 2024 Unity Industry Award for Best Training Application.',
  },
  {
    title: 'Leadership KPI Platform',
    meta: 'Mass Virtual · Data',
    text: 'I brought Jira, Costpoint, and contract data together in Power BI so the COO and team leads could compare estimated, actual, and contracted hours without rebuilding the formulas by hand.',
  },
];
