# SOFTWARE DEVELOPMENT PROPOSAL
# TASKFLOW
## Personal Productivity & Life Management System

**Document Type:** Software Architecture & Development Proposal  
**Project Name:** TaskFlow  
**Project Category:** Personal Productivity and Task Management System  
**Version:** 1.0  
**Date:** 27 December 2026  
**Development Approach:** Progressive Web Application (PWA), Serverless & Cloud-Based Architecture  
**Hosting Strategy:** Free-Tier Cloud Hosting

---

# 1. EXECUTIVE SUMMARY

## 1.1 Project Overview

TaskFlow is a cross-platform personal productivity and life management application designed to centralise task management, note-taking, reminders, checklists, scheduling and personal organisation within a single application.

The primary objective of this project is to develop an integrated productivity platform inspired by existing applications such as TickTick, Notion and Linear, while providing a lightweight, responsive and customisable experience.

The application will support multiple devices, including:

- Windows laptops and desktop computers.
- Android smartphones and tablets.
- Apple iPad.
- Apple iPhone.

TaskFlow will be developed using Progressive Web Application (PWA) technology, allowing users to access and install the application through supported browsers without developing separate native applications for each platform.

The system will use a serverless architecture to minimise infrastructure requirements and operational costs. Supabase will provide database, authentication and real-time capabilities, while Cloudflare will provide application hosting and background processing.

The initial development target is a single-user personal productivity application, with an architecture that can be extended to support multiple users in future releases.

## 1.2 Project Objectives

The objectives of TaskFlow are:

1. To centralise personal and professional tasks within a single application.
2. To provide comprehensive task management, including priorities, subtasks, deadlines and recurring tasks.
3. To provide a dedicated note-taking and knowledge management module.
4. To implement reminders and notification capabilities across supported devices.
5. To provide calendar-based task scheduling and deadline management.
6. To support offline access and automatic synchronisation between devices.
7. To provide an intuitive and responsive interface for desktop and mobile devices.
8. To minimise hosting and infrastructure expenses through free-tier cloud services.
9. To establish a scalable software architecture that supports future functionality and enhancements.

## 1.3 Project Scope

The initial system will consist of eight primary modules:

1. Dashboard.
2. Task Management.
3. Notes Management.
4. Calendar.
5. Reminder and Notifications.
6. Habit Tracker.
7. Productivity Tools.
8. System Settings.

Advanced capabilities such as AI assistance, intelligent task planning and collaboration features may be introduced in subsequent development phases.

---

# 2. FUNCTIONAL REQUIREMENTS

## 2.1 Dashboard Module

The dashboard will serve as the main entry point of the application.

Its purpose is to provide users with an overview of their daily activities, pending responsibilities and upcoming deadlines.

### Functional requirements

- Display tasks scheduled for the current day.
- Display overdue tasks.
- Display upcoming tasks.
- Highlight urgent and high-priority tasks.
- Provide a quick task creation function.
- Display daily task completion progress.
- Provide shortcuts to frequently accessed modules.
- Display relevant productivity statistics.

## 2.2 Task Management Module

The task management module will provide comprehensive functionality for creating, organising and tracking tasks.

### Functional requirements

- Create, edit and delete tasks.
- Mark tasks as completed or pending.
- Create subtasks and nested checklists.
- Assign priority levels.
- Assign start dates and due dates.
- Set task descriptions.
- Support recurring tasks.
- Attach files where supported.
- Assign tasks to categories or lists.
- Apply tags to tasks.
- Pin or star important tasks.
- Display task completion timestamps.
- Support task sorting and filtering.

### Priority classification

| Priority | Description |
|---|---|
| None | No priority assigned |
| Low | Low-priority responsibility |
| Medium | Normal task |
| High | Important task |
| Urgent | Requires immediate attention |

## 2.3 Notes Management Module

The Notes module will provide a centralised environment for storing personal information, technical references, ideas and general documentation.

### Functional requirements

- Create, edit and delete notes.
- Support rich-text editing.
- Support Markdown formatting.
- Organise notes into folders.
- Assign tags to notes.
- Search notes by title and content.
- Pin important notes.
- Support attachments.
- Convert notes into actionable tasks.
- Automatically record creation and modification timestamps.

