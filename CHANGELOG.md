# Changelog

All notable changes to TaskFlow. Versions follow `0.<phase>.<patch>`.

## Phase 2: Task Management

### 0.2.4 (Step 5): Lists, filters and views
- Create and delete task lists (tasks of a deleted list move to Inbox)
- Filter by list and priority; sort by due date or priority
- Inbox, Today and Upcoming pages
- Dashboard connected to real task data

### 0.2.3 (Step 4): Subtasks and English UI
- Subtasks up to two levels, with progress count
- Deleting a parent task also deletes its subtasks
- All Malay text changed to English; dates use `en-MY`
- Database policies renamed to English (manual SQL)

### 0.2.2 (Step 3): Task details
- Task description, priority and due date
- Overdue indicator
- Due dates stored in UTC, shown in device timezone

### 0.2.1 (Step 2): Task CRUD
- Tasks page: add, edit, delete and complete tasks
- Delete confirmation and completed section

### 0.2.0 (Step 1): Task data layer
- `task_lists` and `tasks` tables with Row Level Security
- Dexie (IndexedDB) local database
- Task service with soft delete

## Phase 1: Foundation

### 0.1.6 (Step 7): PWA and deployment
- Web app manifest and icons
- Cloudflare Workers config with SPA fallback
- Pinned Node version

### 0.1.5 (Step 6): Dashboard
- Greeting from user profile and current date
- Progress bar, summary cards and shortcuts

### 0.1.4 (Step 5): Authentication
- Email and password sign in, sign out
- Protected routes and persistent session

### 0.1.3 (Step 4): Supabase setup
- `profiles` table with Row Level Security
- Automatic profile creation for new users
- Supabase client using publishable key

### 0.1.2 (Step 3): Routing and layout
- React Router
- Sidebar on desktop, bottom navigation on mobile

### 0.1.1 (Step 2): Styling and theme
- Tailwind CSS v4 and shadcn/ui base
- Light, dark and system themes
- `@/` import alias

### 0.1.0 (Step 1): Project setup
- Vite, React and TypeScript with Oxlint
- Modular folder structure
- `.env.example` and `.gitignore`
