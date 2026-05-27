# AI Startup Launchpad

AI Startup Launchpad is a real full-stack SaaS MVP for founders.

It has one complete workflow:

1. User signs up or logs in with Supabase Auth.
2. User creates a startup project.
3. User opens the project and enters:
   - startup idea
   - industry
   - target audience
   - problem statement
4. The app calls the OpenAI API through a protected Next.js API route.
5. The generated structured startup plan is saved to Supabase.
6. The user can view generation history under the project.

No dummy data is used in the dashboard. Projects and generations are loaded from Supabase for the authenticated user.

## Tech Stack

- Next.js App Router
- React
- Tailwind CSS v4
- Supabase Auth
- Supabase Postgres with RLS
- OpenAI API
- TypeScript

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create `.env.local`

Copy `.env.example`:

```bash
cp .env.example .env.local
```

Fill:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
OPENAI_API_KEY=
```

### 3. Run Supabase SQL migration

Open Supabase SQL Editor and paste:

```txt
supabase/migrations/001_initial_schema.sql
```

Run the migration.

### 4. Disable email confirmation for local testing

In Supabase, either disable email confirmation for development or manually confirm test users.

### 5. Start development server

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Main Routes

- `/` landing page
- `/signup` create account
- `/login` login
- `/dashboard` protected overview
- `/dashboard/projects` list projects
- `/dashboard/projects/new` create project
- `/dashboard/projects/[id]` generate and view history

## What This Project Does

This is not a static UI demo. It is a working MVP where authentication, project CRUD, AI generation, and database persistence are connected.