Notes will be maintained independently from tasks so that users can store information without necessarily creating an associated task.

## 2.4 Calendar Module

The Calendar module will provide a visual representation of scheduled tasks and deadlines.

### Functional requirements

- Daily calendar view.
- Weekly calendar view.
- Monthly calendar view.
- Display tasks according to scheduled dates.
- Display upcoming deadlines.
- Support drag-and-drop task scheduling.
- Navigate between calendar periods.
- Display recurring tasks.
- Provide direct access to task details.

## 2.5 Reminder and Notification Module

This module will manage scheduled reminders and deliver notifications to supported devices.

### Functional requirements

- Create reminders for individual tasks.
- Support multiple reminders per task.
- Deliver browser push notifications.
- Display overdue task notifications.
- Support reminder snoozing.
- Track notification delivery status.
- Prevent duplicate notification delivery.
- Manage device notification subscriptions.
- Provide notification preferences.

## 2.6 Habit Tracker Module

The Habit Tracker module will allow users to monitor recurring personal activities and routines.

### Functional requirements

- Create daily habits.
- Create weekly habits.
- Define personal goals.
- Record habit completion.
- Track consecutive completion streaks.
- Display habit statistics.
- Monitor long-term progress.

## 2.7 Productivity Module

This module will provide additional tools to improve personal productivity.

### Functional requirements

- Pomodoro timer.
- Eisenhower Matrix.
- Task completion analytics.
- Weekly productivity reports.
- Productivity statistics.
- Task prioritisation assistance.

## 2.8 System Settings Module

The Settings module will provide application configuration and account management functionality.

### Functional requirements

- Profile management.
- Light, dark and system themes.
- Device management.
- Notification preferences.
- Data export in JSON and CSV formats.
- Backup and restore functionality.
- Account configuration.
- Application preferences.

---

# 3. PROPOSED TECHNOLOGY STACK

The proposed technology stack prioritises development simplicity, low operational costs, cross-platform compatibility and maintainability.

## 3.1 Frontend Technology

### React + TypeScript + Vite

React will be used to develop the application interface, while TypeScript will provide static typing and improve code maintainability.

Vite will be used as the frontend development and build tool.

Responsibilities:

- Application rendering.
- User interface management.
- Component-based architecture.
- Application routing.
- State management.
- Form handling.
- Client-side validation.
- Integration with backend services.

Official references:

- React: https://react.dev/
- Vite: https://vite.dev/

## 3.2 UI Framework and Styling

### Tailwind CSS + shadcn/ui

Tailwind CSS will provide utility-based styling, while shadcn/ui will provide reusable interface components.

Responsibilities:

- Responsive layouts.
- Reusable UI components.
- Consistent design system.
- Modal dialogs.
- Navigation components.
- Form controls.
- Task cards and lists.
- Calendar interfaces.

Official reference:

https://ui.shadcn.com/

## 3.3 Backend and Database

### Supabase

Supabase will serve as the primary backend platform.

It provides PostgreSQL database services, authentication, APIs, real-time capabilities and file storage.

Responsibilities:

- User authentication.
- Database management.
- Data persistence.
- Real-time synchronisation.
- Row Level Security.
- File storage.
- Backend API access.

Official reference:

https://supabase.com/

## 3.4 Local Storage and Offline Support

### Dexie.js + IndexedDB

Dexie.js will provide a structured interface for interacting with IndexedDB.

The local database will support offline task creation, editing and retrieval.

Responsibilities:

- Local task storage.
- Offline note storage.
- Temporary data persistence.
- Synchronisation queue management.
- Cached application data.
- Offline-first functionality.

Official reference:

https://dexie.org/

## 3.5 Application Hosting

### Cloudflare Pages

Cloudflare Pages will host the frontend application.

Responsibilities:

- Static application hosting.
- Deployment from GitHub.
- HTTPS support.
- Application distribution.
- Custom domain support where configured.

Official reference:

https://pages.cloudflare.com/

## 3.6 Background Processing

### Cloudflare Workers

Cloudflare Workers will handle lightweight server-side operations.

Responsibilities:

- Scheduled reminder processing.
- Web Push notification delivery.
- Background task execution.
- Server-side API operations.
- Scheduled maintenance activities.

