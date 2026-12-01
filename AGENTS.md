# AGENTS.md

This repository contains a small feedback form for the Next.js App Router. Keep
the example small enough to understand in one sitting.

## Purpose

The app controls the settings page, session, layout, styles and success state.
Fillo controls the form schema, validation, responses, versions, exports and
delivery.

## Work on the app

Read `README.md` and `app/FeedbackCard.tsx`. Run `npm install`, `npm run build`
and `npm run dev`. Keep accessible native controls, keyboard behavior and the
existing layout. Maintain light and dark styling.

With `NEXT_PUBLIC_FILLO_FORM_ID` empty the app must preview `starter-form.json`
without sending answers or files. With a published form ID it must fetch that
definition and submit to it. Keep account and storage credentials out of the
client. Verify preview and live behavior independently.

## Work on the form

Use the existing authorized connection to the target project. If you need a
connection, run `npx @usefillo/cli@latest login --headless` and share the
approval link.

For a new form, push `starter-form.json` and set `NEXT_PUBLIC_FILLO_FORM_ID`
to the returned published `formId`. For later edits, pull that ID, keep the
base revision and field IDs, then push the requested change. A routine push
publishes directly. If it returns `requiresReview`, read the combined draft
and publish its exact fingerprint through the same connection when the request
covers those changes. On a conflict, pull again and reconcile.

Preserve `score` and `note` when editing the sample questions.
Generate verified identity hashes on the application server when needed.
Verify a fictional submission in Responses when authorized.
Run the production build and check desktop and mobile layouts.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
