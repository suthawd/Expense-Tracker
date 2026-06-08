# Expense Tracker

A simple personal expense tracker that runs entirely in the browser. Data is stored in `localStorage` — no server or database required.

## Features

- Add income and expense transactions
- Categories, dates, and optional notes
- Monthly and type filters
- Income, expense, and balance summary
- Dark mode
- Mobile-friendly layout

## Run locally

This project uses ES modules, so open it through a local web server (not by double-clicking `index.html`).

### Option 1: Python (if installed)

```bash
cd expense-tracker
python -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

### Option 2: Node.js (if installed)

```bash
npx serve .
```

### Option 3: VS Code / Cursor Live Server

Install the **Live Server** extension and open `index.html` with "Open with Live Server".

## Deploy to GitHub Pages

1. Create a GitHub repo named `expense-tracker`
2. Push this folder to the repo
3. Go to **Settings → Pages**
4. Set source to **Deploy from branch**
5. Choose `main` and `/ (root)` folder
6. Your app will be live at `https://<username>.github.io/expense-tracker/`

## Project structure

```
expense-tracker/
├── index.html
├── variables.css
├── style.css
├── app.js
├── storage.js
├── ui.js
├── utils.js
└── README.md
```
