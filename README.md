# String Sorter Webhook API

A Next.js + TypeScript + Tailwind CSS app with a POST API endpoint that sorts string characters alphabetically.

## Tech Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**

---

## API Endpoint

**POST** `/api/sort-string`

### Request
```json
{ "data": "example" }
```

### Response
```json
{ "word": ["a", "e", "e", "l", "m", "p", "x"] }
```

---

## Setup & Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```

Visit `http://localhost:3000`

**Test the API directly:**
```bash
curl -X POST http://localhost:3000/api/sort-string \
  -H "Content-Type: application/json" \
  -d '{"data": "example"}'
```

---

## Deploy to Vercel

```bash
# Option 1 - Vercel CLI
npm i -g vercel
vercel

# Option 2 - Push to GitHub, import on vercel.com
```

Your live endpoint: `https://your-app.vercel.app/api/sort-string`

---

## Validate Your Endpoint

```
https://yhxzjyykdsfkdrmdxgho.supabase.co/functions/v1/application-task
  ?url=https://your-app.vercel.app/api/sort-string
  &email=your@email.com
```

Or use the built-in validation form on the homepage.

---

## Project Structure

```
src/
  app/
    api/
      sort-string/
        route.ts     ← POST webhook endpoint
    page.tsx         ← Frontend (live tester + validator)
    layout.tsx
    globals.css
tailwind.config.ts
tsconfig.json
```