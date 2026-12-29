# Photosnap

A home for photo stories: seventeen of them to read, plans to compare, and a line to join for an invite. In English and Arabic.

**Live:** https://photosnap-eight-swart.vercel.app

A demo project: the service, its writers and its plans are made up.

## What it does

- **Stories:** a grid that rises under the pointer, and a page for each story, with a closer look at its photo
- **Save a story:** people with an account keep the ones they like
- **Pricing:** by the month or by the year, and a table that stacks on a phone
- **Get an invite:** pick a plan, leave a name, and get your real place in the line. Ask twice and you keep the same one
- **Moves like a camera:** photos open like a shutter and develop from grey to color

## How it is built

- React 19, TypeScript, Vite+, Tailwind CSS 4, TanStack Query, React Hook Form, Zod
- Supabase: Postgres, Row Level Security, Auth. It loads only when someone joins the line or signs in
- The line can only be joined through a Postgres function, with limits against flooding. Nobody can read who is in it
- Works from right to left and left to right, with a keyboard, and with reduced motion

## Run it

```bash
pnpm install
cp .env.example .env   # your own Supabase URL and publishable key
pnpm dev
```

Apply `supabase/migrations` to a Supabase project and expose the `photosnap` schema in its API settings.

The design is a [Frontend Mentor](https://www.frontendmentor.io) challenge. The story pages, the invite and the code are mine.
