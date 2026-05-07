# FuturePath v2 — Jamhuriya University of Science & Technology

A faculty-finder web app for high school graduates choosing their program at JUST.

## ✨ New Features in v2

| Feature | Description |
|---|---|
| 🌐 **Language Toggle** | Switch between English and Somali (Af-Soomaali) in one click |
| 📊 **Match Score Chart** | Visual bar chart showing how well you matched all 6 faculties |
| 🔍 **Live Search** | Instantly filter faculties by name, program, or career |
| 📄 **Share / Download** | Share result link or download a printable PDF report |
| 🔖 **Resume Quiz** | Auto-saves progress — pick up where you left off |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build for production

```bash
npm run build
```

## Project Structure

```
src/
├── context/
│   └── LanguageContext.jsx   # ← All EN/SO translations + toggle
├── hooks/
│   └── useQuizProgress.js   # ← SessionStorage save/resume
├── components/
│   ├── Navbar.jsx            # Language toggle button here
│   ├── Footer.jsx
│   └── FacultyModal.jsx
├── constants/
│   └── theme.js             # ← Colors & university branding
├── data/
│   ├── faculties.js         # ← Edit faculty info here
│   └── questions.js         # ← Edit quiz questions here
├── pages/
│   ├── Home.jsx
│   ├── Browse.jsx           # Live search + filters
│   ├── Quiz.jsx             # Progress save/resume banner
│   └── Result.jsx           # Score chart + share/download
├── App.jsx
├── main.jsx
└── index.css
```

## How to Customize

- **Colors / branding** → `src/constants/theme.js`
- **Add translations** → `src/context/LanguageContext.jsx`
- **Edit faculties** → `src/data/faculties.js`
- **Edit quiz questions** → `src/data/questions.js`
