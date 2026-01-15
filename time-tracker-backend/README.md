cat > README.md << 'EOF'
# Time Tracker

A simple time tracking app where you can log work hours on different projects and see your history

## What it does
- add time entries with date, project, hours, and description
- see all your entries grouped by date
- shows daily totals and grand total
- validates that you don't log more than 24 hours per day

## How to run

### Backend
```bash
cd time-tracker-backend
npm install
npx prisma migrate dev
npx prisma db seed
npm run start:dev
```
Backend runs on http://localhost:3001

### Frontend
```bash
cd time-tracker-frontend
npm install
npm start
```
Frontend runs on http://localhost:3000

## Tech used

**Backend:** NestJS, Prisma, SQLite  
**Frontend:** React, TypeScript

## API

- `GET /projects` - get all projects
- `GET /time-entries` - get all entries
- `POST /time-entries` - create new entry

## Project structure
```
time-tracker/
├── time-tracker-backend/
│   ├── src/
│   │   ├── projects/
│   │   ├── time-entries/
│   │   └── prisma/
│   └── prisma/
│       └── schema.prisma
└── time-tracker-frontend/
    └── src/
        ├── components/
        ├── services/
        └── types/
```

## Database

Two tables: `Project` and `TimeEntry`

TimeEntry has:
- date
- hours (0.1 to 24)
- description
- projectId (foreign key)

Validation enforces max 24 hours per day
EOF