# Fluxo Limpo - Minimal MVP Scaffold

This is a minimal scaffold for the **Fluxo Limpo** project (MVP). It includes:
- Next.js app (minimal)
- Image OCR using **tesseract.js** (runs in browser)
- CSV parsing using **papaparse**

**Limitations of this scaffold (quick notes):**
- PDF parsing is not included here (recommended later via a backend using `pdf-parse` or serverless function).
- Styling is minimal — focus is on functionality for local testing.
- Firestore / Auth not included in this scaffold but can be integrated later.

## How to run locally

1. Install Node.js (v18+ recommended) and Git.
2. Extract the zip or clone the repo.
3. Install dependencies:
```bash
npm install
```
4. Run development server:
```bash
npm run dev
```
5. Open http://localhost:3000 in your browser.

## How to push to your GitHub and deploy to Vercel (quick steps)

```bash
# inside project folder
git init
git add .
git commit -m "Initial Fluxo Limpo scaffold"
git remote add origin https://github.com/felippefarao/fluxo-limpo.git
git branch -M main
git push -u origin main
```

Then go to https://vercel.com/import/git and import the repo (login with your GitHub). Vercel detects Next.js automatically.

---
If you want, I can continue and expand this scaffold to include:
- PDF parsing and improved OCR handling
- Firebase Auth + Firestore
- Full dashboard, filters and inline editing
Tell me and I will extend the codebase.
