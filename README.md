# HR Workflow Designer
> Tredence Analytics — Full Stack Engineering Intern Case Study

Visual drag-and-drop HR workflow builder built with React, TypeScript, React Flow, and Zustand.

## How to Run
npm install && npm run dev → http://localhost:5173

## Run Tests
npx jest --config jest.config.cjs

## Architecture
- types/index.ts — all TypeScript interfaces defined first
- store/workflowStore.ts — Zustand with live validation + undo/redo
- api/mockApi.ts — GET /automations + POST /simulate (BFS)
- utils/validation.ts — pure graph validation (cycle detection, DFS)
- components/nodes/ — 5 custom React Flow nodes with visual error rings
- components/forms/ — NodeFormPanel switching on node.type
- components/sidebar/ — drag palette + templates tab
- components/sandbox/ — simulation panel with actionable fix hints

## Features
- Drag-and-drop workflow canvas
- 5 node types: Start, Task, Approval, Automated Step, End
- Live validation on every change
- Undo/Redo (50 steps, Ctrl+Z / Ctrl+Y)
- Visual error rings on disconnected nodes
- 3 pre-built templates (Onboarding, Leave Approval, Doc Verification)
- Employee login verification
- Export workflow as JSON
- 10 unit tests — all passing

## Design Decisions
- Types defined before components — enforces clean data contracts
- Single NodeFormPanel with switch — adding new node type = 1 file + 1 case
- Zustand over Context — granular subscriptions, no unnecessary re-renders
- Pure validation function — side-effect free, trivially testable

## What I'd Add With More Time
- FastAPI backend + PostgreSQL for workflow persistence
- JWT authentication replacing mock employee IDs
- WebSocket real-time collaboration
- Auto-layout using Dagre
- Import JSON to reload saved workflows
- Storybook component documentation
- Cypress E2E tests for drag-drop flows
