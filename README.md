# Sumit Sunar Portfolio

Personal portfolio website for **Sumit Sunar** — MERN Stack Developer | React.js & Node.js Developer based in Pokhara, Nepal.

Built with **React 19**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**, featuring light/dark theme persistence, interactive code snippets, filterable skills, expandable project architecture details, and direct PDF resume viewing.

## Project Structure

- `index.html` — entry HTML, SEO/Open Graph metadata, JSON-LD structured data, and favicon links
- `src/data/portfolioData.js` — centralized profile, skills, projects, education, and language data
- `src/components/` — modular UI sections (`Header`, `Hero`, `About`, `Skills`, `Projects`, `Education`, `Contact`, `SectionHeading`)
- `src/hooks/` — `useTheme` and `useActiveSection` hooks
- `public/` — static assets (`Sumit-Sunar-Resume.pdf`, `assets/img/favicon.png`, `assets/img/sumit.webp`, `robots.txt`, `sitemap.xml`)

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
