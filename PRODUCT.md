# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Delegated: Astro, because the site is mostly static and each project fits a Markdown page.

## Users

- Engineers, engineering leads and recruiters who want to see what Abiral Bhattarai builds.
- The site must not read as a job search, while still showing the work at its best.
- Visitors skim quickly and want proof of production work.

## Product Purpose

- A personal portfolio for Abiral Bhattarai, a Jr. AI/ML Engineer based in Kathmandu, Nepal.
- Success means a visitor understands what Abiral has built and gets in touch to talk AI, agents, open source or product, or opens the CV.

## Positioning

- The site's focus is AI × product: Abiral turns AI models and agents into working products people use.
- Abiral builds the whole thing: the model or agent, the backend around it, and the user-facing workflow.
- The work is shipped at a company (Veel) and in Abiral's own products like Sectra, not only course or demo projects.

## Operating Context

- Visitors usually arrive from a job application, LinkedIn, GitHub, or the CV.
- They compare the site against the CV and GitHub profile.

## Capabilities and Constraints

- The site shows two kinds of work: AI/ML projects and backend/API systems.
- Work items to cover:
  - AI media editing backend services (Veel).
  - Social media marketing agent built with LangGraph and the Google Gen AI SDK, with multi-agent orchestration and human-in-the-loop review (Veel).
  - MCP server work, including a custom MCP client used by the marketing agent.
  - Audio authenticity detection for AI-generated audio (Veel).
  - Auto captions, taken to production (Veel).
  - An agent shipped to production in 14 days (Veel).
  - AI edits: the legacy feature migrated to a chat-based agent, and the legacy version made up to 34% faster (Veel; Abiral, Dec 2026).
  - A skin tone classifier derived entirely from mathematics rather than a trained model, for accuracy at very low latency (Veel).
  - Face verification for creator profiles (Veel).
  - A Nepali-language dataset for content moderation, used to build an in-house moderation model (Veel).
  - Multimedia inference pipelines with audio chunking and unique-frame analysis (Veel).
  - Computer vision services: face verification, skin tone classification, video captions (Veel).
  - Media harvesting pipelines streaming into S3 with Kafka lifecycle events and DLQs (Veel).
  - UGC readiness scoring, creator recommendations, dynamic pricing, content moderation (Veel).
  - Event-driven microservices with Strawberry GraphQL, FastAPI, gRPC, Kafka, and Hexagonal Architecture (Veel).
  - QuickStudio (Quickfox's n8n-style automation platform): custom nodes such as Google Sheets, OAuth, and automation nodes (Quickfox Consulting).
  - RPA tasks for banks and a banking RAG chatbot with LangChain and FastAPI (Quickfox Consulting).
- Personal GitHub projects, led by Sectra:
  - Why Sectra exists (Abiral, Dec 2026): clipping tools charge too much, so he built his own to avoid paying; it has since become more than a clipping tool.
  - Sectra: fully local clipping and narration software that turns long videos into short captioned clips.
  - It uses a local LLM through Ollama (or a cloud API), faster-whisper transcription, and Silero VAD.
  - Face tracking: YuNet finds faces and Light-ASD scores who is speaking, frame by frame; clips cut and crop to the active speaker.
  - It includes a browser editor and exports captioned MP4s in 9:16, 1:1 or 16:9.
  - Narrator: pasted stories are narrated with Kokoro TTS, with a lip-synced stick narrator (Rhubarb) over black or gameplay footage, cut into parts that fit Shorts, Reels and X.
  - It auto-posts clips to YouTube, TikTok, Instagram, X and Facebook with one click, through a browser it drives on your machine (Playwright).
  - Its async worker runs on Redis Streams with per-stage concurrency limits (downloads, ffmpeg, VAD, speech-to-text, LLM).
  - Studio: every clip, and any dropped or linked video, opens in a layered timeline editor (layers, speed ramps, transitions, keyframes, looks, beats, templates); the preview draws what the export renders.
  - sectra-mcp: the same engine headless as an MCP server (SQLite and an in-process queue), on PyPI as `sectra-mcp`; agents add sources, find clips, edit timelines, render frames to see the edit, export and post. URL ingest is transcript-first: captions are read and only the chosen stretches downloaded.
  - Repo: https://github.com/AbiralBhattarai/sectra (MIT). Sectra-mcp, Retenos and Usus are listed on Awesome MCP (Abiral); Retenos is confirmed on Glama: https://glama.ai/mcp/servers/AbiralBhattarai/retenos.
  - Marketing Campaign Architect Agent: a LangGraph agent that turns a campaign prompt into a full marketing campaign.
  - It plans the campaign, researches competitors and trends on the web, and generates the campaign as structured data.
  - It pauses for human review of the plan and the competitor sites.
  - Repo: https://github.com/AbiralBhattarai/marketing_agent.
  - Retenos: an MCP server that turns AI study sessions into flashcards and summaries, reviewed in a local spaced-repetition web app (FSRS).
  - It reads PDF, EPUB, Word, Markdown, text, images and video captions; tracks progress by printed page labels, chapters or timestamps; reads long books in chunks and reuses earlier summaries; skips front and back matter by default.
  - Cards are basic or cloze, each with its page and an exact quote. Review in a local no-build web UI or in chat; export to offline HTML, Anki, CSV or JSON. All data stays in `~/.retenos`.
  - Repo: https://github.com/AbiralBhattarai/retenos (GPL-3.0, on PyPI as `retenos`). Local source: `../retenos`.
  - Usus: workflow memory for Claude Code. A plugin (hooks, an MCP server and a skill) that logs tool calls, offers to save a repeatable multi-step task as a YAML playbook, and lets Claude follow that playbook next time with your stored preferences, asking before irreversible steps.
  - Everything stays local in `~/.usus`; secrets are redacted before logging, session logs are purged after 30 days.
  - Repo: https://github.com/AbiralBhattarai/usus (MIT, on PyPI as `usus`). Local source: `../usus`.
  - riny: typed, validated WebSocket messages for async Python. Declare messages once as Pydantic models or msgspec Structs; handlers only see valid models; bad frames get an error reply, are dropped, or close the socket with the right code. Works with FastAPI, Starlette, websockets, aiohttp and Strawberry GraphQL; checks outgoing messages too.
  - Repo: https://github.com/AbiralBhattarai/riny (MIT, on PyPI as `riny`, alpha).
  - Nepanglish Whisper (hackathon project, not public): Whisper fine-tuned with QLoRA on a Nepali-English code-switched dataset, including banking terms; scripts curated with AI, test audio recorded by Abiral.
  - SemanticRag: a banking chatbot for Nepali banking documents, with a FastAPI backend, Streamlit frontend, ChromaDB vector search, and Redis semantic caching.
  - Repo: https://github.com/AbiralBhattarai/SemanticRag.
  - Face_matching: a custom Siamese network that uses two identical CNNs to classify whether two faces are the same person, trained on the Olivetti faces dataset.
  - Repo: https://github.com/AbiralBhattarai/Face_matching.
  - Kawach (कवच, "armour"; the malicious URL detector, page slug `malicious-url`): a custom LSTM trained to classify URLs as malicious or benign, packaged as a Chrome extension that blocks malicious URLs.
  - Repo: https://github.com/AbiralBhattarai/Malicious-URL-detection-Using-LSTM.
  - Protein_Pep_Binding_Affinity_Pred: the research behind the JACEM 2025 paper, comparing TCN, Transformer, and LSTM models for MHC-II peptide binding affinity prediction.
  - It compares regression and classification metrics, with ensemble models built for each architecture on each task.
  - Repo: https://github.com/AbiralBhattarai/Protein_Pep_Binding_Affinity_Pred.
  - Paper: https://doi.org/10.3126/jacem.v11i1.84250.
- The site has an "AI × product research" section on: AI feasibility ("Is AI the answer?": which features need a model, where plain code wins, and the cost per user), cost optimization, progressive tool calling, context management, and memory for MCP clients.
- The site lists skills from the CV, plus Keras, Kubernetes, Git and GitHub:
  - Languages: Python, C++, C, SQL.
  - Backend & APIs: Strawberry GraphQL, FastAPI, GraphQL Federation, Django, gRPC, Pydantic.
  - AI/ML: LangChain, LangGraph, Google Gen AI SDK, OpenAI SDK, PyTorch, Scikit-learn, SpaCy, NLTK, MCP.
  - Databases, Storage & Messaging: PostgreSQL, Redis, Amazon S3, Apache Kafka.
  - Cloud & DevOps: Docker, Argo CD, GitHub Actions.
  - Architecture & Tools: Hexagonal Architecture, Microservices, Asyncio, Git, GitHub.
- Veel work is shown (Abiral, Nov 2026, replacing the earlier "mention Veel as little as possible" rule): seven items in the "On the job." section, newest first, above the Quickfox ones. Each is deliberately vague: a title and one line saying what the system does, nothing about how it was built. Veel also appears as role titles in the timeline.
- The Veel rows carry no tech tags, unlike the Quickfox ones: the stack behind that work is not Abiral's to publish, and inventing tags would be a fabricated claim.
- The Lab Instructor role is not shown on the site.
- No Veel internals: no architecture diagrams, internal service names, data flows, code, screenshots, team details, or metrics. The only numbers shown are ones Abiral gave: fourteen days to ship the agent, and up to 34% faster legacy AI edits.
- Contact details on the site: email (abiralbh.101@gmail.com) and location (Kathmandu, Nepal); no phone number.
- The site opens the current CV PDF in the browser, phone number included (Abiral's choice).
- Main actions: Email and View CV, with equal weight. Email opens a chooser (Gmail, Outlook.com, Yahoo Mail, the visitor's mail app, or copy the address) rather than forcing the system mail app.
- The contact line invites conversation ("Always up for talking AI, agents, open source and product."); no "hiring" or "open to work" language anywhere.
- All outbound links and the CV open in a new tab.
- Home page now (Abiral, 2026-12-28; overrides the older home notes below where they differ): a sticky profile on the left and a board of cards on the right, inspired by dinq.me/elonfeng and dinq.me/keith. Keep every project; no X data or network cards, because the site has no backend. The riny logo must be visible.
- Sectra is shown as a clipper and an editor, separately. Do not show the narrator for now (Abiral, 2026-12-28).
- The site is a personal portfolio. The home page (Abiral, Dec 2026, replacing the product-launch shape) leads with the person: "Namaste, I'm Abiral.", Email and CV, a live Kathmandu clock; then everything shipped as installable packages (Sectra, Retenos, Usus, riny) with copyable commands; then the other projects as rows led by the question each answers; the AI × product topics; about, skills and timeline; company work small; contact.
- Home page order (user's call, 2026-12-27): hero, then featured projects as one compact section each, themed after the project (Sectra with sectra-mcp, riny, Retenos, Usus, Kawach, the marketing agent, face matching), then the research paper in its own section, then "More things I've built" rows (Nepanglish Whisper, SemanticRag), then Thinking, About, On the job, Contact. No list of every project before the sections.
- Links to show wherever they exist: PyPI, docs (riny only: https://abiralbhattarai.github.io/riny/), and Awesome MCP listings (only Retenos's Glama URL is confirmed).
- Every personal project also has a page of its own: Sectra at `/sectra`, and `/work/<slug>/` for the marketing agent, Retenos, Usus, riny, Nepanglish Whisper, SemanticRag, face matching, the malicious URL detector and the binding-affinity research. Each has an explanation and an authored graphic of that project's own mechanism, and ends with previous/next links so the projects form a loop.
- The landing page gives every project a one-line overview and a way in: the work rows link to their pages, the Sectra chapter's door opens `/sectra`, and the agent and research sections link to theirs. The work rows no longer link straight out to GitHub; each page does that instead.
- Projects with a section of their own on the home page (Sectra, the agent, the research) are not repeated in the work rows.
- Each project page carries a fixed back button in the bottom-left corner, on screen for the whole page, returning to the section of the home page where that project is named rather than to the top.
- Company work (Veel and Quickfox) gets no page of its own and is not mixed in with the personal projects. It has a section of its own, "On the job.", between the about chapter and contact: unlinked rows labelled "At Veel" or "At Quickfox", set small and dense on purpose, because it is a list of what shipped rather than a showcase.
- Link previews use `public/og.png` (1200×630) with Open Graph and Twitter tags, a canonical URL and Person structured data.
- Hosting: GitHub Pages on the custom domain www.abiral-bhattarai.com.np (DNS through Cloudflare; `public/CNAME` keeps the domain on every deploy), deployed by a GitHub Actions workflow on every push to `main`. Internal links and file paths go through `to()` in `src/lib/site.ts`, which adds Astro's base path (empty on the custom domain).

## Brand Commitments

- Name: Abiral Bhattarai.
- Title: Jr. AI/ML Engineer.
- Visual direction pinned by Abiral (Dec 2026, replacing the earlier "applesque" pin, which he freed): "https://www.aihero.dev/ sm like this but with a bit more personality". A dark, hairline-panel engineer's site with one warm accent, plus personal Kathmandu details.
- The site must read as a portfolio, not a product landing page (Abiral, Nov 2026): the person comes first, each project is a case study, and no project is sold with marketing copy.

## Evidence on Hand

- CV: `veel_updated_resume.pdf`.
- Experience: Veel (Jr. AI/ML Engineer, Aug 2026 – present; AI/ML Engineering Intern, May – Aug 2026), Quickfox Consulting (Software Engineer Intern, Aug – Nov 2025), Advanced College of Engineering and Management (Lab Instructor, Dec 2025 – Mar 2026).
- Education: B.E. Computer Engineering, Tribhuvan University, 2021 – 2025.
- Publication: "Comparative Analysis of LSTM, Transformer, and TCN in Predicting Peptide-MHC Class II Binding Affinity" (JACEM, 2025): https://doi.org/10.3126/jacem.v11i1.84250.
- Certifications: DataCamp (ML Scientist in Python, Deep Learning with PyTorch, NLP in Python), IBM (Data Science Foundations).
- Links: GitHub (https://github.com/abiralbhattarai), LinkedIn (https://www.linkedin.com/in/abiral-bhattarai/).
- Sectra source and README: `../sectra` (local), https://github.com/AbiralBhattarai/sectra.
- Marketing agent README with a graph diagram (`hybrid_react_graph.png`): https://github.com/AbiralBhattarai/marketing_agent.
- Absent: metrics, demos, testimonials, and Veel screenshots; do not invent them.

## Product Principles

- Frame every project by the product it makes possible, then the AI behind it.
- Lead with production work and Sectra; research and early ML projects come after.
- Describe what each system does, not how Veel built it.
- Let a hiring manager get the picture in under a minute.
- Keep every claim traceable to the CV or Abiral's own description.
