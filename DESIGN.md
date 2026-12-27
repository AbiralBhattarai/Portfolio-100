---
name: Abiral Bhattarai — AI/ML Engineer
description: An engineer's working home page at night, lit by marigold, where each featured project steps out of the dark in its own colour and world, one copy away from installing.
colors:
  ground: "#0b0b0c"
  panel: "#131315"
  ink: "#f4f4f1"
  ink-muted: "#b3b3ba"
  hairline: "#26262b"
  marigold: "#ffb627"
  marigold-hover: "#ffc54f"
  on-marigold: "#1a1206"
  light-ground: "#ffffff"
  light-panel: "#f6f5f2"
  light-ink: "#0b0b0c"
  light-ink-muted: "#4a4a52"
  light-hairline: "#e3e2de"
  marigold-ink-light: "#9a5800"
  terminal: "#0d0d0f"
  terminal-ink: "#f2f2ee"
  terminal-muted: "#8d8d96"
  band-ground: "#ffc13f"
  band-panel: "#ffcd5c"
  band-ink-muted: "#4a3410"
  glow-marigold: "#ffc23a"
  glow-vermilion: "#ff7a1f"
  glow-rose: "#ff3d4f"
  glow-magenta: "#e0338f"
  on-hue: "#0b0b0c"
  hue-sectra: "#c8ff2e"
  hue-marketing-agent: "#ff5fa2"
  hue-retenos: "#2ed3b7"
  hue-usus: "#a78bfa"
  hue-riny: "#4fe0a0"
  hue-nepanglish-whisper: "#ff4d6d"
  hue-semantic-rag: "#22d3ee"
  hue-face-matching: "#ff8a5b"
  hue-malicious-url: "#ffd400"
  hue-binding-affinity: "#f0abfc"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 7.4vw, 7.25rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.05em"
  project-title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 12vw, 11.5rem)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.055em"
  bigname:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3rem, 13.2vw, 13.5rem)"
    fontWeight: 800
    lineHeight: 0.8
    letterSpacing: "-0.055em"
  headline:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 5rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.05em"
  featured-title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 5.4vw, 5rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.05em"
  paper-title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 3.4vw, 3rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.3rem, 2vw, 1.75rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  row-title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.3rem, 2.2vw, 1.85rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  sub:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.06em"
  mono:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
rounded:
  tag: "6px"
  control: "10px"
  action: "12px"
  panel: "16px"
  figure: "18px"
  round: "999px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3.5rem)"
  container: "1320px"
  section: "clamp(4.5rem, 11vh, 7.5rem)"
  project-section: "clamp(3rem, 7vh, 4.75rem)"
  featured-figure: "clamp(19rem, 30vw, 27rem)"
  cell: "clamp(1.4rem, 2.6vw, 2rem)"
  figure: "clamp(1rem, 3vw, 2.5rem)"
  head-gap: "clamp(2rem, 5vh, 3rem)"
components:
  button-primary:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.on-marigold}"
    rounded: "{rounded.action}"
    padding: "0 1.6rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.marigold-hover}"
    textColor: "{colors.on-marigold}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.action}"
    padding: "0 1.6rem"
    height: "3rem"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 1rem"
    height: "2.5rem"
  button-quiet-hover:
    backgroundColor: "{colors.panel}"
  button-project:
    backgroundColor: "{colors.hue-usus}"
    textColor: "{colors.on-hue}"
    rounded: "{rounded.action}"
    padding: "0 1rem"
    height: "2.6rem"
  nav-resume:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.on-marigold}"
    rounded: "{rounded.control}"
    padding: "0 1rem"
    height: "2.25rem"
  install-chip:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.control}"
    padding: "0.35rem 0.35rem 0.35rem 0.8rem"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
    padding: "0.2rem 0.5rem"
  tag-lead:
    backgroundColor: "{colors.hue-usus}"
    textColor: "{colors.on-hue}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
    padding: "0.25rem 0.55rem"
  panel-cell:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    padding: "{spacing.cell}"
  figure-frame:
    rounded: "{rounded.figure}"
    padding: "clamp(0.75rem, 1.6vw, 1.25rem)"
    height: "{spacing.featured-figure}"
  terminal:
    backgroundColor: "{colors.terminal}"
    textColor: "{colors.terminal-ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.action}"
