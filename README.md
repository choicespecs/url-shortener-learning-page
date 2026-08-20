# URL Shortener System Design

An interactive, in-depth guide to designing a URL shortener (think Bitly) for
a system design interview — built with [Astro](https://astro.build) and
React.

Each subsystem is walked through in three tiers — Basic, Scaled, and
Advanced — with a clickable diagram at every tier so you can see how the
design earns its complexity instead of just being told about it.

## Commands

| Command           | Action                                       |
| :----------------- | :-------------------------------------------- |
| `npm install`       | Installs dependencies                         |
| `npm run dev`       | Starts local dev server at `localhost:4321`   |
| `npm run build`     | Build the production site to `./dist/`        |
| `npm run preview`   | Preview the build locally                     |

## Project structure

```
src/
├── content/subsystems/   # Markdown write-ups, one per subsystem
├── data/diagrams/        # basic/scaled/advanced node+edge diagrams (JSON)
├── components/           # DiagramCanvas (React) + Astro shell components
├── layouts/               # AppShell / BaseLayout
├── pages/                 # index + [slug] subsystem route
└── styles/                # design tokens + global styles
```
