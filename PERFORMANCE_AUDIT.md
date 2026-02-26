# Performance Audit — Cut the Chaos

**Date:** 2026-02  
**Scope:** Next.js 14 (App Router) + Supabase. Performance only; no UI or business logic changes.

---

## 1. Supabase queries (entire codebase)

| Location | What | When |
|----------|------|------|
| `components/FlowGuard.tsx` | `supabase.auth.getSession()` | On every pathname or router change (useEffect deps: pathname, router) |
| `components/AuthForm.tsx` | `signInWithPassword`, `signUp`, `signInWithOAuth` | On form submit or Google click only (not on mount) |
| `lib/supabase/onboarding.ts` | `getSession()` then `from('user_preferences').select('*').eq('user_id', user.id).single()` | When `loadPreferencesFromSupabase()` is called (dashboard mount) |
| `lib/supabase/onboarding.ts` | `getSession()` then `from('user_preferences').upsert(row)` then `auth.updateUser({ data: { onboarding_complete: true } })` | When user completes onboarding (saveOnboardingToSupabase) |
| `middleware.ts` | `supabase.auth.getUser()` | Every request matching the matcher (all HTML routes) |
| `app/auth/callback/route.ts` | `exchangeCodeForSession(code)` | Once on OAuth redirect |

**Note:** There are no Supabase tables for events, vendors, or tasks. The app uses `lib/sampleData.ts` (static) and `lib/store.ts` (localStorage) for events. Only `user_preferences` is used in Supabase.

---

## 2. useEffects that run on mount

| File | Effect | Deps |
|------|--------|------|
| `FlowGuard.tsx` | runGuard(): getSession, then redirect or setLoading(false) | [pathname, router] |
| `DashboardClient.tsx` | localStorage getItem(DEMO_NAME_KEY), set displayName | [] |
| `DashboardClient.tsx` | loadPreferencesFromSupabase().then(setGreetingSubtext) | [] — runs once per mount, no cache |
| `DashboardContent` (inside DashboardClient) | resize listener, set sidebarMargin from collapsed | [collapsed] |
| `SplashScreen.tsx` | Phase timeouts (setPhase 1–5, setCtaVisible) | [] |
| `SplashScreen.tsx` | Stat counter interval when phase >= 5 | [phase] |
| `app/loading/page.tsx` | loadOnboarding(), generateSampleEvents(), saveEvents(), setTimeout(router.replace) | [router] |
| `app/loading/page.tsx` | setInterval for message index | [] |
| `HomeRedirect.tsx` | isOnboardingComplete(), router.replace | [router] |
| `SidebarContext.tsx` | setMounted(true) | [] |
| `SidebarContext.tsx` | localStorage getItem(STORAGE_KEY) for collapsed | [mounted] |
| `TopNav.tsx` | window scroll listener (setScrolled) | [] |
| `TopNav.tsx` | mousedown for click-outside when notificationOpen | [notificationOpen, handleClickOutside] |
| `Sidebar.tsx` | resize to set isOverlay | [] |

---

## 3. Components that fetch their own data

| Component | Data source | Caching |
|-----------|-------------|--------|
| `FlowGuard` | getSession() | None — new client per run, session not shared |
| `DashboardClient` | loadPreferencesFromSupabase() (and localStorage for demo name) | None — refetches on every dashboard mount |
| `Loading page` | loadOnboarding() from localStorage, then generateSampleEvents | N/A (localStorage + sync) |

---

## 4. Data fetched but not cached

- **Session:** FlowGuard calls getSession() on every route change. Dashboard also triggers loadPreferencesFromSupabase() which calls getSession() again. Same session fetched twice on dashboard load.
- **User preferences:** loadPreferencesFromSupabase() runs on every DashboardClient mount; no React Query or SWR, so revisiting dashboard always refetches.

---

## 5. Same data fetched more than once

- **getSession():** Called in FlowGuard (on pathname change) and again inside loadPreferencesFromSupabase() when user lands on dashboard. Two auth calls for one logical “load dashboard” action.

---

## 6. Images

- No `<img>` or `next/image` found in app/, components/, or lib/. No image sizing or lazy-load issues to fix.

---

## 7. Large libraries / code-splitting

- **framer-motion:** Used in `AuthForm.tsx` (tab underline), `app/login/page.tsx` (floating orbs), `SplashScreen.tsx` (heavy: orbs, headline, CTA, stats). Splash runs once; login and auth form could share a smaller bundle. **Recommendation:** Dynamic import SplashScreen so framer-motion is only loaded for splash and login flows.
- **lucide-react:** Icons imported per component (e.g. `import { Calendar, Users } from "lucide-react"`). No `import *`. Tree-shaking is used; no change needed.
- **@supabase/ssr** and **@supabase/supabase-js:** Required for auth and DB; no splitting.

---

## 8. Other findings