Official reference:

https://workers.cloudflare.com/

## 3.7 Notification Technology

### Web Push API

The Web Push API will provide browser-based push notification functionality.

The implementation will use:

- Service Workers.
- Push API.
- Notification API.
- VAPID authentication.
- Device push subscriptions.

Notifications will be delivered through supported browser and operating system capabilities.

## 3.8 Version Control

### GitHub

GitHub will be used for source code management and deployment integration.

Responsibilities:

- Source code version control.
- Branch management.
- Issue tracking.
- Development collaboration.
- Deployment automation.
- Project documentation.

---

# 4. SYSTEM ARCHITECTURE

## 4.1 Architectural Overview

TaskFlow will adopt a serverless and client-server architecture.

The application will be delivered through a Progressive Web Application, while backend functionality will be provided through managed cloud services.

The architecture consists of the following layers:

1. Presentation Layer.
2. Application Layer.
3. Local Data Layer.
4. API and Integration Layer.
5. Backend and Database Layer.
6. Background Processing Layer.
7. Notification Delivery Layer.

## 4.2 High-Level Architecture

```text
+--------------------------------------------------+
|                  CLIENT DEVICES                  |
|                                                  |
|  Windows Laptop | Android | iPad | iPhone        |
+--------------------------------------------------+
                       |
                       v
+--------------------------------------------------+
|             PROGRESSIVE WEB APPLICATION         |
|                                                  |
|               React + TypeScript                 |
|                                                  |
|  Dashboard | Tasks | Notes | Calendar            |
|  Reminders | Habits | Productivity | Settings   |
+--------------------------------------------------+
                       |
                       v
+--------------------------------------------------+
|                LOCAL DATA LAYER                  |
|                                                  |
|              Dexie.js + IndexedDB                |
|                                                  |
|  Offline Cache | Local Data | Sync Queue         |
+--------------------------------------------------+
                       |
                       v
+--------------------------------------------------+
|              SUPABASE BACKEND                    |
|                                                  |
|  Authentication | REST API | Realtime            |
|                                                  |
|  PostgreSQL | Storage | Row Level Security       |
+--------------------------------------------------+
                       |
                       v
+--------------------------------------------------+
|            CLOUDFLARE WORKERS                    |
|                                                  |
|  Scheduled Jobs | Reminder Processing            |
|  Push Notifications | Background Operations      |
+--------------------------------------------------+
                       |
                       v
+--------------------------------------------------+
|             NOTIFICATION DELIVERY                |
|                                                  |
|  Windows | Android | iPhone | iPad               |
+--------------------------------------------------+
```

**Architectural note:** Supabase and Cloudflare are separate managed services connected through APIs. The diagram represents the logical processing flow rather than a requirement that every application request passes through Cloudflare Workers.

## 4.3 Layer Responsibilities

| Layer | Responsibilities |
|---|---|
| Presentation Layer | User interface and navigation |
| Application Layer | Task, notes and calendar business logic |
| Local Data Layer | Offline storage and local synchronisation |
| API Layer | Communication with backend services |
| Backend Layer | Authentication and database operations |
| Background Layer | Scheduled reminders and notifications |
| Notification Layer | Push notification delivery |

## 4.4 Application Architecture Principles

The application should follow these principles:

- Separation of concerns.
- Reusable components.
- Modular development.
- Centralised business logic.
- Service-based data access.
- Secure API communication.
- Offline-first data management.
- Scalable database design.
- Minimal infrastructure dependencies.

Business logic must not be implemented directly inside UI components.

Instead, the application should use dedicated service and repository layers to handle database access and business operations.

This separation will improve maintainability, testing and future extensibility.

---

# 5. DATABASE ARCHITECTURE

## 5.1 Database Selection

PostgreSQL will be used as the primary relational database through Supabase.

The database structure will support relationships between users, task lists, tasks, notes, tags, reminders and device subscriptions.

The initial database design will support a single-user application while retaining the ability to expand into a multi-user architecture.

## 5.2 Proposed Database Tables

### A. profiles

Stores user profile information.

| Column | Data Type | Description |
|---|---|---|
| id | UUID | Primary key, linked to auth.users |
| display_name | TEXT | User display name |
| avatar_url | TEXT | Profile image |
| timezone | TEXT | User timezone |
| created_at | TIMESTAMPTZ | Creation timestamp |

