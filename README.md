# Shree Homeo Care & Counselling Centre

Responsive React clinic website with English, Marathi and Hindi; Vite dev server on port 8082. This edition keeps the existing branding and layout and adds repeatable directional scroll reveals plus cleaner page/CSS names, a seamless home hero and shorter reveal timing.

## Start locally (Windows / VS Code)

```powershell
npm ci
npm run dev
```

Open http://localhost:8082. `npm install` is an alternative if the lockfile needs updating. To check production output use `npm run build`; `npm run preview` previews the built site. Stop another server on 8082 first if needed.

## Learn and maintain the project

- [Multilingual feature](MULTILANGUAGE.md)

All nine route components have matching JSX and CSS file names under `src/pages/`. Shared CSS is under `src/styles/`. `App.jsx` intentionally controls the order of some imports to preserve the existing design. Shared component styling also lives in the common theme and layout files.

## Optional reviews integration

Copy `.env.example` to `.env.local` and set a server-side `GOOGLE_PLACES_API_KEY` if live reviews are required. Do not prefix the key with `VITE_` or commit it. Without a configured key, the website handles unavailable reviews; explicitly marked fictional development samples are not live patient reviews. Production hosting must support `/api/reviews` (Vercel configuration included). Appointment links open WhatsApp or the phone dialler, not a booking database. Confirm clinic information, asset permissions, translations and consultation hours before publication.

## Verification for this edition

Source syntax, CSS parsing, relative import paths, ZIP integrity, existing asset preservation and deterministic animation logic are checked. Static hero layout checks cover eight viewport widths. Full Vite build and live scroll animation verification still need to be run on a machine with the npm dependencies installed.
