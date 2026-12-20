# Portfolio Website (Next.js)

Freelance-focused portfolio for Gaurav Sharma. AI workflows are the lead offer. API integrations and backend diagnosis are secondary. The page includes a public AI project, a fictional debugging example, and a browser-side project brief.

## Features

- Responsive one-page layout with a project enquiry path
- Services, verified public projects, professional background, and delivery process
- Independent duplicate-event demonstration using fictional data
- Email draft and clipboard fallback; no enquiry data is submitted to a server

## Getting Started

1. Install dependencies:

```bash
npm ci
```

2. Run the local development server:

```bash
npm run dev
```

The app becomes available at http://localhost:3000.

3. Run the debugging example:

```bash
npm run check:example
```

The expected result is 3 delivery attempts, 3 invoices before the identity check, 2 distinct events, and 2 invoices after it.

## Available Scripts

- `npm run dev` — start the Next.js development server
- `npm run build` — generate the production build
- `npm run start` — serve the production build locally
- `npm run check:example` — replay the fictional duplicate-invoice fixture

## Project Structure

```text
app/                         # App Router layout, metadata, and homepage
components/layout/           # Header, footer, and page shell
components/sections/         # Homepage sections
components/common/           # Shared event diagram
data/                        # Services, projects, skills, and site details
examples/duplicate-invoice/  # Runnable fictional debugging fixture
public/                      # Profile image and icon
```

## Deployment

The project targets Vercel. Pushing the approved branch lets Vercel install dependencies, run `npm run build`, and serve the generated output. No environment variables are required for the enquiry flow because it opens a local email draft.
