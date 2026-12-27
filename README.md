<div align="center">

# ⚡ RankMate AI

**A fictional AI-powered SEO platform — an educational demo of how suspicious internet forms look and behave.**

![Status](https://img.shields.io/badge/status-educational_demo-blue)
![Tech](https://img.shields.io/badge/stack-HTML_•_CSS_•_Vanilla_JS-orange)
![Backend](https://img.shields.io/badge/backend-none_(zero_network)-success)
![License](https://img.shields.io/badge/license-MIT-green)

[🚀 Live Demo](https://mohamadrez1391.github.io/rankmate-ai/) · [📦 Repository](https://github.com/mohamadrez1391/rankmate-ai)

</div>

---

## 🎯 What is this?

**RankMate AI** is a *fictional* AI SEO product landing page. Nothing is real, nothing is stored — it exists to **teach people how suspicious online forms look and behave**: too-good-to-be-true offers, aggressive countdowns, data-hungry wizard steps and other dark patterns, all recreated in a harmless sandbox.

> 🔒 **Privacy by design:** vanilla JS only. No frameworks, no storage, no network calls. Everything typed into the wizard stays in the tab's memory and is cleared the moment it's closed.

## ✨ Highlights

| Area | What's inside |
|---|---|
| 🖼️ **Landing page** | Hero with animated blobs, feature grid, "How it works" 4-step flow, competitor/keyword sections |
| 🧙 **Signup wizard** | Multi-step form demo that mimics data-harvesting patterns (all client-side, ephemeral) |
| 💰 **Pricing** | Fake "80% off launch" banner + plan cards with dark-pattern pressure tactics |
| 📚 **FAQ & Contact** | Accessible accordion + a "(fictional) human" contact form |
| 🧩 **Progressive enhancement** | Reveal-on-scroll animations gated behind a `.js` class — works without JS |
| 📱 **Responsive** | Mobile burger nav, fluid layout, `prefers-color-scheme`–friendly dark theme |
| ♿ **Accessibility** | Semantic landmarks, ARIA labels, focus management, SVG sprite icons |

## 🚀 Run it

No build step, no dependencies — it's pure static files:

```bash
# Option 1: just open it
start index.html

# Option 2: serve locally (optional)
python -m http.server 8000
# → http://localhost:8000
```

Or view the live demo: **[mohamadrez1391.github.io/rankmate-ai](https://mohamadrez1391.github.io/rankmate-ai/)**

## 📂 Project structure

```
rankmate-ai/
├── index.html   # Landing page + wizard markup (SVG icon sprite inline)
├── styles.css   # Full theme, animations, responsive & print styles
└── script.js    # Wizard logic, nav, reveal-on-scroll — no network, no storage
```

## 🛠️ Tech

- **HTML5** — semantic sections, inline SVG sprite (`<symbol>` + `<use>`)
- **CSS3** — custom properties, grid/flex, blob animations, reveal transitions
- **JavaScript** — ~8 KB IIFE, zero dependencies, `use strict`, progressive enhancement

## ⚠️ Disclaimer

This website is an **educational demo**. "RankMate AI" is not a real product. It deliberately imitates *suspicious* form design so learners can recognize these patterns in the wild. Any data entered is never saved, sent, or stored.

---

<div align="center">
<sub>Built by SEO nerds, for everyone else — but nobody actually built it, because it's fictional. 😉</sub>
</div>
