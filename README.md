# Metalist website

Static HTML pages with shared CSS/JavaScript and Vercel functions in `api/`.
`index.html` is the entry point; `home.html` remains a compatible alternate URL.
Project and director records live in `js/data.js`.

## Run checks

Requires Node.js 22 or later.

```sh
npm ci
npm test
npm run test:browser
```

The browser suite uses installed Chrome on Windows. Set `BROWSER_PATH` to another
Chromium browser executable to test Edge or a different installation. On other
systems, install Playwright Chromium with `npx playwright install chromium`.
For other engines, run `npx playwright install firefox webkit` and set
`BROWSER_ENGINE=firefox` or `BROWSER_ENGINE=webkit` before running the browser suite.
The suite starts and stops its own local server and saves results/screenshots in
ignored `scratch/qa/`. It covers ten pages at seven portrait/landscape viewport
sizes, keyboard navigation, profiles, project-directory fallback, FAQ, carousel,
and simulated contact responses. It never sends email. Viewport emulation does
not replace testing on physical iOS/Android devices or Safari/Firefox.

## Google Workspace contact delivery

The contact form posts to `/api/contact`. The server sends to
`contact@metalist.co.in` over authenticated TLS using `smtp.gmail.com:465`.
Visitor email addresses are used as Reply-To, never as the authenticated sender.

In the existing Vercel project's environment settings, configure:

| Variable | Value |
| --- | --- |
| `GOOGLE_WORKSPACE_USER` | Workspace mailbox used to send inquiries |
| `GOOGLE_WORKSPACE_APP_PASSWORD` | Google app password for that mailbox |

Use an app password, not the normal account password. Google requires 2-Step
Verification for app passwords; availability also depends on Workspace account
policy. See [Google's app-password instructions](https://support.google.com/accounts/answer/185833)
and [Workspace SMTP setup](https://knowledge.workspace.google.com/admin/gmail/send-email-from-a-printer-scanner-or-app).
If the organization disables app passwords, the administrator must provide an
approved authentication method before email can be activated.

Keep credentials only in hosting environment settings, never in frontend files
or Git. Redeploy after setting them. Confirm an actual inquiry and attachment
arrive in the recipient mailbox before treating delivery as verified. SMTP
acceptance confirms submission to Google, not inbox placement.

The attachment limit is 3 MB for PDF/DOC/DOCX, allowing the base64 JSON request to
fit the Vercel function request limit. Server validation is independent of browser
validation. On missing credentials or delivery failure, the form retains entered
data and shows an error instead of claiming success. The endpoint fixes the
recipient, checks the browser origin, and includes a honeypot; configure hosting
rate limits appropriate to public contact-form traffic.

## Maintenance and deployment

`IS_WEBSITE_ACTIVE=false` in Vercel enables the existing maintenance screen through
`api/config.js`. Local static previews use `js/env-config.js` instead. Maintenance
polling on the hosted site consults the server to avoid redirect loops.

`.vercelignore` excludes source documents, spreadsheets, Python utilities,
extracted slides, scratch outputs, and the obsolete rollback page from deployment.
These working/source files remain in the repository; they are not required to
serve the website. This does not remove any previously public Git history.

No external email credentials or hosting access are included in this repository.

## Audit results — 3 December 2026

- Chrome, Firefox, and Playwright WebKit: ten public pages at seven viewport
  sizes (320–1920 pixels, including landscape); no local missing resources,
  broken content images, JavaScript exceptions, or clipped page content in the
  checked layouts.
- Interaction checks passed for mobile menus, all team profiles and dialogs,
  project deep links and fallback without Leaflet, FAQ, live-project carousel,
  file validation, and simulated contact failure/success responses.
- Source/reference checks and mocked SMTP validation/failure tests passed.
- Firefox/WebKit final runs recorded no external request failures. Chrome's
  initial run recorded intermittent map/font request failures; the project
  directory remains usable when the external map library is unavailable.
- No physical devices, deployed Vercel version, or real Google Workspace
  delivery were verified. Mail activation requires the environment variables
  described above and an inbox delivery check.
