# Supabase setup for Cut the Chaos

Follow these steps so sign-up, login, Google sign-in, and onboarding choices are stored in Supabase.

---

## 1. Install dependencies

From the project root:

```bash
npm install @supabase/supabase-js @supabase/ssr
```

---

## 2. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and sign in.
2. Click **New project**.
3. Pick an organization, name the project (e.g. `cut-the-chaos`), set a database password, and choose a region. Click **Create project**.

---

## 3. Get your API keys

1. In the Supabase Dashboard, open **Project Settings** (gear icon) → **API**.
2. Copy:
   - **Project URL** → use as `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → use as `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## 4. Create `.env.local`

In the project root (same folder as `package.json`):

1. Copy the example file:
   ```bash
   cp .env.local.example .env.local
   ```
2. Open `.env.local` and set:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```
   Use your real Project URL and anon key from step 3.

---

## 5. Create the database table (onboarding preferences)

1. In Supabase Dashboard go to **SQL Editor**.
2. Click **New query**.
3. Open the file `supabase/user_preferences.sql` in this repo and copy its full contents.
4. Paste into the SQL Editor and click **Run**.

You should see “Success. No rows returned.” That creates the `user_preferences` table and its security policies.

---

## 6. Configure Email auth (optional)

- **Authentication** → **Providers** → **Email**: usually already enabled.
- If you want to skip email confirmation in development:
  - **Authentication** → **Providers** → **Email** → disable “Confirm email” (or add your domain under **Auth** → **URL Configuration** and use redirect links in the email).

---

## 7. Enable Google sign-in

### 7.1 Google Cloud Console

1. Go to [Google Cloud Console](https://console.cloud.google.com/).
2. Create or select a project.
3. **APIs & Services** → **Credentials** → **Create credentials** → **OAuth client ID**.
4. Application type: **Web application**.
5. Under **Authorized redirect URIs** add:
   - `https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback`
   - For local dev also add: `http://127.0.0.1:54321/auth/v1/callback` only if you use Supabase local dev; otherwise use the Supabase-hosted URL above.
6. Copy the **Client ID** and **Client Secret**.

### 7.2 Supabase Dashboard

1. **Authentication** → **Providers** → **Google** → enable.
2. Paste **Client ID** and **Client Secret** from step 7.1.
3. Save.

---

## 8. Set redirect URLs in Supabase

1. **Authentication** → **URL Configuration**.
2. **Site URL**:
   - Local: `http://localhost:3000`
   - Production: `https://your-domain.com`
3. **Redirect URLs** (one per line):
   - `http://localhost:3000/auth/callback`
   - `https://your-domain.com/auth/callback` (when you deploy)

Save.

---

## 9. Restart the app

Stop the dev server (Ctrl+C) and start again:

```bash
npm run dev
```

Open `http://localhost:3000`. You should be able to:

- **Sign up** with email/password → user is created in Supabase → onboarding → choices saved to `user_preferences`.
- **Log in** with the same email/password → dashboard.
- **Continue with Google** → redirect to Google → back to `/auth/callback` → then onboarding or dashboard.
- **Onboarding** → answers stored in `user_preferences` and `user_metadata.onboarding_complete` set.
- **Dashboard** → greeting and subtext use Supabase `user_preferences` when available.

---

## Without Supabase (demo mode)

If you don’t set `.env.local`, the app still runs:

- On login/signup you’ll see a message to add the env vars.
- You can still use the app in demo mode (your choices and “user” are stored only in the browser’s localStorage). When you add Supabase and restart, real sign-up and login will work.
