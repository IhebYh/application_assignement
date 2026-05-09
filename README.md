# Interview Question Generator

A minimal Next.js 14 app that generates 3 thoughtful, role-specific interview questions using the Google Gemini API.

- **Stack:** Next.js 14 (App Router), TypeScript, TailwindCSS
- **AI:** Gemini (`gemini-2.5-flash`) via `@google/generative-ai`
- **API key handling:** server-side only (Next.js Route Handler)

---

## Quick start

### 1. Install

```bash
npm install
```

### 2. Configure environment

Copy the example env file and add your Gemini API key:

```bash
cp .env.example .env.local
```

Then edit `.env.local`:

```
GEMINI_API_KEY=your_key_here
```

> Get a free API key at https://aistudio.google.com/app/apikey

### 3. Run

```bash
npm run dev
```

Open http://localhost:3000.

---

## How it works

1. The user enters a job title (default: *Customer Success Manager*) and clicks **Generate**.
2. The browser POSTs to `/api/generate` (server route).
3. The route calls Gemini with a concise prompt asking for exactly 3 role-specific questions.
4. The response is parsed (numbering / bullets stripped), and 3 questions are returned to the UI.

The API key never leaves the server.

---

## Project structure

```
.
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.ts      # Server route — calls Gemini
│   ├── globals.css           # Tailwind + base styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # UI: form, loading, results, errors
├── .env.example
├── .gitignore
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

---

## Deploy to Vercel

1. Push this repo to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new and import the GitHub repo.
3. Framework preset is auto-detected as **Next.js**. Leave defaults.
4. Under **Environment Variables**, add:
   - `GEMINI_API_KEY` = your key from Google AI Studio
5. Click **Deploy**. Done — your live URL will appear in ~30 seconds.

To update later, just `git push`; Vercel redeploys automatically.

---

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run lint` | Lint the project |

---

## Notes

- No database, no auth, no user data persisted.
- Prompt is generic and contains no PII.
- Empty input is rejected client-side before the network call.
- Network/API errors surface a friendly "Something went wrong" message.
