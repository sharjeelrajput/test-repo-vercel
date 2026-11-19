# Supabase + Next.js + Prisma demo

A minimal Next.js App Router application that reads users and products from Supabase PostgreSQL using Prisma ORM.

## Requirements
- Node.js 20.9+
- A Supabase project with PostgreSQL enabled

## 1. Install

```bash
npm install
```

## 2. Configure Supabase

In Supabase Dashboard, open **Project Settings → Database → Connection string**.

Copy:
- A **Session pooler** connection string into `DATABASE_URL` (runtime).
- A **Direct connection** string into `DIRECT_URL` (schema changes).

Copy `.env.example` to `.env` and replace the placeholders. URL-encode special characters in your database password (for example, `@` becomes `%40`).

Do not expose either connection string in browser/client code or commit `.env` to Git.

## 3. Create tables

```bash
npm run db:generate
npm run db:push
```

`db:push` creates/updates the tables from `prisma/schema.prisma`. For a production team workflow, use reviewed Prisma migrations instead.

## 4. Add demo data

```bash
npm run db:seed
```

This inserts three demo users and three demo products. It is safe to run more than once for these sample records.

## 5. Run

```bash
npm run dev
```

Open http://localhost:3000.

## API endpoints

- `GET /api/users`
- `POST /api/users` with JSON `{ "name": "Ayesha", "email": "ayesha@example.com" }`
- `GET /api/products`
- `POST /api/products` with JSON `{ "name": "Desk Lamp", "description": "LED lamp", "price": 24.99 }`

Example:

```bash
curl http://localhost:3000/api/users
```

## Deploy to Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Add `DATABASE_URL` and `DIRECT_URL` in Vercel Project → Settings → Environment Variables.
4. Deploy.

The `build` script runs `prisma generate` before `next build`. Run schema changes from your local development environment with the direct URL; do not rely on `prisma db push` during every production build.

## Notes
- This starter uses Prisma 6 to keep the datasource URL configuration straightforward.
- The home page is a Server Component and reads from PostgreSQL on the server.
- API routes are server-side Next.js Route Handlers.
- Add authentication, authorization, pagination, rate limiting and stronger input validation before exposing write endpoints publicly.
- If your Supabase dashboard provides a different pooler mode/port, use the exact connection details it shows. Supabase connection modes and Prisma guidance: https://supabase.com/docs/guides/database/prisma
