# CV Builder

A full-stack resume builder built with Next.js, React, TypeScript, Chakra UI, Prisma, and PostgreSQL.

The app lets users create and manage resumes, edit personal information and work experience, and see their changes in a live preview.

**Project status:** The dashboard and authentication are working. The resume editor is under development, with additional sections, templates, and the markup editor still to come.

## Features

- User registration and login with email/password, Google, and LinkedIn.
- Dashboard for creating, viewing, and deleting resumes.
- Resume editor with personal information, professional summary, and work experience.
- Automatic saving of resume changes.
- Live preview that reflects edited content.
- User-specific resume data.

## Tech stack

- Next.js 16 and React 19
- TypeScript
- Chakra UI 3
- PostgreSQL and Prisma
- Auth.js (NextAuth)
- React Hook Form and Zod
- Zustand

## Getting started

### Requirements

- Node.js 20.9 or later
- npm
- PostgreSQL database

### 1. Clone the repository

```bash
git clone https://github.com/Synchr0nicity/cvBuilder.git
cd cvBuilder
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL="your_postgresql_connection_string"
AUTH_SECRET="your_auth_secret"

AUTH_GOOGLE_ID="your_google_client_id"
AUTH_GOOGLE_SECRET="your_google_client_secret"

AUTH_LINKEDIN_ID="your_linkedin_client_id"
AUTH_LINKEDIN_SECRET="your_linkedin_client_secret"
```

Add the credentials for the authentication providers you want to use.

### 4. Set up the database

```bash
npx prisma generate
npx prisma migrate dev
```

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available scripts

```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run start  # Start production server
npm run lint   # Run linting
```

## Current development

The project is actively being developed. The resume editor currently has a basic live preview; more complete resume layouts, templates, and editing features are planned.
