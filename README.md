# Team Hub (PM Hub)

A single source of truth for projects, tasks, bugs and skills, shared by Admins, PMs, Developers and Testers, with developers reaching it through MCP from their own AI tool.

## Reference

- **Workflow / plan artifact** (original design — roles, flows A–G, MCP tools, build phases): https://claude.ai/artifact/8291YC8ihUmKuWfTFs58M3
- **Finalized UI theme** (Slate Navy light / deep dark, desktop-app shell — source of truth for the design tokens in `frontend/src/styles/tokens.css`): https://claude.ai/artifact/KXehay1DHmR2GVshuGG3td
- **Design system** (colors in both themes, type scale/fonts, spacing and radius — tokens and style only, no pages or components): https://claude.ai/artifact/HMEEdMvEjFowfXVGFDTuCJ

## Status

Stage 2 in progress: a React + TypeScript frontend running entirely on mock data (no backend yet). All core screens — Dashboard, My Work, Bug List, Project Tasks, Skills & Fix Requests, Intake Notes — are built and interactive.

## Structure

```
backend/    Go backend — placeholder until Stage 3
frontend/   React + TypeScript (Vite), mock-data demo frontend
```

## Running the frontend

```
cd frontend
npm install
npm run dev
```

- `npm run build` — production build
- `npm run check:colors` — guardrail: fails if any color is hardcoded outside `src/styles/tokens.css`
