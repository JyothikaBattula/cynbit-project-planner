# Technical Report: Guided Project Planner
Jyothika Battula, Full Stack Developer Intern application

## Problem statement
The contact page on cynbit.in asks for name, email, company, industry and a free-text message. A visitor who is unsure what to ask for gets no guidance and sees nothing useful before sharing details, and the team may receive vague enquiries. This is my observation from reviewing the site; I have no analytics to measure drop-off.

## Proposed improvement
The visitor picks a service, project size and timeline, and immediately sees a rough roadmap. They then send a structured request and get a reference code.

## Stack choices
- Next.js and React: matches the role's stack; page and API live in one project.
- Next.js route handler on Node.js: server-side validation.
- PostgreSQL (Neon): structured records that are easy to query.
- Plain CSS: small page, no UI library needed.

## Implementation
`lib/scope.js` holds the options, estimate rules and validation, used by both browser and server. `POST /api/inquiry` rejects bad input (422), uses a honeypot against simple bots, and saves with a parameterised query. Estimates are rule-based (base weeks per service multiplied by size) so they are predictable and easy to change.

## Results
A working flow from selection to saved request, with inline errors, keyboard-usable controls and a mobile layout.
Live demo: ADD YOUR VERCEL URL
Repository: ADD YOUR GITHUB URL

## Limitations and next steps
Estimates are placeholders that Cynbit's team should replace. Not yet built: rate limiting, email notification, an admin view. Success should be measured by form completion rate and enquiry quality.
