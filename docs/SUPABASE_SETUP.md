# Supabase storage setup (beginner-friendly)

## 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and sign in.
2. Click **New project**, pick an org, name it (e.g. `learn-next`), set a database password, and create.

## 2. Create the table

1. In the Supabase dashboard, open **SQL Editor**.
2. If you already have an old `comparisons` table, run: `drop table if exists public.comparisons;`
3. Copy the contents of `supabase/schema.sql` from this repo and paste into the editor.
4. Click **Run**. This creates the `comparisons` table with one column per section (us, china, similarities, etc.) and per field (text, sources, confidence).

## 3. Add env vars (keep secrets server-side)

1. In Supabase: **Settings** → **API**.
2. Copy:
   - **Project URL** → use as `SUPABASE_URL`
   - **service_role** key (under "Project API keys") → use as `SUPABASE_SERVICE_ROLE_KEY`  
     ⚠️ **Never** use the service_role key in client-side code or expose it in the browser. It bypasses Row Level Security. Only use it in server code (e.g. API routes).
3. In your project root, open `.env.local` and add:

```bash
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

4. Save the file and **restart** your dev server (`npm run dev`).

## 4. How it’s used

- The **compare API route** (`app/api/compare/route.ts`) saves each comparison into the `comparisons` table, splitting the result into columns (e.g. `us_text`, `us_sources`, `us_confidence`, and the same for china, similarities, differences, why_different, lessons).
- If `SUPABASE_URL` or `SUPABASE_SERVICE_ROLE_KEY` is missing, the app still works; it just skips saving.
- The Supabase client is created in `app/lib/supabase.ts` and is only used from the API route (server-side), so the service_role key never runs in the browser.

## 5. Table schema (reference)

| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid | Primary key (auto) |
| `topic` | text | The compared topic |
| `created_at` | timestamptz | When the row was inserted |
| `us_text`, `us_sources`, `us_confidence` | text, jsonb, text | US section |
| `china_text`, `china_sources`, `china_confidence` | text, jsonb, text | China section |
| `similarities_*`, `differences_*`, `why_different_*`, `lessons_*` | same pattern | Other sections |
