# Frontend

React app for tracking time entries

## Setup
```bash
npm install
npm start
```

Opens on http://localhost:3000

Backend must be running on port 3001

## What's inside

**TimeEntryForm** - form to add entries
- Loads projects from API
- Date picker defaults to today
- Hours input (0.1-24)
- Shows errors if something fails

**TimeEntryHistory** - list of all entries
- Groups by date
- Shows daily totals
- Grand total at top
- Refreshes when you add an entry

**api.ts** - axios wrapper for HTTP calls

**types/** - TypeScript interfaces

**utils/** - date formatting helpers

## API calls

All go to `http://localhost:3001`:
```typescript
// Get projects
GET /projects

// Get all entries
GET /time-entries

// Create entry
POST /time-entries
{
  "date": "2026-01-15",
  "projectId": 1,
  "hours": 8,
  "description": "Did stuff"
}
```

## How it works

1. App.tsx has a counter that triggers refresh
2. When form saves successfully, it increments the counter
3. History component watches that counter and reloads when it changes

Simple parent-child communication

## Styling

Just CSS, no library. Each component has its own CSS file

## If it breaks

Check browser console (F12), usually means backend isn't running or CORS issue