### B. task_lists

Stores task categories and folders.

| Column | Data Type | Description |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | Owner reference |
| name | TEXT | List name |
| color | TEXT | List colour |
| position | INTEGER | Display ordering |
| created_at | TIMESTAMPTZ | Creation timestamp |

### C. tasks

Stores the main task records.

| Column | Data Type | Description |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | Owner reference |
| list_id | UUID | Task list reference |
| parent_id | UUID | Parent task reference, nullable |
| title | TEXT | Task title |
| description | TEXT | Task description |
| status | TEXT | Task status |
| priority | INTEGER | Priority level |
| due_at | TIMESTAMPTZ | Due date |
| start_at | TIMESTAMPTZ | Start date |
| is_starred | BOOLEAN | Important task indicator |
| recurrence_rule | TEXT | Recurrence configuration |
| position | INTEGER | Display ordering |
| created_at | TIMESTAMPTZ | Creation timestamp |
| updated_at | TIMESTAMPTZ | Last modification |
| completed_at | TIMESTAMPTZ | Completion timestamp |

### D. tags

Stores user-defined tags.

| Column | Data Type | Description |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | Owner reference |
| name | TEXT | Tag name |
| color | TEXT | Tag colour |

### E. task_tags

Defines the many-to-many relationship between tasks and tags.

| Column | Data Type | Description |
|---|---|---|
| task_id | UUID | Task reference |
| tag_id | UUID | Tag reference |

### F. notes

Stores standalone notes.

| Column | Data Type | Description |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | Owner reference |
| title | TEXT | Note title |
| content | TEXT | Note content |
| created_at | TIMESTAMPTZ | Creation timestamp |
| updated_at | TIMESTAMPTZ | Last modification |

### G. reminders

Stores task reminder configurations.

| Column | Data Type | Description |
|---|---|---|
| id | UUID | Primary key |
| task_id | UUID | Task reference |
| remind_at | TIMESTAMPTZ | Reminder time |
| status | TEXT | Reminder status |
| sent_at | TIMESTAMPTZ | Delivery timestamp |

### H. push_subscriptions

Stores browser and device push subscriptions.

| Column | Data Type | Description |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | Owner reference |
| endpoint | TEXT | Push endpoint |
| p256dh | TEXT | Public encryption key |
| auth | TEXT | Authentication secret |
| device_name | TEXT | Device identifier |
| created_at | TIMESTAMPTZ | Registration timestamp |

## 5.3 Database Relationship Design

```text
auth.users
    |
    +---- profiles
    |
    +---- task_lists
    |         |
    |         +---- tasks
    |                 |
    |                 +---- subtasks
    |                 |
    |                 +---- reminders
    |                 |
    |                 +---- task_tags
    |
    +---- tags
    |
    +---- notes
    |
    +---- push_subscriptions
```

Additional relationship:

- A user can own multiple task lists.
- A task list can contain multiple tasks.
- A task can contain multiple subtasks.
- A task can have multiple reminders.
- A task can have multiple tags.
- A tag can be associated with multiple tasks.
- A user can create multiple notes.
- A user can register multiple devices.

## 5.4 Database Security

Supabase Row Level Security (RLS) must be enabled for all user-owned tables.

Security requirements:

1. Every user-owned record must have an associated `user_id`.
2. Users may only retrieve their own records.
3. Users may only modify their own records.
4. Users may only delete their own records.
5. Backend operations must validate ownership.
6. Supabase service-role credentials must never be exposed in frontend code.
7. Database access must follow least-privilege principles.

---

# 6. OFFLINE-FIRST AND SYNCHRONISATION ARCHITECTURE

## 6.1 Offline Support

TaskFlow will implement an offline-first approach to ensure basic functionality remains available when internet connectivity is unavailable.

IndexedDB will store local application data.

Users should be able to:

- View previously synchronised tasks.
- Create new tasks.
- Edit existing tasks.
- Complete tasks.
- Create and edit notes.
- View cached information.

## 6.2 Synchronisation Workflow

