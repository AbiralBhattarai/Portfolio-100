import { to, SECTRA, AGENT, PAPER } from './site';

// Every project with its own page, in the order the site presents them.
// The home page's work index, the "More work" rows and each page's
// previous/next links all read from this list.
export interface Project {
  slug: string;
  title: string;
  /** One line under the title. */
  line: string;
  /** What kind of work it is: personal, hackathon, research. */
  kind: string;
  tags: string[];
  repo?: string;
  paper?: string;
  /** Package page, e.g. on PyPI. */
  pypi?: string;
  /** Ways to install it, as [where, command, prompt?], shown as terminal lines on
   *  its page. The prompt defaults to $; use › for a command typed inside an app. */
  install?: [string, string, string?][];
  href: string;
  /** The id of the home-page section this project appears in. */
  anchor: string;
  /** A handwritten margin note: one true, plain line about what it does. */
  note: string;
  /** Hosted documentation, when the project has a docs site. */
  docs?: string;
  /** Its listing on Awesome MCP Servers (mcpservers.org). */
  awesome?: string;
  /** Other MCP directory listings, as [label, url]. */
  listing?: [string, string];
  /** The project's own colour: its panel, row, preview and page take it. Bright
   *  enough to read on the dark ground; text set on it is always dark. */
  hue: string;
}

const page = (slug: string) => to(`/work/${slug}/`);

