# Digital Foundations â€” Build Tasks

## Foundation
- [x] Read PRD and define scope
- [x] Create project plan (`plan.md`) including full PRD
- [x] Scaffold Vite + React + TypeScript app
- [x] Install dependencies
- [x] Set up app structure (types, storage, data, components)

## Core App
- [x] App shell/layout with top bar, footer, skip link
- [x] View routing (onboarding/dashboard/lesson/certificate/glossary/assessment)
- [x] LocalStorage persistence (settings + progress)
- [x] Apply accessibility settings (text size, high contrast, reduced motion)

## Onboarding
- [x] Welcome step (no prior knowledge assumed)
- [x] Goal selection + optional name
- [x] Accessibility setup (text size/high contrast/reduced motion)
- [x] Learning plan/recommendation step
- [x] No forced registration

## Dashboard
- [x] Welcome/progress summary
- [x] Resume/next lesson CTA
- [x] Competency progress list
- [x] Module/lesson list with statuses
- [x] Lesson search/filter
- [x] Settings panel
- [x] Reset progress
- [x] Skills check / glossary / certificate access

## Lesson Player
- [x] Step-by-step lesson flow
- [x] Explain/demo/quiz/practice/transfer step rendering
- [x] Progress bar and step navigation
- [x] Help panel + contextual TechGuide tip
- [x] Quiz checking and feedback
- [x] Practice completion gating
- [x] Lesson completion/mastery logic
- [x] Real-world transfer checklist

## Simulator
- [x] DOM desktop environment
- [x] Taskbar/start area and app launching
- [x] Window open/minimize/maximize/close/focus/restore
- [x] File Explorer (Documents/Downloads, create folder, select/move)
- [x] Notes app (type + save dialog)
- [x] Browser app (home/library/download)
- [x] Email app (compose/send/attachment practice)
- [x] Writer app (type/bold/save practice)
- [x] Spreadsheet app (cells/formula/SUM practice)
- [x] Calendar app (create event/reminder practice)
- [x] Slides app (basic slide editing practice UI)
- [x] Microsoft/Google style toggle in simulator (Word/Docs, Excel/Sheets, Outlook/Gmail, Drive/File Explorer, Calendar, Slides clone layouts)
- [x] Exercise engine with state-based goal checks
- [x] Guided hints and reset
- [x] Safe practice messaging (no real passwords / no real email sent)

## Curriculum (Full PRD coverage)
- [x] Module 1: Computer Basics (parts, windows/controls, mouse/keyboard basics)
- [x] Module 2: Files and Folders (concepts, create folder, save document)
- [x] Module 3: Internet Basics (browser/download/find file)
- [x] Module 4: Safety and Accounts (passwords/phishing/safety)
- [x] Module 5: Documents (Word/Docs basics) â€” interactive Writer practice
- [x] Module 6: Spreadsheets (Excel/Sheets basics) â€” interactive Spreadsheet practice
- [x] Module 7: Presentations (PowerPoint/Slides basics)
- [x] Module 8: Email and Communication â€” interactive Email practice
- [x] Module 9: Calendar and Meetings â€” interactive Calendar practice
- [x] Module 10: Real-World Project (integrated workflow)
- [x] Real-world transfer checklists across lessons

## Extra Features
- [x] Glossary / plain-language help page
- [x] Skills assessment / placement quiz
- [x] Certificate view (print/save as PDF via browser print)
- [x] Rule-based TechGuide help tips (contextual, non-AI, safe)
- [x] Search/filter lessons

## Quality
- [x] Responsive layout
- [x] Keyboard/focus-visible styles
- [x] No sensitive data collection
- [x] Production build passes (`npm run build`)
- [ ] Manual browser smoke test (run `npm run dev`)
- [x] Next fidelity pass: ribbon commands (Writer/Sheet/Slides), right-click file menus, drag/drop file move, email reading pane + reply, Drive/Explorer grid/list toggle, Excel formula display + AutoSum/fill-handle visual, Slides multi-slide add/delete, browser chrome tabs, spacing/iconography polish
- [ ] Manual browser smoke test (run `npm run dev`)

## Notes
- Fully functional local web app covering the PRD curriculum with interactive simulator apps for files, notes, browser, email, writer, spreadsheet, and calendar.
- Future expansion: live AI API tutor, backend auth/sync, org/admin reporting, richer Office/Google fidelity, cloud deployment.