```text
User performs an action
          |
          v
Save changes to IndexedDB
          |
          v
Add operation to Sync Queue
          |
          v
Check internet connection
          |
     +----+----+
     |         |
   Offline   Online
     |         |
     v         v
Keep data   Send changes
locally     to Supabase
               |
               v
          Validate changes
               |
               v
          Update database
               |
               v
          Confirm sync
               |
               v
          Update local state
```

## 6.3 Conflict Resolution

The application must handle cases where the same task is modified on different devices.

Proposed mechanisms:

- Track `updated_at` timestamps.
- Maintain a version number for each task.
- Detect concurrent modifications.
- Avoid blindly overwriting newer data.
- Provide a conflict resolution mechanism when necessary.

A simple last-write-wins strategy may be used initially, but version-based conflict detection is recommended for improved reliability.

## 6.4 Realtime Synchronisation

Supabase Realtime may be used to notify connected devices when database records change.

This allows updates made on one device to appear on other connected devices without requiring manual refresh.

---

# 7. REMINDER AND NOTIFICATION ARCHITECTURE

## 7.1 Notification Technology

The reminder system will use:

- Cloudflare Workers.
- Cloudflare Cron Triggers.
- Web Push API.
- Service Workers.
- VAPID authentication.
- Supabase PostgreSQL.

## 7.2 Reminder Workflow

Example scenario:

A user creates a task:

Task: Submit Monthly Report  
Due Date: 28 December 2026  
Reminder: 28 December 2026, 9:00 AM

Processing workflow:

1. The user creates a task and reminder.
2. Task and reminder records are saved in Supabase.
3. Cloudflare Cron Trigger executes the reminder worker periodically.
4. The worker identifies reminders that are due.
5. The worker retrieves the relevant push subscriptions.
6. The worker sends Web Push notifications.
7. Notification delivery status is updated.
8. The system prevents duplicate processing.

## 7.3 Notification Architecture

```text
Supabase PostgreSQL
        |
        v
Cloudflare Cron Trigger
        |
        v
Reminder Processing Worker
        |
        v
Retrieve Due Reminders
        |
        v
Retrieve Device Subscriptions
        |
        v
Web Push API
        |
        v
Registered Devices
        |
        v
Update Notification Status
```

## 7.4 Platform Compatibility

The application should support browser-based notifications on compatible devices.

For iPhone and iPad:

- The application must be installed through Add to Home Screen.
- The application must be launched from its Home Screen icon.
- The user must grant notification permission.
- The application must implement the appropriate Service Worker and Web Push functionality.

Web Push support is available on iOS and iPadOS 16.4 and later for eligible Home Screen web applications.

Notifications may be subject to operating system restrictions, browser support and device settings.

## 7.5 Notification Reliability

The system must not rely exclusively on JavaScript timers running inside an open browser.

Browser processes may be suspended or terminated when the application is closed.

Server-side scheduling is therefore required to process reminders independently of the active client session.

---

# 8. HOSTING AND INFRASTRUCTURE ARCHITECTURE

## 8.1 Hosting Strategy

The project will adopt a free-tier hosting strategy.

The objective is to minimise infrastructure expenditure during development and initial personal usage.

No dedicated VPS or continuously running backend server is required for the proposed architecture.

## 8.2 Proposed Hosting Services

| Component | Platform | Purpose |
|---|---|---|
| Frontend | Cloudflare Pages | Application hosting |
| Database | Supabase | PostgreSQL |
| Authentication | Supabase | User authentication |
| Backend API | Supabase | Data operations |
| Realtime | Supabase | Live synchronisation |
| File Storage | Supabase | Attachments |
| Background Jobs | Cloudflare Workers | Scheduled operations |
| Push Notifications | Cloudflare Workers + Web Push | Notification delivery |
| Source Control | GitHub | Version management |
| Domain | Cloudflare Pages subdomain | Application access |

## 8.3 Estimated Hosting Cost

The initial deployment target is RM0 per month.

| Service | Initial Plan | Estimated Monthly Cost |
|---|---|---:|
| Cloudflare Pages | Free | RM0 |
| Supabase | Free | RM0 |
| Cloudflare Workers | Free | RM0 |
| GitHub | Free | RM0 |
| Default hosting domain | Free | RM0 |
| **Total** | | **RM0** |