export const projects: Project[] = [
  {
    slug: 'sectra',
    hue: '#c8ff2e',
    note: 'a 58-minute talk in, the clips worth posting out',
    anchor: 'p-sectra',
    title: 'Sectra',
    line: 'A local AI video studio: long videos in, captioned clips out. Your agent can drive it too.',
    kind: 'Personal project · Open source · On PyPI as sectra-mcp · Listed on Awesome MCP',
    tags: ['MCP', 'Ollama', 'faster-whisper', 'Silero VAD', 'YuNet', 'Light-ASD', 'ffmpeg', 'Playwright'],
    repo: SECTRA,
    pypi: 'https://pypi.org/project/sectra-mcp/',
    awesome: 'https://mcpservers.org/servers/abiralbhattarai/sectra',
    install: [
      ['uvx', 'uvx sectra-mcp'],
      ['Claude Code', 'claude mcp add sectra -- uvx sectra-mcp'],
      ['pip', 'pip install sectra-mcp'],
      ['Posting', 'pip install "sectra-mcp[post]"'],
    ],
    href: to('/sectra/'),
  },
  {
    slug: 'marketing-agent',
    hue: '#ff5fa2',
    note: 'it stops and asks you. twice.',
    anchor: 'p-marketing-agent',
    title: 'Marketing agent',
    line: 'One prompt to a full campaign, with two stops for a human say.',
    kind: 'Personal project · Open source',
    tags: ['LangGraph', 'Pydantic', 'Tavily', 'BeautifulSoup', 'Asyncio'],
    repo: AGENT,
    href: page('marketing-agent'),
  },
  {
    slug: 'retenos',
    hue: '#2ed3b7',
    note: 'pages 1–17 are never read twice',
    anchor: 'p-retenos',
    title: 'Retenos',
    line: 'An MCP server that turns study sessions with your AI into sourced flashcards and spaced reviews.',
    kind: 'Personal project · Open source · On PyPI · Listed on Awesome MCP',
    tags: ['MCP', 'FSRS', 'Starlette', 'SQLite', 'yt-dlp', 'Anki export'],
    repo: 'https://github.com/AbiralBhattarai/retenos',
    pypi: 'https://pypi.org/project/retenos/',
    awesome: 'https://mcpservers.org/servers/pypi-org-project-retenos',
    listing: ['Glama', 'https://glama.ai/mcp/servers/AbiralBhattarai/retenos'],
    install: [
      ['pip', 'pip install retenos'],
      ['uvx', 'uvx retenos'],
      ['Claude Code', 'claude mcp add retenos -- uvx retenos'],
      ['Codex', 'codex mcp add retenos -- uvx retenos'],
      ['Antigravity', 'agy mcp add retenos uvx retenos'],
    ],
    href: page('retenos'),
  },
  {
    slug: 'usus',
    hue: '#a78bfa',
    note: 'the second time, Claude already knows the way',
    anchor: 'p-usus',
    title: 'Usus',
    line: 'Workflow memory for Claude Code: do a multi-step task once, and next time Claude follows the playbook.',
    kind: 'Personal project · Open source · On PyPI · Listed on Awesome MCP',
    tags: ['Claude Code plugin', 'MCP', 'Hooks', 'Pydantic', 'YAML'],
    repo: 'https://github.com/AbiralBhattarai/usus',
    pypi: 'https://pypi.org/project/usus/',
    awesome: 'https://mcpservers.org/servers/pypi-org-project-usus',
    install: [
      ['uv', 'uv tool install usus'],
      ['pipx', 'pipx install usus'],
      ['Claude Code', '/plugin marketplace add AbiralBhattarai/usus', '›'],
      ['then', '/plugin install usus@usus', '›'],
      ['Manual', 'claude mcp add usus -- usus serve'],
    ],
    href: page('usus'),
  },
  {
    slug: 'riny',
    hue: '#4fe0a0',
    note: 'bad frames never reach your code',
    anchor: 'p-riny',
    title: 'riny',
    line: 'Typed, validated WebSocket messages for async Python: declare your messages once, and your handler only sees valid models.',
    kind: 'Personal project · Open source · On PyPI',
    tags: ['Pydantic', 'msgspec', 'FastAPI', 'Starlette', 'websockets', 'aiohttp', 'Strawberry GraphQL'],
    repo: 'https://github.com/AbiralBhattarai/riny',
    docs: 'https://abiralbhattarai.github.io/riny/',
    pypi: 'https://pypi.org/project/riny/',
    install: [
      ['pip', 'pip install riny'],
      ['FastAPI', 'pip install "riny[fastapi]"'],
      ['Everything', 'pip install "riny[all]"'],
    ],
    href: page('riny'),
  },
  {
    slug: 'nepanglish-whisper',
    hue: '#ff4d6d',
    note: 'half Nepali, half English, one sentence',
    anchor: 'more-work',
    title: 'Nepanglish Whisper',
    line: 'Whisper fine-tuned to transcribe speech that mixes Nepali and English.',
    kind: 'Hackathon project',
    tags: ['Whisper', 'QLoRA', 'Speech-to-text', 'Dataset curation'],
    href: page('nepanglish-whisper'),
  },
  {
    slug: 'semantic-rag',
    hue: '#22d3ee',
    note: 'asked before? it already has the answer',
    anchor: 'more-work',
    title: 'SemanticRag',
    line: 'Answers from Nepali banking documents, with a cache that knows a repeat question.',
    kind: 'Personal project · Open source',
    tags: ['FastAPI', 'ChromaDB', 'Redis', 'Gemini', 'Streamlit'],
    repo: 'https://github.com/AbiralBhattarai/SemanticRag',
    href: page('semantic-rag'),
  },
  {
    slug: 'face-matching',
    hue: '#ff8a5b',
    note: 'same person? it measures the distance',
    anchor: 'p-face-matching',
    title: 'Face matching',
    line: 'Two identical CNNs that decide whether two faces are the same person.',
    kind: 'Personal project · Open source',
    tags: ['PyTorch', 'Siamese network', 'Contrastive loss', 'Optuna'],
    repo: 'https://github.com/AbiralBhattarai/Face_matching',
    href: page('face-matching'),
  },
  {
    slug: 'malicious-url',
    hue: '#ffd400',
    note: 'कवच means armour',
    anchor: 'p-malicious-url',
    title: 'Kawach',
    line: 'Kawach (कवच, armour) is an LSTM that reads a URL, and a Chrome extension that blocks the bad ones.',
    kind: 'Personal project · Open source',
    tags: ['PyTorch', 'LSTM', 'Chrome extension'],
    repo: 'https://github.com/AbiralBhattarai/Malicious-URL-detection-Using-LSTM',
    href: page('malicious-url'),
  },
  {
    slug: 'binding-affinity',
    hue: '#f0abfc',
    note: 'published in JACEM, 2025',
    anchor: 'research',
    title: 'Binding affinity',
    line: 'LSTM, TCN and Transformer compared on MHC-II peptide binding. Published in JACEM.',
    kind: 'Research · JACEM 2025',
    tags: ['PyTorch', 'ESM-2 tokenizer', 'LSTM', 'TCN', 'Transformer'],
    repo: 'https://github.com/AbiralBhattarai/Protein_Pep_Binding_Affinity_Pred',
    paper: PAPER,
    href: page('binding-affinity'),
  },
];

export const project = (slug: string) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown project: ${slug}`);
  return p;
};

/** Two-digit position in the list, as shown next to each title. */
export const num = (slug: string) => String(projects.findIndex((x) => x.slug === slug) + 1).padStart(2, '0');

export const neighbours = (slug: string) => {
  const i = projects.findIndex((x) => x.slug === slug);
  const n = projects.length;
  return { prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] };
};
