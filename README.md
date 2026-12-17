# Bua: learn Sesotho together

A free family app for learning Sesotho (South African spelling): understand, read, write and speak.

- Lessons, flashcards with spaced repetition, typing, sentence building, conversations
- Speaking practice: record yourself and compare with the example
- Family accounts, shared progress board, and a "Something looks wrong?" button for corrections
- Family members who speak Sesotho can record the example audio for each word
- Installs on a phone from the browser (Add to Home Screen)

## Setup (Vercel)
1. Deploy this repo on Vercel (Hobby plan is free for personal use).
2. In the Vercel project: **Storage → Create Database → Neon (Postgres)**, free plan, connect to this project.
   This adds `DATABASE_URL`. Tables are created automatically on first use.
3. Optional: add an `AUTH_SECRET` environment variable (any long random string).
4. Redeploy. The first person to create an account becomes the family admin and gets a family code to share.

Without a database the app still works; progress is just saved on each device.

## Content
Lesson content is in `lib/content/sesotho.ts`. It is a first draft and should be checked by a first-language Sesotho speaker.