---

# Design System: Abiral Bhattarai — AI/ML Engineer

<!-- impeccable:design-map -->
Name: Abiral Bhattarai — AI/ML Engineer
Colors: primary: marigold #ffb627; secondary: hue-sectra #c8ff2e; tertiary: glow-marigold #ffc23a; neutral: ground #0b0b0c; primary: marigold-hover #ffc54f; primary: on-marigold #1a1206 (+29 more in the sidecar)
Fonts: Schibsted Grotesk (display, project-title, bigname, headline, featured-title, paper-title, title, row-title, sub, body); Fragment Mono (label, mono)
Spacing: gutter clamp(1.25rem, 4vw, 3.5rem), container 1320px, section clamp(4.5rem, 11vh, 7.5rem), project-section clamp(3rem, 7vh, 4.75rem), featured-figure clamp(19rem, 30vw, 27rem), cell clamp(1.4rem, 2.6vw, 2rem), figure clamp(1rem, 3vw, 2.5rem), head-gap clamp(2rem, 5vh, 3rem)
Radius: tag 6px, control 10px, action 12px, panel 16px, figure 18px, round 999px
North Star: "The Workbench at Night"
Rules:
- The Frame and Worlds Rule. The person's frame is the night workbench lit by marigold; each featured project carries its own world.
- The Fixed World Rule. A project section's palette is the project's identity and holds in both themes.
- The Hue Remap Rule. A project's colour enters only as `--hue` on a page root or an element, and everything derives from it: `--hue-ink` for text, on-hue for anything set on a fill.
- The Shadow Text Rule. Anything set on marigold uses on-marigold; anything set on a bright hue uses on-hue.
- The Coloured Stop Rule. Every big name ends in a full stop in colour: marigold for the person, the hue for a project.
- The Machine Voice Rule. Mono is for what a machine would print: commands, counts, dates, times, package facts.
- The Sentence Head Rule. Section headlines are sentences in sentence case with a full stop, not slogans or labels.
- The Hairline Grid Rule. Grouped panels are separated by 1px gaps over the hairline colour, never by shadows or margins.
- The Own Identity Rule. A featured band's theme comes from the project itself (its brand where it has one, otherwise the colour of its material), carried by the palette and the live figure, never by a backdrop pattern or a ticker.
Elevation:
- Floating control: 0 6px 20px rgba(0, 0, 0, 0.18)
- Popover: 0 16px 40px rgba(0, 0, 0, 0.18)
Don't:
- Don't use marigold inside a project section, or a project palette in the frame.
- Don't let a project section's palette change with the site theme.
- Don't use the marigold-to-magenta gradient anywhere but the hero; project pages get only a soft radial wash of their hue.
- Don't set white text on marigold or on a bright hue.
- Don't add drop shadows to panels, cards or figure frames; only fixed buttons and popovers float.
- Don't put mono uppercase labels above headings as eyebrows; counters and tags sit beside or after the name.
- (+2 more)
Do:
- Do keep the frame (nav, hero, Thinking, About, On the job, Contact) on the night workbench with marigold, and give each project its own world.
- Do define a project's colour once as its hue in projects.ts and let it flow through `--hue`, `--hue-ink` and on-hue.
- Do give a new featured band a full palette remap from the project's own identity, held in both themes, and its live figure (or its own brand mark) in the fixed frame.
- Do end every big name with a full stop in colour: marigold for the person, the hue for a project.
- (+5 more)
Full: .impeccable/design-full.md (read a section when you need its detail)
