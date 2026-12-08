# Labrise

**A free, structured roadmap for engineering students pursuing funded research Master's and PhD programmes abroad.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-unspecified-lightgrey)](#license)

## Overview

Labrise helps engineering students in any department turn a funded research degree abroad into a clear, actionable plan. It combines application guidance, checklists, research directory data, scholarships, and evidence-based data verification in one privacy-friendly website.

**Live site:** https://scholarship-roadmap.vercel.app

## Features

- **Six-step application roadmap** for Bachelor's through PhD-level preparation
- **Profile and application checklists** with progress saved locally in the browser
- **Study and application guides** covering CVs, statements of purpose, proposals, language tests, visas, and interviews
- **Research directory** for countries, universities, professors, labs, funders, and scholarships
- **Field and region discovery** for comparing research opportunities
- **Common problems and solutions** for applications and academic communication
- **Scholarship workflows** for browsing, filtering, and tracking opportunities
- **Saved entries** with no account or server-side personal data
- **Verified source links** and transparent review status for directory records
- **Search, mobile layouts, dark mode, structured metadata, and sitemap support**

## Directory in Numbers

| Resource | Approximate coverage |
| :--- | ---: |
| Countries | 57 |
| Universities | 875 |
| Professors | 1,500 |
| Funders | 200 |
| Scholarships | 150 |
| Labs and research communities | 106 |

Coverage values may change as the directory is reviewed and expanded.

## Technology Stack

- **Framework:** Next.js 16 App Router
- **Language:** TypeScript
- **UI:** React 19 and Tailwind CSS 4
- **State and data:** Zustand, TanStack Query, and TanStack Table
- **Forms and URL state:** nuqs
- **Validation:** Zod
- **Testing:** Node test runner through `tsx`
- **Browser testing:** Playwright
- **Quality checks:** ESLint and custom repository structure/data scripts

## Getting Started

### Prerequisites

- Node.js 22 or later
- npm 10 or later

### Installation

```bash
git clone https://github.com/abdurrahmanse/labrise.git
cd labrise
npm ci
npm run dev
```

Open http://localhost:3000.

The project runs on bundled mock data by default. It does not require a database or separate backend for local development.

### Production build

```bash
npm run build
npm start
```

## Environment Configuration

Copy the example file when integrating an external API:

```bash
cp .env.example .env.local
```

| Variable | Scope | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_API_BASE_URL` | Browser and server | External API base URL; empty uses built-in `/api` routes |
| `NEXT_PUBLIC_DATA_PROVIDER` | Browser and server | `mock` or `rest`; inferred from the API base URL when omitted |
| `NEXT_PUBLIC_APP_ENV` | Browser and server | `development`, `staging`, or `production` |
| `NEXT_PUBLIC_SITE_URL` | Browser and server | Canonical public site URL |
| `API_BASE_URL` | Server only | Server-rendering API URL; falls back to `NEXT_PUBLIC_API_BASE_URL` |
| `API_TOKEN` | Server only | Optional bearer token for the external API |
| `REVALIDATE_SECRET` | Server only | Secret protecting the on-demand revalidation route |
| `OPENALEX_API_KEY` | Scripts only | Optional key for higher-rate professor discovery and verification |

The complete variable reference is available in [`.env.example`](.env.example).

## Available Commands

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript validation |
| `npm test` | Run unit tests |
| `npm run verify` | Run all standard lint, test, data, and structure checks |
| `npm run check:data` | Check duplicate entries, broken relationships, and country mismatches |
| `npm run check:routes` | Validate application route structure |
| `npm run check:cycles` | Detect circular imports |
| `npm run check:unused` | Detect unused files |
| `npm run check:types` | Run custom type-usage checks |
| `npm run verify:links` | Recheck official directory links |
| `npm run verify:professors` | Compare professor records with OpenAlex |
| `npm run discover:professors -- --missing 2` | Discover missing engineering professors for a university |

Before opening a pull request:

```bash
npm run verify
npm run build
```

## Project Structure

```text
app/              Next.js routes, layouts, and built-in API handlers
modules/          Feature modules and domain logic
shared/           Reusable UI, hooks, utilities, API, and browser state
core/             Providers, environment, composition roots, and site layout
infrastructure/   Bundled and REST data implementations
content/          Static content and bundled directory data
public/           Public static assets
scripts/          Data, route, architecture, and verification tools
docs/             Architecture and contributor documentation
```

Labrise uses a modular monolith: route files remain thin, features own their domain logic, and infrastructure implementations are selected through composition roots. See [Architecture](docs/ARCHITECTURE.md) for data flow, module boundaries, and backend integration guidance.

## Data and Quality

Directory entries aim to link to official institutional, laboratory, funder, or university sources. Labrise does not generate professor email addresses: an address is shown only when an official page lists it.

The repository includes automated checks for:

- Duplicate and orphaned records
- Invalid or inconsistent relationships
- Country and institution mismatches
- Route, import-cycle, and unused-code issues
- Official link availability
- Professor identity against OpenAlex

CI runs validation and the production build for pushes and pull requests. Official links are also checked on a scheduled weekly workflow.

## Contributing

Contributions are welcome.

1. Create a focused branch from `main`.
2. Follow the existing modular architecture and naming conventions.
3. Add or update tests for behavior changes.
4. Run `npm run verify` and `npm run build`.
5. Open a pull request with a clear description and verification steps.

For data corrections or missing entries, use the [contact page](https://scholarship-roadmap.vercel.app/contact) or email abdurrahmansoftw@gmail.com.

## Contact

- **Email:** abdurrahmansoftw@gmail.com
- **Location:** Dhaka, Bangladesh
- **GitHub:** https://github.com/abdurrahmanse/labrise

## License

A license has not yet been specified for this repository.