A custom domain is optional and may require an additional purchase.

## 8.4 Free-Tier Considerations

The proposed hosting services have usage limits.

Supabase Free Plan reference limits have included:

- 500 MB PostgreSQL database storage.
- 1 GB file storage.
- 5 GB monthly egress.
- 50,000 monthly active users.
- Automatic pausing of inactive free projects after seven days.

Cloudflare Workers Free Plan has included:

- 100,000 requests per day.
- A 10 ms CPU execution limit per request.

Cloudflare Pages Free Plan has included:

- 500 builds per month.

These limits must be verified against the latest official pricing and service documentation before deployment.

Official references:

- Supabase: https://supabase.com/pricing
- Cloudflare Workers: https://workers.cloudflare.com/
- Cloudflare Pages: https://pages.cloudflare.com/

## 8.5 Hosting Limitations

The free-tier architecture is intended for:

- Personal projects.
- Development and testing.
- Lightweight application workloads.
- Limited personal data storage.
- Initial production usage.

The free-tier strategy does not guarantee unlimited usage, enterprise-grade availability or automatic disaster recovery.

Database backup and export mechanisms must be implemented separately.

---

# 9. APPLICATION FOLDER STRUCTURE

The proposed folder structure will follow a modular architecture.

```text
taskflow/
│
├── public/
│   ├── icons/
│   ├── manifest.webmanifest
│   └── favicon.ico
│
├── src/
│   │
│   ├── app/
│   │   ├── routes/
│   │   ├── providers/
│   │   └── layouts/
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── navigation/
│   │   ├── task/
│   │   └── common/
│   │
│   ├── modules/
│   │   ├── dashboard/
│   │   ├── tasks/
│   │   ├── notes/
│   │   ├── calendar/
│   │   ├── reminders/
│   │   ├── habits/
│   │   ├── productivity/
│   │   └── settings/
│   │
│   ├── services/
│   │   ├── supabase/
│   │   ├── task.service.ts
│   │   ├── note.service.ts
│   │   └── reminder.service.ts
│   │
│   ├── hooks/
│   ├── stores/
│   ├── lib/
│   ├── types/
│   └── styles/
│
├── supabase/
│   ├── migrations/
│   ├── seed.sql
│   └── config.toml
│
├── workers/
│   └── reminder-worker/
│       ├── src/
│       │   └── index.ts
│       └── wrangler.toml
│
├── tests/
│
├── .env.example
├── package.json
└── vite.config.ts
```

## 9.1 Folder Responsibilities

| Directory | Responsibility |
|---|---|
| public | Static assets and PWA resources |
| app | Application routing and providers |
| components | Reusable UI components |
| modules | Individual application modules |
| services | Backend integration and business operations |
| hooks | Reusable React hooks |
| stores | Application state management |
| lib | Shared utilities |
| types | TypeScript definitions |
| styles | Global styling |
| supabase | Database migrations and configuration |
| workers | Background processing |
| tests | Automated testing |

The modular structure will help prevent tightly coupled code and simplify future development.

---

# 10. UI/UX DESIGN PROPOSAL

## 10.1 Design Direction

The visual direction will combine design principles inspired by Linear, TickTick and Notion.

The interface should communicate simplicity, clarity and productivity.

## 10.2 Design Principles

1. Minimalist premium interface.
2. Consistent typography and spacing.
3. Light, dark and system themes.
4. Responsive layouts.
5. Clear visual hierarchy.
6. Minimal unnecessary animations.
7. Consistent iconography.
8. Accessible colour contrast.
9. Touch-friendly controls.
10. Efficient keyboard navigation.

## 10.3 Desktop Layout

The desktop interface should use a sidebar-based navigation layout.

Proposed navigation:

- Dashboard.
- Inbox.
- Today.
- Upcoming.
- Tasks.
- Notes.
- Calendar.
- Habits.
- Productivity.
- Settings.

The main content area will display the selected module.

## 10.4 Mobile Layout

The mobile interface should use a simplified navigation system.

Proposed bottom navigation:

- Home.
- Tasks.
- Calendar.
- Notes.
- Settings.

A Quick Add button should remain easily accessible.

The interface should adapt to smaller screen dimensions without sacrificing essential functionality.

## 10.5 Responsive Design

