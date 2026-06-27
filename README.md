# Rana Alhurtumi — Portfolio

An interactive 3D portfolio built with **Next.js 14 (App Router)**, **TypeScript**,
**Tailwind CSS**, and **three.js**, with a working contact form that emails you
directly through a Next.js API route.

## What's inside

- Interactive 3D hero — a stacked "full-stack" platform built with raw three.js
  (no extra 3D library), with mouse-parallax rotation and gentle floating motion.
- Sections for About, Experience, Skills, Projects, and Education — all content
  lives in `lib/data.ts` so you can edit it without touching components.
- A contact form (`components/Contact.tsx`) that posts to `app/api/contact/route.ts`,
  which sends you an email via Nodemailer/SMTP.

## 1. Install

```bash
npm install
```

## 2. Set up the contact form email

1. Copy `.env.example` to `.env.local`.
2. If you're using Gmail (the address on your CV), turn on 2-Step Verification,
   then create an **App Password** at
   https://myaccount.google.com/apppasswords — use that as `SMTP_PASS`
   (not your normal Gmail password).
3. Fill in `.env.local`:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=rnaahmd240@gmail.com
   SMTP_PASS=your-app-password
   CONTACT_TO_EMAIL=rnaahmd240@gmail.com
   ```

Prefer a transactional email provider instead (Resend, SendGrid, etc.)? Swap the
`nodemailer.createTransport` config in `app/api/contact/route.ts` for their SMTP
details — everything else stays the same.

## 3. Run locally

```bash
npm run dev
```

Visit http://localhost:3000.

## 4. Edit your content

Everything text-based — your bio, experience, skills, projects, education,
email, social links — lives in `lib/data.ts`. The two new roles (NewTech and
Basmat Khabir) currently use placeholder dates (`2026 — Present` and
`2025 — 2026`) since exact dates weren't provided — update those to the real
ones.

## 5. Deploy

The easiest path is **Vercel** (built by the makers of Next.js, free for
personal projects):

1. Push this project to a GitHub repo.
2. Go to https://vercel.com → New Project → import the repo.
3. Add the four environment variables from `.env.local` in the Vercel project
   settings (Settings → Environment Variables).
4. Deploy. Vercel gives you a live URL (you can later add your own domain).

## Notes on the 3D hero

It's hand-built with `three.js` directly (see `components/Hero3D.tsx`) rather
than a heavier 3D framework, so it stays light and fast. It respects
`prefers-reduced-motion` and cleans itself up properly on unmount.
