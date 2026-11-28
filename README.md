# Debarghya Biswas — Finance & Business Analytics Portfolio

A responsive Next.js 14 portfolio with a light fintech design system, the supplied professional portrait, original CV and credential documents, a collaborative corporate-finance case study, interactive Recharts visualizations, financial modelling controls, skills explorer, command palette and a mailto-based contact fallback.

## Deploy to Vercel (recommended)

### Option A — GitHub import

1. Extract this ZIP file on your computer.
2. Create a new, empty repository on GitHub.
3. Upload the **contents** of the `debarghya-portfolio` folder to the repository root (so `package.json`, `src/`, and `public/` are at the root, not nested in another folder).
4. Sign in to [Vercel](https://vercel.com), choose **Add New → Project**, and import that GitHub repository.
5. Keep the detected framework as **Next.js**. The project uses `npm install` and `npm run build`; no environment variables are required for the current version.
6. Select **Deploy**. Vercel will provide a public `*.vercel.app` URL when the deployment succeeds.

### Option B — Vercel CLI

Requirements: Node.js 20 or later and npm.

```bash
npm install
npm run build
npm install --global vercel
vercel
```

Follow the CLI prompts. For a production deployment, run:

```bash
vercel --prod
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Deployment configuration

- `vercel.json` declares the Next.js framework and standard npm build/install commands.
- `.nvmrc` selects Node.js 20; `package.json` requires Node.js 20 or later.
- No secrets or environment variables are needed by the current site.
- The contact form uses a `mailto:` fallback and does not store submissions. It opens a pre-filled email in the visitor's email application; configure a form/email provider if server-side submissions are needed.

## Content and accuracy notes

- The original CV is included at `public/documents/debarghya-biswas-cv.pdf`.
- The supplied professional portrait is included in `public/images/` as an original PNG and optimized WebP used by the site.
- Four original credential documents are integrated: CFI Financial Analysis and Modeling, Master Key Financial Analyst Skills, Google Foundations: Data, Data, Everywhere, and Google Prepare Data for Exploration.
- Excel Essential Training and Digital Marketing are listed in the CV but their matching original certificate files were not identified in the supplied project assets; no preview or verification link is fabricated for them.
- The original Tata research chapter is included at `public/documents/tata-sources-of-funds-research.docx`. Its reported figures and ratio labels contain internal inconsistencies; the portfolio labels figures as source-reported and displays a verification caveat rather than silently recalculating them.
- The financial analytics dashboard and model use hypothetical demonstration data, not company results.

## Before publishing

Review the public contact details and verify all academic and certificate information. Validate the financial research tables against the cited annual reports before using the project as a formal investment-research publication.