The application should support:

- Desktop screens.
- Laptop screens.
- Tablet screens.
- Smartphone screens.

All primary interactions must be optimised for mouse, keyboard and touchscreen usage.

---

# 11. SECURITY AND TECHNICAL REQUIREMENTS

## 11.1 Authentication and Authorisation

The application will use Supabase Authentication.

Security requirements:

- Secure authentication.
- Session management.
- Protected application routes.
- Row Level Security.
- User-specific data access.
- Secure logout.
- Secure password management.

## 11.2 API Security

- Never expose service-role keys in frontend code.
- Use environment variables for application configuration.
- Validate data before database operations.
- Enforce authorisation on the backend.
- Apply appropriate request limits.
- Protect background worker endpoints.
- Store push subscription credentials securely.

## 11.3 Data Protection

- Use HTTPS for communication.
- Restrict database access using RLS.
- Maintain user ownership relationships.
- Implement data export.
- Implement backup and restore procedures.
- Avoid storing unnecessary personal information.

## 11.4 Timezone Management

The system should use `Asia/Kuala_Lumpur` as the initial default timezone.

All timestamps should be stored in UTC.

Dates and times should be converted into the user's configured timezone when displayed.

This prevents scheduling inconsistencies across devices and timezones.

## 11.5 Data Backup

The application should provide:

- JSON data export.
- CSV task export.
- Manual backup.
- Restore functionality.
- Periodic external database backup where feasible.

Free-tier database hosting should not be treated as a complete backup solution.

---

# 12. DEVELOPMENT ROADMAP

The project will be developed incrementally.

Each phase should deliver a working and testable component before the next phase begins.

| Phase | Development Scope | Priority |
|---|---|---|
| Phase 1 | UI, authentication and dashboard | Critical |
| Phase 2 | Task CRUD, checklist and priority | Critical |
| Phase 3 | Notes, folders and tags | High |
| Phase 4 | Calendar and due dates | High |
| Phase 5 | Realtime synchronisation and offline support | High |
| Phase 6 | Reminders and Web Push | High |
| Phase 7 | Habits, Pomodoro and analytics | Medium |
| Phase 8 | AI assistant and intelligent task planning | Optional |

## 12.1 Phase 1 – Foundation

Deliverables:

- Project setup.
- React and TypeScript configuration.
- Tailwind CSS integration.
- shadcn/ui configuration.
- Supabase project setup.
- Authentication.
- Application navigation.
- Responsive dashboard.

## 12.2 Phase 2 – Task Management

Deliverables:

- Task creation.
- Task editing.
- Task deletion.
- Task completion.
- Priority management.
- Subtasks.
- Due dates.
- Task lists.
- Basic task filtering.

## 12.3 Phase 3 – Notes Management

Deliverables:

- Note creation.
- Rich-text editing.
- Markdown support.
- Folders.
- Tags.
- Search functionality.
- Pin notes.
- Convert notes into tasks.

## 12.4 Phase 4 – Calendar

Deliverables:

- Daily calendar.
- Weekly calendar.
- Monthly calendar.
- Task scheduling.
- Deadline visualisation.
- Recurring task display.

## 12.5 Phase 5 – Offline and Realtime

Deliverables:

- IndexedDB integration.
- Dexie.js configuration.
- Offline task management.
- Offline notes management.
- Synchronisation queue.
- Conflict detection.
- Supabase Realtime integration.

## 12.6 Phase 6 – Reminder and Notification

Deliverables:

- Reminder management.
- Cloudflare Worker implementation.
- Cron Trigger configuration.
- Push subscription registration.
- Web Push delivery.
- Notification status tracking.
- Duplicate notification prevention.

## 12.7 Phase 7 – Productivity Tools

Deliverables:

- Habit tracker.
- Pomodoro timer.
- Eisenhower Matrix.
- Task statistics.
- Weekly productivity reports.

## 12.8 Phase 8 – Advanced Capabilities

Potential future enhancements:

- AI task assistant.
- Automatic task categorisation.
- Smart task prioritisation.
- Natural language task creation.
- Intelligent scheduling.
- AI-generated productivity reports.

## 12.9 Estimated Development Duration

The estimated development duration for a solo developer working part-time is approximately 4–8 weeks for a properly scoped MVP.

