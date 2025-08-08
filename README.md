# InstaStyle — Vercel (Option B: serverless proxy)

This is a minimal Vite + React + TypeScript project configured to run on Vercel **with a serverless proxy** that keeps your `API_KEY` secret.

## What to set on Vercel
- Add an Environment Variable named `API_KEY` (value = your Google Gemini API key). **Do not** prefix with `VITE_` — the key will be used only in the serverless function.
- Connect this repository to Vercel and deploy.

## How it works
- Frontend calls `/api/gemini-proxy` (serverless function).
- The serverless reads `process.env.API_KEY` and calls Gemini, returning the response to the browser.

## Development
1. Install deps:
   ```bash
   npm install
   ```
2. Run dev:
   ```bash
   npm run dev
   ```
3. Build:
   ```bash
   npm run build
   npm run preview
   ```

## Notes
- Update `api/gemini-proxy.ts` to match the exact Gemini endpoint and request body you need.
- This repo intentionally does not use a database.
