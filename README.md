# Feedback form for a Next.js app

[![CI](https://github.com/jacobfunch/fillo-nextjs-feedback-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/jacobfunch/fillo-nextjs-feedback-starter/actions/workflows/ci.yml)

Use this starter to add a feedback form to a Next.js App Router page. The app
controls the page and styles. Fillo handles the form schema, validation and
responses.

[Read the setup guide](https://fillo.so/guides/nextjs-in-app-feedback-form?utm_source=github&utm_medium=referral&utm_campaign=nextjs-feedback-starter) ·
[React SDK](https://www.npmjs.com/package/@usefillo/react) ·
[Fillo docs](https://fillo.so/docs)

![Billing settings page with a Fillo feedback form](docs/preview-desktop.png)

<details>
<summary>View the mobile layout</summary>
<br />
<img src="docs/preview-mobile.png" alt="Feedback form on a mobile screen" width="390" />
</details>

## Run the preview

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). With no form ID, the page
renders `starter-form.json` as a local preview. Try the questions and the
success message. Answers stay in the browser.

## Collect responses

Use the ID of your existing published form. To publish this example as a new
form, ask your connected agent to publish `starter-form.json`. From a terminal,
sign in with `npx @usefillo/cli@latest login` if needed, then run this command.

```bash
npx @usefillo/cli@latest push starter-form.json --json
```

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FILLO_FORM_ID`
to the published `formId`. Restart the dev server. Set the same variable in
your deployment environment before building.

## Change the example

Give your agent the form ID and the change you want. It can edit and publish
that form through its existing connection. Keep `score` and `note`
stable so saved answers and integrations continue to work. Reload the page to
see published changes. The starter JSON supplies the offline preview.

Change the placement in `app/FeedbackCard.tsx` and styles in `app/styles.css`.
Use `onSubmitted` for local UI updates or a signed webhook for backend work.
[Agent instructions](AGENTS.md)

## Check before production

Run:

```bash
npm run build
```

Then complete these checks:

1. Leave the rating empty and check the error.
2. Use the form with a keyboard and on a phone.
3. Check the success message.
4. Submit a response and find it in Fillo.

## More help

- [Next.js feedback setup guide](https://fillo.so/guides/nextjs-in-app-feedback-form?utm_source=github&utm_medium=referral&utm_campaign=nextjs-feedback-starter)
- [How Fillo handles a form request](https://fillo.so/guides/form-builder-api-vs-submission-endpoint)
- [Respondent identity](https://fillo.so/docs/respondents)
- [Style the React form](https://fillo.so/docs/styling)
