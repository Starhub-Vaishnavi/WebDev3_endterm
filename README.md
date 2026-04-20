# CribOS

CribOS is a Gen Z household command center for roommates and families. It brings chores, grocery planning, snack ownership, shared expenses, and household reminders into one dashboard.

## Problem Statement

People living together often manage household responsibilities through scattered chats, memory, and last-minute reminders. This causes forgotten chores, unfair workload distribution, duplicated grocery purchases, missing personal snacks, and unclear expense splits.

CribOS solves this by giving every household a shared dashboard where members can assign work, track fairness, use limited Not It passes, protect snacks, manage budgets, and schedule household events.

## Target Users

- Students sharing flats or hostel rooms
- Roommates and paying guests
- Families managing recurring household work
- Young working professionals sharing apartments

## Core Features

- Authentication-ready flow with protected routes
- Household dashboard with live overview cards
- Weekly chore planner with CRUD
- Limited Not It button for chore swap requests
- Chore fairness score using completed points
- Grocery list with purchased state
- Snack Thief Tracker with ownership and incident logs
- Budget manager with expenses, split context, and category totals
- Household calendar with reminders, bills, guests, and cleaning events
- Roommate roster with Not It passes and chore points
- Demo-mode persistence using localStorage
- Firebase-ready configuration file for Auth and Firestore integration

## Tech Stack

- React + Vite
- React Router
- Context API
- Firebase SDK
- Recharts
- date-fns
- Lucide React
- CSS modules through app-level CSS

## React Concepts Used

- Functional components
- Props and component composition
- `useState` for forms and UI state
- `useEffect` through localStorage persistence hook
- Conditional rendering for alerts, empty states, and statuses
- Lists and keys across chores, snacks, expenses, groceries, events, and members
- Lifting state through context actions
- Controlled components for every form
- React Router protected pages
- Context API for auth and household state
- `useMemo` for fairness, budget, sorting, and derived data
- React.lazy and Suspense for route-level lazy loading

## Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Check code quality:

```bash
npm run lint
```

## Firebase Setup

The app runs immediately in demo mode. To connect Firebase, create a `.env` file using `.env.example`, then add your Firebase web app credentials.

Required services:

- Firebase Authentication
- Cloud Firestore

Suggested collections:

- `users`
- `households`
- `chores`
- `groceries`
- `snacks`
- `snackLogs`
- `expenses`
- `calendarEvents`

## Demo Flow

1. Open the app and enter the demo dashboard.
2. Add a chore from the Chores page.
3. Click Not It on a chore and accept the swap as another member.
4. Watch the Fairness Score update when chores are marked done.
5. Add or report a snack from Snack Vault.
6. Add expenses from Budget and toggle settlement status.
7. Add a household calendar event.

## Project Pitch

CribOS is a shared household dashboard that solves real roommate coordination problems by combining chores, fairness tracking, grocery planning, snack ownership, budget splitting, and calendar reminders into one authenticated React application.