- **lib/supabase/onboarding.ts:** `toRow(data, user.id)` is called with two arguments but `toRow` is defined as `toRow(data)` only; `user_id` is never set on the row. **Bug:** upsert may fail or create incorrect row. Fix: add userId parameter to toRow and set user_id in the returned row.
- **DashboardClient.tsx:** Uses `loadPreferencesFromSupabase` and `getGreetingSubtext` but they are not imported in the file (missing import). DashboardContent is passed `greetingSubtext` but its props type only has `userName`; greetingSubtext is not rendered. Fix imports and either use greetingSubtext in the greeting area or drop it for consistency.
- **AddEventModal:** Receives `onCreateEvent` in props but DashboardContent passes `<AddEventModal isOpen={...} onClose={...} />` with no onCreateEvent — so the modal cannot add events. This is pre-existing; no change for performance.
- **StatsCards:** Receives optional props (eventCount, alertCount, totalBudget, vendorCount) but DashboardContent does not pass them; StatsCards defaults to 0. Data comes from sampleData (quickStats) but is not wired. Performance audit does not change this.

---

## 9. Summary of planned optimizations

1. **Supabase:** Replace `select('*')` in user_preferences with explicit columns; fix toRow(data, userId) and ensure user_id is set.
2. **Auth/session:** Introduce a single AuthContext or Zustand store that fetches getSession() once and shares result with FlowGuard and dashboard (avoid duplicate getSession on dashboard load).
3. **User preferences:** Use React Query (or similar) for loadPreferencesFromSupabase with staleTime so preferences are cached and not refetched on every dashboard visit.
4. **FlowGuard:** Use shared session from context/store instead of creating client and calling getSession in every effect run.
5. **Splash:** Dynamic import SplashScreen (and optionally login page’s motion orbs) to limit framer-motion to splash/login.
6. **Dashboard:** Pass initial preferences from server if we add a server layout that prefetches; otherwise keep client fetch but cache with React Query.
7. **Indexes:** Add indexes on user_preferences (user_id is unique; RLS uses it — index already recommended).
8. **Loading states:** Replace generic spinners with skeleton loaders where we have loading (e.g. FlowGuard, dashboard preferences).
9. **Bundle:** Add bundle analyzer and optionally nextjs-toploader for navigation feedback.

---

## 10. Changes made

**Phase 2 — Supabase**
- `lib/supabase/onboarding.ts`: Fixed `toRow(data, userId)` to accept `userId` and set `user_id` on row; replaced `select('*')` with explicit columns for `user_preferences` (company_type, event_types, …, team_invites).

**Phase 3 — Caching & auth**
- Installed `@tanstack/react-query`, `zustand`, `nextjs-toploader`.
- `lib/queryClient.ts`: QueryClient with staleTime 5m, gcTime 10m, retry 1, refetchOnWindowFocus false.
- `lib/authStore.ts`: Zustand store for `user` and `sessionChecked`; FlowGuard and AuthForm use it so getSession() runs once and is shared.
- `hooks/usePreferences.ts`: usePreferences() with React Query (staleTime 30m for preferences); getGreetingSubtext() for dashboard.
- `components/Providers.tsx`: Wraps app with QueryClientProvider and NextTopLoader (teal, no spinner).
- `app/layout.tsx`: Wraps children with `<Providers>`.
- `components/FlowGuard.tsx`: Reads/writes auth store; only calls getSession() when !sessionChecked; uses FlowGuardSkeleton when loading.
- `components/AuthForm.tsx`: On successful login/signup, sets user and sessionChecked in store so dashboard does not refetch session.
- `lib/supabase/onboarding.ts`: loadPreferencesFromSupabase() uses auth store user when available to avoid second getSession() on dashboard.
- `app/dashboard/DashboardClient.tsx`: Uses usePreferences() and getGreetingSubtext(); DashboardContent accepts greetingSubtext; AddEventModal receives onCreateEvent={() => {}}.

**Phase 4–5 — Loading & bundle**
- `app/splash/page.tsx`: SplashScreen loaded via dynamic(..., { ssr: false }) to limit framer-motion to splash route.
- `components/skeletons/FlowGuardSkeleton.tsx`: Dark full-page skeleton for FlowGuard loading.

**Phase 7 — Indexes**
- `supabase/indexes.sql`: idx_user_preferences_user_id (user_preferences is the only Supabase table; no events/vendors/tasks tables).

---

## 11. Before/after request count

- **Before:** Dashboard load: FlowGuard getSession (1) + loadPreferencesFromSupabase getSession (1) + user_preferences select (1) = 3 Supabase calls. Middleware getUser() on each request.
- **After:** FlowGuard getSession once, stored in Zustand; AuthForm sets user after login so no second getSession on dashboard. loadPreferencesFromSupabase uses store user when present, so dashboard: 0 getSession + 1 user_preferences select (cached by React Query on revisit). **First dashboard load: 2 calls (getSession in FlowGuard + user_preferences). Revisit: 1 call (user_preferences from cache if fresh).**
