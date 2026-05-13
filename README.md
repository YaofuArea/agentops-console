# AgentOps Console

An enterprise AI agent developer platform for teams to configure, test, approve, and deploy agent workflows across environments.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2-764ABC?logo=redux&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

---

## Screenshots

| Dashboard | Workflow Editor |
|---|---|
| ![Dashboard](screenshots/dashboard.png) | ![Workflow Editor](screenshots/editor.png) |

| Execution Monitor | Evaluation Dashboard |
|---|---|
| ![Execution](screenshots/execution.png) | ![Evaluation](screenshots/evaluation.png) |

| Deployments & Approval Gates | Audit Logs |
|---|---|
| ![Deployments](screenshots/deployments.png) | ![Audit](screenshots/audit.png) |

---

## Features

### Workflow Builder
- **Visual workflow editor** powered by React Flow — drag, connect, and configure LLM, tool, retrieval, condition, input, and output nodes
- Draft → Staging → Production **environment lifecycle** with isolated configs per env
- One-click **deploy / promote** workflow between environments

### Permission-Aware RBAC
- Four roles: `viewer`, `developer`, `approver`, `admin`
- Fine-grained permission matrix controls which UI actions are visible and callable
- Demo role-switching in Settings to see how the UI adapts in real-time
- Org-level isolation — each organization sees only its own workflows and runs

### Deployment Approval Gates
- Deployment requests require reviewer approval before reaching production
- Approval modal with notes, production-environment warnings, and audit trail
- One-click **rollback** to any previous deployed version
- Full deployment history with status tracking (`pending_approval → approved → deployed → rolled_back`)

### Real-Time Execution Monitoring
- Split-panel run list with live status dots and badge-filtered environment view
- **Step-level trace** with per-node latency, token usage, and model version
- **WebSocket/SSE streaming** — new runs appear automatically without refresh
- Live log stream with keyword filter, retry and cancel actions per run

### Evaluation Dashboard
- Compare **prompt versions × model versions** across pass rate, latency, and cost
- Interactive charts: pass rate trend, latency distribution, latency-vs-pass-rate scatter
- **Regression flag** detection with visual callout on trend chart
- Sub-200ms render performance validated on 10,000+ simulated evaluation cases

### Audit Logs
- Immutable, searchable log of every action (workflow edits, deployment approvals, run cancellations)
- Captures user, timestamp, resource, resource ID, and IP address
- Color-coded action badges for quick scanning

---

## Tech Stack

| Layer | Library |
|---|---|
| UI Framework | React 19 + TypeScript 6 |
| State Management | Redux Toolkit + RTK Query |
| Routing | React Router v7 |
| Workflow Canvas | React Flow 11 |
| Component Primitives | Radix UI |
| Styling | Tailwind CSS v3 |
| Charts | Recharts |
| Icons | Lucide React |
| Date Utilities | date-fns |
| E2E Testing | Cypress 15 |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Install & Run

```bash
git clone https://github.com/YaofuArea/agentops-console.git
cd agentops-console
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
src/
├── app/                    # Redux store and typed hooks
├── components/
│   ├── layout/             # AppLayout, Sidebar, Header
│   └── ui/                 # Badge, Button, Card, MetricCard, StatusDot
├── features/
│   ├── auth/               # authSlice + RBAC permission matrix
│   ├── execution/          # executionSlice (live run state)
│   ├── notifications/      # notificationSlice
│   └── ui/                 # uiSlice (sidebar, environment switcher)
├── pages/
│   ├── Dashboard/          # Metrics overview + charts + recent runs
│   ├── Workflows/          # Card grid + React Flow editor + AgentNode
│   ├── Execution/          # Split-panel run monitor + live log
│   ├── Evaluation/         # Pass rate, latency, cost dashboards
│   ├── Deployments/        # Approval gates + rollback management
│   ├── Audit/              # Searchable audit log table
│   └── Settings/           # Profile, org, notifications + role switcher
├── services/
│   ├── api.ts              # RTK Query endpoints (18 CRUD operations)
│   ├── mockData.ts         # Realistic seeded demo data
│   └── websocket.ts        # Mock WebSocket service for live events
└── types/
    └── index.ts            # All domain types
cypress/
└── e2e/                    # E2E tests for all critical workflows
    ├── dashboard.cy.ts
    ├── workflows.cy.ts
    ├── deployments.cy.ts   # Approval, reject, rollback flows
    ├── execution.cy.ts
    ├── evaluation.cy.ts
    ├── audit.cy.ts
    └── settings.cy.ts      # RBAC role-switching behavior
```

---

## RBAC Permission Matrix

| Permission | viewer | developer | approver | admin |
|---|:---:|:---:|:---:|:---:|
| View workflows | ✓ | ✓ | ✓ | ✓ |
| Create / edit workflows | | ✓ | ✓ | ✓ |
| Delete workflows | | | | ✓ |
| Request deployment | | ✓ | ✓ | ✓ |
| Approve / reject deployment | | | ✓ | ✓ |
| Rollback deployment | | | ✓ | ✓ |
| Trigger / cancel runs | | ✓ | ✓ | ✓ |
| View audit logs | | | ✓ | ✓ |
| Manage settings / users | | | | ✓ |

---

## Running E2E Tests

Start the dev server first, then in a separate terminal:

```bash
# Interactive mode
npm run cy:open

# Headless CI mode
npm run cy:run
```

Tests cover: dashboard metrics, workflow CRUD, approval/reject/rollback flows, role-based visibility, execution monitoring, evaluation regression detection, and audit log search.

---

## Architecture Notes

- **RTK Query** handles all server state — automatic caching, background refetching, and tag-based cache invalidation
- **Mock WebSocket service** (`wsService`) emits live `run.started`, `run.step.completed`, `run.log`, and `run.completed` events every 8 seconds, updating Redux state for real-time UI updates without a backend
- **Permission checks** are performed at the component level using `hasPermission(user.role, permission)` — no hidden routes, just conditional rendering and disabled controls
- **React Flow** custom `AgentNode` component color-codes nodes by type (LLM, Tool, Retrieval, Condition, Input, Output) and displays model shortname inline

---

## License

MIT
