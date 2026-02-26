# How to Run Cut the Chaos

## While developing (use this every day)

Run **one command** and leave it running:

```bash
npm run dev
```

- Opens at **http://localhost:3001**
- **You do NOT need to run build.** Save a file → the app reloads with your changes.
- Use this for login, logout, onboarding, and testing.

---

## Only when you want to test “production” build

Run build + start **only** when you want to test the built app (e.g. before deploying):

```bash
npm run build
npm run start
```

Then open **http://localhost:3001**.

---

## Summary

| What you’re doing        | Command        | Rebuild? |
|--------------------------|----------------|----------|
| Daily development        | `npm run dev`  | **No**   |
| Test production locally  | `npm run build` then `npm run start` | Yes, once |

**You do not need to run build again and again.** Use `npm run dev` and keep it running; edits are picked up automatically.
