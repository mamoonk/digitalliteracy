<div align="center">

# 🖥️ Digital Foundations

### A safe, hands-on digital literacy learning app for beginners

**Practice real computer skills — without fear of breaking anything.**

[![Built with React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5%2F7-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](#contributing)

<br/>

> **Digital Foundations** helps adults build confidence with computers through guided lessons, a safe simulated desktop, and real-world practice tasks.

</div>

---

## ✨ What it is

**Digital Foundations** is a local-first web app that teaches essential computer skills using a simple learning loop:

**Explain → Demo → Guided Practice → Independent Practice → Quiz → Real-life Transfer**

Learners practice inside a **safe simulated computer** (no real accounts, no real emails, no real passwords) while learning skills they can transfer to real devices.

## 🎯 Key features

- 🧭 **Friendly onboarding** — goal selection, accessibility setup, personalized learning plan
- 📚 **10 modules / 15 lessons** — from computer basics to real-world digital tasks
- 🖱️ **Interactive desktop simulator** — practice windows, files, browser, email, docs, spreadsheets, calendar, and slides
- 🪟 **Microsoft / Google style toggle** — switch familiar UI styles (Word/Docs, Excel/Sheets, Outlook/Gmail, Drive/File Explorer, Calendar, Slides)
- ✅ **State-based practice validation** — exercises complete when the learner does the right action
- 💡 **Guided hints + TechGuide tips** — contextual, rule-based help (no external AI API required)
- ♿ **Accessibility controls** — text size, high contrast, reduced motion
- 📊 **Progress tracking** — saved locally in the browser (`localStorage`)
- 🧠 **Skills check / placement quiz** — find the right starting point
- 📤 **Progress export (JSON/CSV)** — local report for learners/instructors/admins
- 🤖 **Tutor architecture** — rule-based by default, optional API via `VITE_TUTOR_API`
- 🧪 **Automated tests + CI** — Vitest tests and GitHub Actions build/deploy workflow
- 📖 **Plain-language glossary** — simple definitions for common tech terms
- 🏅 **Printable certificate** — celebrate progress (print/save as PDF via browser)
- 🔒 **Privacy-safe by design** — no backend, no account required, no real credentials collected

## 🧩 Simulator practice (high-fidelity UI clones)

The built-in simulator includes safe, interactive clones inspired by common workplace tools:

| Practice area | Microsoft-style | Google-style |
|---|---|---|
| Files | File Explorer | Drive |
| Email | Outlook | Gmail |
| Documents | Word | Docs |
| Spreadsheets | Excel | Sheets |
| Presentations | PowerPoint | Slides |
| Calendar | Outlook Calendar | Google Calendar |
| Browser | Edge-style | Chrome-style |

**Simulator capabilities include:**
- Open/minimize/maximize/close windows
- Create folders, select/move files, drag-and-drop, right-click menus
- List/grid file views
- Save documents with name + location
- Download a practice file and find it in Downloads
- Compose/send practice email with reading pane and reply
- Format/write documents with ribbon controls
- Use spreadsheet formulas (`=SUM(A1:A3)`) with AutoSum and formula display
- Create calendar events with reminders
- Create/edit multiple slides

> ⚠️ The simulator is a **high-fidelity functional DOM clone** for learning. It is not affiliated with, endorsed by, or a pixel-perfect replica of Microsoft or Google products.

## 📚 Curriculum (PRD-aligned)

| Module | What learners practice |
|---|---|
| 1. Computer Basics | Parts of a computer, mouse/keyboard, windows and controls |
| 2. Files and Folders | Finding, creating, saving, and organizing files |
| 3. Internet Basics | Browser navigation, safe downloads, finding files |
| 4. Safety and Accounts | Passwords, scams/phishing, safe habits |
| 5. Documents | Creating and formatting a simple document |
| 6. Spreadsheets | Cells, rows/columns, totals with formulas |
| 7. Presentations | Slide basics and clear structure |
| 8. Email & Communication | Compose/send, attachments, clear subjects |
| 9. Calendar & Meetings | Events, reminders, meeting basics |
| 10. Real-World Project | End-to-end workflow (folder → document → find file) |

## 🚀 Quick start

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS recommended)

### Run locally

```bash
# install dependencies
npm install

# start dev server
npm run dev
```

Then open the local URL shown in your terminal (usually `http://localhost:5173`).

### Windows one-click launcher

Double-click **`start-digital-foundations.bat`** in the project folder, or use the **`Digital Foundations`** shortcut on your Desktop.

The batch file:
- Creates/updates the `Digital Foundations.lnk` Desktop shortcut automatically
- Installs dependencies with `npm install` if `node_modules` is missing
- Starts the dev server and opens the app in your browser (`http://localhost:5173`)

Options: `--shortcut-only` (only create/update the shortcut), `--no-shortcut` (skip shortcut creation), `--help`.

To create just the Desktop shortcut without starting the app:

```bat
start-digital-foundations.bat --shortcut-only
```

### Build for production

```bash
npm run build
npm run preview
```

## 🛠️ Tech stack

- **React 19 + TypeScript**
- **Vite** (dev/build)
- **LocalStorage** for progress/settings persistence
- **No backend required** (local-first MVP)

## 📁 Project structure

```text
src/
  components/
    Dashboard.tsx        # Home/progress/modules/settings
    DesktopSim.tsx       # Safe interactive desktop simulator
    LessonPlayer.tsx     # Step-by-step lesson experience
    Onboarding.tsx       # Beginner-friendly setup flow
    SkillsCheck.tsx      # Placement quiz
    Glossary.tsx         # Plain-language tech terms
    Certificate.tsx      # Printable completion certificate
  data/
    lessons.ts           # Curriculum and lesson content
    glossary.ts          # Glossary terms
  lib/
    storage.ts           # LocalStorage load/save/progress logic
  App.tsx                # App state + view routing
  App.css                # UI styles
  types.ts               # Shared TypeScript types
```

## 🔐 Privacy & safety

- No real login or password collection
- No real email sending
- No external AI API calls
- Progress stays in your browser (localStorage)
- Designed for safe practice and confidence-building

## 🗺️ Roadmap ideas

- [ ] Live AI tutor (optional API integration)
- [ ] User accounts + cloud sync
- [ ] Organization/admin reporting
- [ ] More lessons and languages
- [ ] Deeper simulator fidelity and accessibility audits
- [ ] Mobile/tablet-optimized practice flows

## 🤝 Contributing

Contributions are welcome!

1. Fork the repo
2. Create a branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes
4. Open a Pull Request

## 📄 License

This project is licensed under the **MIT License**. See [LICENSE](./LICENSE).

---

<div align="center">

**Built to make digital skills feel possible for everyone.**

</div>
