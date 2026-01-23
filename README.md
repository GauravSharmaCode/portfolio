# Portfolio Website (Next.js)

Personal portfolio built with Next.js 14, React 18, TypeScript, and Tailwind CSS. The site highlights projects, technical focus areas, and contact details, with smooth scrolling sections and a particles background effect.

## Features

- Responsive layout with mobile navigation and animated background
- Modular section components for hero, tech stack, projects, and about copy
- Tailwind CSS utility styling with custom fonts via Google Fonts
- Deployed on Vercel with static optimization for the main page

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the local development server:

```bash
npm run dev
```

The app becomes available at http://localhost:3000. Hot reloading is enabled by default.

## Available Scripts

- `npm run dev` – start the Next.js development server
- `npm run build` – generate the optimized production build
- `npm run start` – serve the production build locally (after running build)

## Project Structure

```
app/
	layout.tsx          # Root layout loading fonts and wrapping the shell
	page.tsx            # Homepage entry that renders the Main component
components/
	common/             # Reusable UI pieces (TechIcons, Step)
	layout/             # Header, Footer, AppShell containers
	sections/           # Intro, Projects, About sections
data/                 # Structured content for projects and benefits
public/               # Static assets (profile image, particles config)
tailwind.config.js    # Tailwind theme configuration
postcss.config.js     # PostCSS setup used by Tailwind
```

## Deployment

This project targets Vercel. When pushing to the main branch, Vercel will:

1. Install dependencies using the Node version defined in package.json
2. Run `npm run build`
3. Serve the statically generated output

Ensure environment variables (if any) are added through the Vercel dashboard. Build artifacts such as .next remain excluded from version control; Vercel generates them during each deployment.
