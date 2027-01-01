# Confide

> A friend that listens.

**Live demo:** https://confide-your-demo-url.vercel.app *(placeholder — replace after deploying)*

A private journaling app with an opt-in anonymous wall. Write for yourself —
publish the notes you want the world to read, with or without your name.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TinyMCE](https://img.shields.io/badge/TinyMCE-8-blue)
![Supabase](https://img.shields.io/badge/Supabase-auth%20%2B%20Postgres-green)
![License](https://img.shields.io/badge/license-GPL--3.0-blue)

## What it does

- **Write privately** — a clean inline editor (title + body), cover images,
  body images, offline drafts
- **Publish optionally** — flip a note to the **Freedom Wall**, anonymously or
  under your name, with comments on or off
- **React softly** — hearts and hugs only, counts public
- **Stay in control** — unpublish, archive, bookmark, mute notifications,
  delete everything

## Stack

- **[Next.js 16](https://nextjs.org)** — App Router, `proxy.ts` session refresh + route guards
- **[TinyMCE 8](https://www.tiny.cloud)** — self-hosted dual inline editors, GPL key
- **[Supabase](https://supabase.com)** — auth + Postgres with row-level security
- **Tailwind CSS** + **lucide-react**

## Getting started

```bash
git clone https://github.com/yonora/confide.git
cd confide
npm install        
npm run dev
```

Copy `.env.example` to `.env.local` and fill in your Supabase URL and
publishable key.

## License

GPL-3.0 — required by the self-hosted TinyMCE build this project ships.
