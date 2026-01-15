# Переконайся що ти в папці time-tracker
cd time-tracker

# Створюємо або перезаписуємо README
cat > README.md << 'EOF'
# Time Tracker

A full-stack web application for tracking work hours across different projects.

## Features

### Time Entry Form
- Date picker (defaults to today's date)
- Project dropdown with 5 projects (Viso Internal, Client A, Client B, Personal Development, Research)
- Hours input field (0.1 - 24 hours)
- Work description textarea
- Save button with validation

### Entry History
- List of entries grouped by date
- Display format: Date | Project | Hours | Description
- Total hours per day
- Grand total across all entries
- Sorted by date (newest first)

### Validation
- Maximum 24 hours per calendar date
- All fields are required
- Hours must be a positive number (0.1 - 24)

## Tech Stack

**Frontend**
- React 18
- TypeScript
- Axios (HTTP client)
- date-fns (date formatting)

**Backend**
- NestJS
- Prisma ORM
- SQLite database
- class-validator (input validation)

## Installation & Setup

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### 1. Backend Setup
```bash
cd time-tracker-backend

# Install dependencies
npm install

# Run database migrations
npx prisma migrate dev

# Seed database with projects
npx prisma db seed

# Start backend server
npm run start:dev
```

Backend runs on **http://localhost:3001**

### 2. Frontend Setup

Open a new terminal:
```bash
cd time-tracker-frontend

# Install dependencies
npm install

# Start frontend app
npm start
```

Frontend runs on **http://localhost:3000**

### 3. Access the Application

Open http://localhost:3000 in your browser.

Make sure backend is running before starting frontend.

## Architecture

### Project Structure
```
time-tracker/
├── time-tracker-backend/       # NestJS backend
│   ├── src/
│   │   ├── prisma/            # Database service
│   │   ├── projects/          # Projects module (GET /projects)
│   │   ├── time-entries/      # Time entries module (GET/POST)
│   │   │   └── dto/           # Data validation schemas
│   │   ├── app.module.ts      # Main application module
│   │   └── main.ts            # Entry point, CORS config
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   └── seed.ts            # Initial data seeding
│   └── README.md
│
└── time-tracker-frontend/      # React frontend
    ├── src/
    │   ├── components/        # React components
    │   │   ├── TimeEntryForm/     # Form for adding entries
    │   │   └── TimeEntryHistory/  # List with grouping and totals
    │   ├── services/          # API client (axios)
    │   ├── types/             # TypeScript interfaces
    │   ├── utils/             # Helper functions (date formatting)
    │   ├── App.tsx            # Main component
    │   └── App.css            # Global styles
    └── README.md
```

### Separation of Concerns

**Backend (NestJS)**
- **Controllers**: Handle HTTP requests/responses
- **Services**: Contain business logic (validation, calculations)
- **DTOs**: Define and validate request data
- **Prisma**: Database operations and queries

**Frontend (React)**
- **Components**: UI rendering and user interactions
- **Services**: API communication layer
- **Types**: TypeScript interfaces for type safety
- **Utils**: Reusable helper functions

### Database Schema

**Project**
```
id          Int       @id @default(autoincrement())
name        String    @unique
createdAt   DateTime  @default(now())
```

**TimeEntry**
```
id          Int       @id @default(autoincrement())
date        DateTime
hours       Float     (0.1 - 24)
description String
projectId   Int       (foreign key → Project)
createdAt   DateTime  @default(now())
@@index([date])
```

## API Endpoints

### GET /projects
Returns list of all available projects.

**Response:**
```json
[
  {
    "id": 1,
    "name": "Viso Internal",
    "createdAt": "2026-01-15T12:00:00.000Z"
  }
]
```

### GET /time-entries
Returns all time entries with project details.

**Response:**
```json
[
  {
    "id": 1,
    "date": "2026-01-15T00:00:00.000Z",
    "hours": 8,
    "description": "Implemented backend API",
    "projectId": 1,
    "project": {
      "id": 1,
      "name": "Viso Internal"
    }
  }
]
```

### POST /time-entries
Creates a new time entry.

**Request:**
```json
{
  "date": "2026-01-15",
  "projectId": 1,
  "hours": 8,
  "description": "Worked on time tracker"
}
```

**Validation:**
- Checks if project exists
- Validates that total hours for the date don't exceed 24
- All fields are required
- Hours must be between 0.1 and 24

**Error Response:**
```json
{
  "statusCode": 400,
  "message": "Cannot exceed 24 hours per day. Current: 20h, trying to add: 5h"
}
```

## Code Quality

### TypeScript
- Strict typing enabled
- Interfaces for all data structures
- No `any` types used
- Proper type annotations throughout

### Naming Conventions
- Clear, descriptive variable names: `totalHours`, `existingEntries`, `groupedEntries`
- Consistent function naming: `calculateTotalHours()`, `groupEntriesByDate()`
- No magic numbers: constants defined (`MAX_HOURS_PER_DAY = 24`)

### Error Handling
- Try-catch blocks for all async operations
- User-friendly error messages
- Backend validation errors passed to frontend
- Empty state handling

### Code Comments
All files include comments explaining:
- What each function does
- Complex logic and algorithms
- Why certain decisions were made

## Testing the Application

### Scenario 1: Add Entry
1. Select project from dropdown
2. Enter hours (e.g., 8)
3. Enter description
4. Click Save
5. Entry appears in history below

### Scenario 2: 24-Hour Validation
1. Add entry with 20 hours for today
2. Try to add 5 more hours for today
3. Should display error: "Cannot exceed 24 hours per day"

### Scenario 3: View Totals
1. Add multiple entries for different dates
2. History shows entries grouped by date
3. Daily total shown for each date
4. Grand total displayed at top

## Development Tools

- **Prisma Studio**: `npx prisma studio` - Visual database browser
- **Browser DevTools**: F12 for debugging frontend
- **VS Code**: Recommended IDE with TypeScript support

## Troubleshooting

**"Failed to load projects"**
- Ensure backend is running on port 3001
- Check if database is seeded: `npx prisma db seed`
- Verify CORS is enabled in backend

**"Cannot connect to backend"**
- Check backend console for errors
- Verify `api.ts` has correct URL: `http://localhost:3001`
- Check if port 3001 is available

**Database issues**
- Delete `dev.db` file and run migrations again
- Re-run seed: `npx prisma db seed`

**GitHub Repository:** https://github.com/elina4675/time-tracker

---

Created for Viso.ai Technical Assessment  
January 2026