This is an initial planning estimate rather than a guaranteed delivery timeline.

Advanced offline synchronisation, cross-device notification testing and conflict resolution may require additional development time.

---

# 13. FUTURE EXPANSION

Although the initial implementation will focus on personal productivity, the system architecture should allow future expansion.

Potential future features include:

### 13.1 AI Integration

- AI-powered task assistant.
- Natural language task creation.
- Automatic task summaries.
- Task recommendations.
- Smart daily planning.

### 13.2 Collaboration

- Shared task lists.
- Team workspaces.
- Task assignment.
- Shared notes.
- Collaboration permissions.

### 13.3 Advanced Integration

- Google Calendar integration.
- Email integration.
- External productivity applications.
- Webhook support.
- API access.

### 13.4 Native Application Expansion

The initial PWA architecture will minimise development and hosting costs.

If future requirements demand deeper operating system integration, a dedicated native mobile application may be considered.

---

# 14. KEY TECHNICAL DECISIONS

The following technical decisions are recommended throughout the development lifecycle.

| No. | Technical Decision | Rationale |
|---|---|---|
| 1 | Offline-first architecture | Maintain access without internet |
| 2 | PostgreSQL database | Relational data management |
| 3 | Supabase RLS | Secure user data isolation |
| 4 | Service/repository layer | Separate business logic from UI |
| 5 | UTC timestamp storage | Consistent date and time handling |
| 6 | Version-based conflict detection | Prevent unintended data overwrites |
| 7 | Server-side reminder processing | Notifications work without an open browser |
| 8 | PWA architecture | Support multiple platforms |
| 9 | Modular application structure | Improve maintainability |
| 10 | JSON/CSV export | Data portability and recovery |

---

# 15. FINAL RECOMMENDED ARCHITECTURE

The following architecture is recommended as the baseline implementation for TaskFlow.

| Component | Selected Technology |
|---|---|
| Frontend | React |
| Programming Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Application Type | Progressive Web Application |
| Backend Platform | Supabase |
| Database | PostgreSQL |
| Authentication | Supabase Auth |
| Realtime | Supabase Realtime |
| Local Database | IndexedDB |
| Local Database Library | Dexie.js |
| Frontend Hosting | Cloudflare Pages |
| Background Processing | Cloudflare Workers |
| Scheduler | Cloudflare Cron Triggers |
| Notifications | Web Push API |
| Version Control | GitHub |

## 15.1 Target Project Characteristics

| Attribute | Target |
|---|---|
| Application | TaskFlow |
| Architecture | Serverless |
| Initial Users | Single user |
| Supported Platforms | Windows, Android, iPad and iPhone |
| Application Delivery | PWA |
| Database | Cloud PostgreSQL |
| Offline Support | Yes |
| Realtime Synchronisation | Yes |
| Push Notifications | Yes, on supported platforms |
| Initial Hosting Budget | RM0/month |
| Extensibility | Multi-user ready architecture |

The RM0 hosting target is subject to the usage restrictions and service limits of the selected free-tier providers.

---

# 16. CONCLUSION

TaskFlow is proposed as a centralised personal productivity and life management platform that integrates task management, note-taking, reminders, scheduling and productivity tracking into a single cross-platform application.

The proposed architecture combines React, TypeScript, Supabase, Cloudflare and IndexedDB to provide a lightweight and maintainable system without requiring a dedicated continuously running server.

The Progressive Web Application approach will allow the same application to be accessed across Windows, Android, iPad and iPhone devices.

The offline-first architecture will improve accessibility, while Supabase Realtime will support synchronisation across connected devices. Cloudflare Workers will provide the necessary background processing for scheduled reminders and push notifications.

Development will follow a modular and incremental approach, beginning with essential task management functionality before introducing more advanced capabilities.

The initial implementation will prioritise reliability, usability, security and low operational costs.

Ultimately, TaskFlow aims to become a personal productivity hub where users can manage their responsibilities, organise information, monitor progress and maintain a structured overview of their daily activities through one unified application.

---

**END OF PROPOSAL**

**Project:** TaskFlow – Personal Productivity & Life Management System  
**Document Version:** 1.0  
**Status:** Proposed for Development
