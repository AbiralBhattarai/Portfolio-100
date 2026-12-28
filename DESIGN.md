---
name: Abiral Bhattarai — AI/ML Engineer
description: A page from an engineer's notebook. Warm paper, ink type and a gold pen, with each project taped in as a snapshot of its own world, and an academic page set like the first page of a paper.
colors:
  paper: "#f4f0e6"
  paper-panel: "#ebe5d6"
  ink: "#1b1915"
  ink-muted: "#5d574c"
  rule: "#d8d0bd"
  pen: "#1b1915"
  pen-mark: "#ffab00"
  print: "#fffdf7"
  tape: "#ecdeb4"
  marigold: "#ffb627"
  marigold-hover: "#ffc54f"
  on-marigold: "#1a1206"
  marigold-ink: "#9a5800"
  night: "#0b0b0c"
  night-panel: "#131315"
  night-ink: "#f4f4f1"
  night-ink-muted: "#b3b3ba"
  night-rule: "#26262b"
  night-pen: "#ffc54f"
  stage: "#000000"
  sectra-olive: "#5c7400"
  on-hue: "#0b0b0c"
  hue-sectra: "#c8ff2e"
  hue-riny: "#4fe0a0"
  hue-retenos: "#2ed3b7"
  hue-usus: "#a78bfa"
  hue-malicious-url: "#ffd400"
  hue-marketing-agent: "#ff5fa2"
  hue-face-matching: "#ff8a5b"
  hue-nepanglish-whisper: "#ff4d6d"
  hue-semantic-rag: "#22d3ee"
  hue-binding-affinity: "#f0abfc"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.9rem, 7vw, 6.5rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.05em"
  headline:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.045em"
  project-name:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4.25rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.05em"
  case-title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 4.6vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.045em"
  question:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.8vw, 1.5rem)"
    fontWeight: 750
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  aside:
    fontFamily: "Newsreader, Iowan Old Style, Georgia, serif"
    fontSize: "1.12em"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  hand:
    fontFamily: "Kalam, Segoe Print, Bradley Hand, cursive"
    fontSize: "1.35rem"
    fontWeight: 400
    lineHeight: 1.2
  paper-name:
    fontFamily: "Newsreader, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.75rem, 5.6vw, 4.5rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
  paper-body:
    fontFamily: "Newsreader, Iowan Old Style, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  paper-head:
    fontFamily: "Newsreader, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.5rem, 2.1vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.02em"
  mono:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  print: "0px"
  tag: "3px"
  control: "6px"
  action: "12px"
  round: "999px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3.5rem)"
  container: "1320px"
  section: "clamp(4rem, 10vh, 6.5rem)"
  project: "clamp(3rem, 8vh, 5rem)"
  case-section: "clamp(3.25rem, 7vh, 4.75rem)"
  paper-section: "clamp(2rem, 5vh, 2.75rem)"
  print-border: "0.7rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.action}"
    padding: "0 1.6rem"
    height: "3rem"
  nav-resume:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.on-marigold}"
    rounded: "{rounded.control}"
    padding: "0 1rem"
    height: "2.25rem"
  nav-academic:
    backgroundColor: "transparent"
    textColor: "{colors.pen}"
    typography: "{typography.hand}"
    padding: "0.15rem 0.8rem"
  snapshot:
    backgroundColor: "{colors.print}"
    rounded: "{rounded.print}"
    padding: "{spacing.print-border}"
  install-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.mono}"
    padding: "0.35rem 0 0.45rem"
  paper-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.paper-body}"
    rounded: "{rounded.tag}"
    padding: "0 0.7rem"
    height: "1.9rem"
---

# Design System: Abiral Bhattarai — AI/ML Engineer

<!-- impeccable:design-map -->
Name: Abiral Bhattarai — AI/ML Engineer
Colors: primary: marigold #ffb627; secondary: hue-sectra #c8ff2e; tertiary: band-ground oklch(84.6% 0.155 81.7); neutral: ground oklch(15.0% 0.002 286.1); primary: marigold-hover #ffc54f (+30 more in the sidecar)
Fonts: Schibsted Grotesk (display, headline, project-name, case-title, question, body); Newsreader (aside, paper-name, paper-body, paper-head); Kalam (hand); Fragment Mono (mono)
Spacing: gutter clamp(1.25rem, 4vw, 3.5rem), container 1320px, section clamp(4rem, 10vh, 6.5rem), project clamp(3rem, 8vh, 5rem), case-section clamp(3.25rem, 7vh, 4.75rem) (+2 more in the frontmatter)
Radius: print 0px, tag 3px, control 6px, action 12px, round 999px
North Star: "The Engineer's Notebook."** The site is a page from a working notebook, not a product template. The ground is warm paper with a faint lokta-fibre grain; type is set in ink; the only hand on the page is a gold pen that circles, underlines, points and writes m...
Rules:
- The One Pen Rule. Every hand-made mark is marigold (rings, arrows, underlines, bullets). Handwritten words are ink on paper and marigold on night; never brown or dark gold.
- The Taped-In World Rule. A project's palette lives inside its snapshot.
- The Olive Rule. Sectra's lime is unreadable on paper: on paper it deepens to olive (#5c7400 text, #4f6400 ink); inside dark prints it stays lime.
- The Three Voices Rule. Grotesk builds, serif speaks, hand annotates.
- (+3 more)
Elevation:
- Print: 0 1px 1px rgba(60,45,20,0.08), 0 14px 32px −18px rgba(60,45,20,0.45), for snapshots, case figures and the academic card.
- (+2 more)
Don't:
- Don't bring back the dark gradient terminal, rounded card stacks, rows of mono tag chips, "01" or "No.
- Don't use orange, rust or any Claude-like orange for the pen, and no star or asterisk marks.
- The avatar is the one-ink drawing with glasses on a round marigold ground, in the navbar and on the academic card alike; never the full-colour face.
- Don't animate the name between scripts; the name stays as written.
- Don't use more than one hand mark per block, or set headings in the hand.
- Don't let a project's palette leak onto the paper beyond its full stop, underline and dots.
- Don't put lime text on paper; deepen it to olive.
- Don't invent academic facts (co-authors, grades, ORCID, Scholar) that are not supplied.
Map: src/lib/projects.ts
Map: src/lib/marks.ts
Map: src/pages/academic.astro
Full: .impeccable/design-full.md (read a section when you need its detail)
