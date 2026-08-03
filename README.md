# 🧵 MakersHub.AI — Empowering Artisans with AI

> From a photo and a voice note → to a digital shop, instantly.

## Problem

Local artisans and craftspeople make beautiful, culturally rich products but rarely have the time, language skills, or marketing know-how to present them professionally online. A phone snapshot and a rough idea of what to charge usually isn't enough to compete on a modern marketplace — good product photography, compelling descriptions, pricing strategy, and social media copy all require skills (and time) most makers don't have.

## Solution / How It Works

MakersHub.AI is a concept/prototype front end for an "upload a photo, record your story, get a ready-to-sell shop" experience:

1. **Upload** — the artisan drops in a product photo and records a short voice note (in their own language) describing the craft, materials, and story.
2. **Generate** — the app simulates an AI pipeline that turns those two inputs into a full content pack: product description, suggested pricing with rationale, social captions/hashtags, an "enhanced" before/after photo comparison, and a marketplace listing mockup.
3. **Manage** — a dashboard shows views/engagement/revenue charts, per-product performance, and an embedded AI chat assistant for ongoing marketing advice.

The current codebase is a polished **frontend prototype**: the Upload → Results → Dashboard flow is fully built in React with realistic sample data and simulated processing (progress bar, timed transitions), but there is no backend yet — no real image enhancement, transcription, or LLM calls are wired in. It's the UX and product vision fleshed out first, ready for an API layer to be plugged in behind it.

## Key Features

- 📸 **Drag-and-drop photo upload** with live preview (`react-dropzone`)
- 🎙️ **In-browser voice recording** with noise suppression/echo cancellation (`react-audio-voice-recorder`)
- ✨ **Configurable AI feature checklist** — description, pricing, social captions, photo enhancement, marketplace mockup
- 📝 **Multi-tab results view** — description (multi-language ready), pricing rationale, social posts/hashtags, before/after image comparison, marketplace preview card
- 📊 **Artisan dashboard** — views/sales trend chart, traffic-source breakdown, per-product stats, and a chat-style AI assistant panel (Recharts)
- 🌗 Light/dark theme support, smooth page/section animations (Framer Motion)
- 🌍 Language toggle component, built for a multi-lingual artisan audience

## Tech Stack

- **Framework:** React 18 + TypeScript, built with Vite (SWC plugin)
- **UI:** shadcn/ui component library on top of Radix UI primitives, Tailwind CSS (+ `tailwindcss-animate`, typography plugin)
- **Routing/State:** React Router v6, TanStack Query
- **Animation:** Framer Motion
- **Charts:** Recharts
- **Forms/Validation:** React Hook Form + Zod
- **Media:** `react-dropzone` (image upload), `react-audio-voice-recorder` (voice capture)
- **Tooling:** ESLint, `lovable-tagger` (indicates the project was scaffolded/edited via the Lovable AI app builder)

No backend, database, or external AI API is wired up in this repo — all "AI-generated" results are static sample data (`sampleResults` in `Results.tsx`) and processing is a `setTimeout`-based simulation.

## Getting Started

```bash
# install dependencies
npm install

# start the dev server
npm run dev

# type-check & lint
npm run lint

# production build
npm run build
```

Routes: `/` (Landing), `/upload`, `/results`, `/dashboard` — see `src/App.tsx`.

## Project Structure

```
src/
  pages/           # Landing, Upload, Results, Dashboard, NotFound
  components/      # Layout, LanguageToggle, shadcn/ui primitives (components/ui)
  hooks/           # use-toast, use-mobile
  providers/       # theme-provider
  lib/             # utils
```

## Status / Notes

This is a **frontend-only prototype/portfolio project** (built with the Lovable AI builder, per the `lovable-tagger` dependency). The interaction design, sample content, and UI polish are all real and working — but there's no backend, no persistence, and no actual AI integration behind the "Generate" button yet. Treat it as a design/UX proof-of-concept for an artisan-marketplace tool rather than a production app.
