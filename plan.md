# Digital Foundations — MVP Plan

## Goal
Build a 100% functional MVP web app that proves beginners can learn computer skills through guided simulation.

## MVP scope (this build)
- Responsive desktop-first web app (Vite + React + TypeScript)
- No backend/auth for MVP: local profile + progress saved in `localStorage`
- English only

### Included
1. **Onboarding**
   - Welcome (no prior knowledge assumed)
   - Goal selection (job, everyday tasks, confidence, school)
   - Accessibility setup (text size, reduced motion, high contrast)
   - Recommended starting lesson

2. **Learner dashboard**
   - Resume next lesson
   - Module/lesson list with status
   - Competency/skill progress
   - Saved progress summary

3. **Lesson player (core loop)**
   - Explain → Demonstrate → Guided practice → Independent practice → Assess → Real-world transfer
   - Clear instructions, progress indicator, Back/Next/Repeat/Help
   - Hints and recovery (no dead ends)
   - Undo/reset for simulator exercises

4. **Interactive simulator (DOM-based, accessible)**
   - Simulated desktop: taskbar/launcher, app windows (open/close/minimize/maximize/focus/drag)
   - Simulated File Explorer: folders/files, create/rename/move, Documents/Downloads
   - Simulated Notes app: type and save a document
   - Simulated Browser: address/search bar, simple page, download flow
   - State-based exercise evaluation (checks end state, not just click sequence)

5. **MVP curriculum (beginner track)**
   - Module 1: Computer basics (parts of a computer, windows/controls)
   - Module 2: Files and folders (files vs folders, create folder, save a document)
   - Module 3: Internet basics (browser navigation, safe download + find downloaded file)
   - Each lesson includes practice; key skills include independent practice

6. **Progress & competency**
   - Lesson states: not started / in progress / completed / mastered
   - Competency levels: Not started / Introduced / Guided practice / Independent
   - Auto-save and resume after refresh

7. **Accessibility & UX**
   - Keyboard operable controls, visible focus, semantic labels
   - Text-size control (normal/large/extra large)
   - High-contrast and reduced-motion toggles
   - Plain language, calm adult-friendly tone
   - No real passwords/sensitive data requested

8. **Real-world transfer**
   - End-of-skill checklist for doing the task on a real computer

## How to run
- Install: `npm install`
- Dev: `npm run dev`
- Production build: `npm run build`
- Preview build: `npm run preview`

## Deferred (post-MVP)
- Microsoft/Google full app simulations (Word/Excel/PowerPoint/Gmail/etc.)
- AI tutor (TechGuide) and voice
- Backend accounts/sync, org/instructor features
- Full curriculum levels 0-10, certificates, localization
- Advanced adaptive learning

## Acceptance criteria
- A new beginner can complete onboarding and finish a guided simulator exercise.
- User can make a mistake, get help, undo/reset, and still complete the task.
- Progress persists across page reload.
- Dashboard shows next lesson and mastered skills accurately.
- Core flows work by keyboard and at larger text sizes.
- `npm run build` succeeds.

---

# Full PRD (Source)

## Digital Foundations
### Product Requirements Document (PRD), Learning Architecture & Implementation Specification

**Product:** Digital Foundations  
**Category:** Digital literacy, computer training, and productivity software education  
**Platform:** Responsive web application, desktop-first with tablet support  
**Primary audience:** Absolute beginners, older adults, smartphone-only users, job seekers, and adults returning to education  
**Business model:** To be determined  
**Product vision:** Make anyone capable of using a modern computer and common productivity software confidently, safely, and independently.

---

## 1. Executive Summary

Digital Foundations is a comprehensive, interactive learning platform that teaches people how to use computers and the most widely used productivity applications from the ground up.

Unlike conventional online courses that rely on videos, written instructions, and quizzes, Digital Foundations provides an interactive learning environment in which users can practice real tasks in a safe simulation before applying those skills in real applications.

The platform combines:
- A complete beginner-friendly computer literacy curriculum.
- An interactive desktop and productivity application simulator.
- Step-by-step guided lessons with visual demonstrations.
- An AI-powered personal tutor.
- Practical exercises based on real-world scenarios.
- Adaptive learning and personalized revision.
- Training for Microsoft 365 and Google Workspace.
- Assessments that measure demonstrated skills rather than memorization.
- Accessibility, multilingual support, and optional instructor tools.

The ultimate objective is not merely to teach users where buttons are located. It is to help them develop the confidence, understanding, and practical ability to accomplish everyday personal, educational, and professional tasks.

### 1.1 Product principles
1. **No prior knowledge required.** Never assume that a learner understands a computer term or action.
2. **Demonstrate, then practice.** Every important concept should include a visual explanation and an opportunity to perform the action.
3. **Mistakes are safe.** Users can undo actions, restart exercises, and request help without losing progress.
4. **Teach understanding, not memorization.** Users learn concepts that transfer between applications and software versions.
5. **Practice independently.** Guidance gradually decreases as users become more capable.
6. **Respect the learner.** Use adult-appropriate language, realistic tasks, and a supportive tone without making users feel childish.
7. **Accessibility is foundational.** Every core learning activity must be usable by people with different physical, sensory, cognitive, and language needs.
8. **Measure real capability.** Completion means demonstrating a skill, not simply watching a lesson.

---

## 2. Target Audience and User Personas

### 2.1 Primary personas

#### Persona A: The complete beginner
Has never operated a computer independently.
Needs to learn: turning on/shutting down, mouse/trackpad/keyboard, opening programs and navigating windows, browsing internet, creating/saving files, using email and office apps.
**Success outcome:** Can independently perform basic computer tasks without continuous assistance.

#### Persona B: The smartphone-only user
Comfortable on smartphone but unfamiliar with desktop computing.
Needs to understand: apps/browser tabs/windows differences, desktop file management, downloading/uploading, keyboard shortcuts, multitasking, saving/sharing files.
**Success outcome:** Can transition from smartphone-based activities to computer-based work.

#### Persona C: The returning adult
Limited/outdated computer experience; wants employability.
Needs: Word/Docs, Excel/Sheets, professional email/calendar, online meetings, sharing/collaboration, practical workplace exercises.
**Success outcome:** Can complete common office tasks independently.

#### Persona D: The older adult
May have unfamiliarity, reduced dexterity, vision difficulties, or anxiety about mistakes.
Needs: adjustable text/interface, slower pace, clear demonstrations, repetition/revision, simple recovery, calm respectful experience.
**Success outcome:** Can confidently manage everyday digital activities.

#### Persona E: The educator or workforce trainer
Uses platform for class/community/workforce/adult education.
Needs: assignable lessons, progress reports, skills assessments, class management, printable/downloadable summaries, accessible materials.
**Success outcome:** Can monitor practical competency without manually supervising every exercise.

### 2.2 User experience commitments
Every learner should be able to: pause/resume anytime; repeat without penalty; ask for plain-language explanation; increase text size and adjust pace; change language where available; skip demonstrated mastery; continue without voice interaction; recover from mistakes without losing work.

---

## 3. Product Scope

### 3.1 Core learning domains
1. Computer fundamentals and operating-system navigation.
2. Internet, web browsing, digital safety, and online accounts.
3. Files, folders, downloads, cloud storage, and document management.
4. Word processing, spreadsheets, and presentations.
5. Email, calendars, meetings, collaboration, and communication.
6. Practical digital workflows for employment, education, and everyday life.

### 3.2 Supported software families (initial curriculum)

| Category | Microsoft | Google |
|---|---|---|
| Documents | Word | Docs |
| Spreadsheets | Excel | Sheets |
| Presentations | PowerPoint | Slides |
| Email | Outlook | Gmail |
| Calendar | Outlook Calendar | Google Calendar |
| Cloud storage | OneDrive | Google Drive |
| Video meetings | Teams | Google Meet |
| Notes | OneNote | Google Keep |
| Forms and surveys | Microsoft Forms | Google Forms |
| Task management | Microsoft To Do | Google Tasks |
| Communication/collaboration | Teams | Chat/Workspace collaboration |

Curriculum prioritizes universally useful skills. Lessons must identify environment taught and be reviewed when interfaces change.

### 3.3 Explicit non-goals for first release
- Rebuild entire Microsoft or Google applications.
- Store/process learners' real email credentials.
- Automatically operate learner's computer without permission.
- Require paid Microsoft or Google subscription.
- Teach advanced programming or IT administration.
- Guarantee employment or professional certification.
- Cover every advanced feature before core competency.

---

## 4. Learning Architecture

### 4.1 The learning cycle
**Explain → Demonstrate → Practice together → Practice independently → Assess → Apply in real life**

- **Explain:** Introduce one concept in simple language.
- **Demonstrate:** Show short animation/visual demonstration.
- **Practice together:** Guided simulation with visual hints.
- **Practice independently:** Similar task with fewer hints.
- **Assess:** Demonstrate skill without step-by-step assistance.
- **Apply in real life:** Instructions for performing same task in actual app where appropriate.

### 4.2 Microlearning and lesson structure
- Typical lesson: 3–8 minutes. Longer projects: 10–25 minutes with checkpoints.
- One principal learning objective per lesson.
- Short clear instructions, optional narration/captions.
- Visible progress indicator, always-available Help, clear retry.
- Flexible pacing (no rushing).

### 4.3 Adaptive learning engine
Track: skills demonstrated, skills completed with assistance, repeated attempts, time since last practice, assessment results, confidence/preferred pace.
Recommend practice when struggling/forgetting; allow demonstrating existing knowledge to move ahead.
**Mastery rule:** Mastery requires defined competency requirements met. Video completion or a correct multiple-choice answer alone is insufficient for practical skills.

---

## 5. Curriculum and Learning Path

Progressive levels with modules, lessons, guided exercises, independent challenges, and assessments.

### Level 0: Getting Comfortable With Technology
Objective: Remove fear of using a computer.
Modules: what a computer does; desktop vs laptop vs tablet; monitor/keyboard/mouse/trackpad/speakers/ports; power/sleep; charging/connections; what an app is; what screen displays; getting help.
Exercises: identify components, match devices, locate power button, identify screen elements.
Assessment: basic computer-orientation challenge.

### Level 1: Mouse, Keyboard, and Screen Navigation
Objective: Physical and navigation skills for all later learning.
Modules: moving pointer; single/double click; right-click/context menus; drag; scrolling; keyboard keys; typing; backspace vs delete; Enter/Shift/Caps/arrow keys; selecting text; copy/cut/paste; windows/controls; maximize/minimize/resize/close; switching apps; shortcuts.
Practice: type short paragraph, correct mistakes, move window, switch apps, copy/paste sentence.
Assessment: sequence of navigation tasks independently.

### Level 2: Understanding the Internet
Objective: Use internet safely and navigate websites.
Modules: what internet is; browsers; windows vs tabs; address bar vs search; searching; open/close tabs; navigation buttons; links/buttons; website addresses; downloading/uploading; printing/saving webpage; ads/suspicious sites; secure connections/identity.
Practice: find public website, open two tabs, search doc, download sample file, find downloaded file, upload practice doc to simulated site.
Assessment: safe browsing and file-download challenge.

### Level 3: Accounts, Passwords, and Digital Safety
Objective: Protect accounts and recognize online risks.
Modules: accounts; usernames/email; strong unique passwords; password managers; MFA; phishing/fraud; suspicious links/attachments; impersonation/scams; privacy settings; sign in/out safely; shared/public computers; updates/security warnings; after suspected compromise; protecting personal info.
Practice: identify suspicious messages, compare password examples, simulated sign-in, choose safe response to suspicious attachment.
**Safety requirement:** Never ask learners to enter real passwords, authentication codes, recovery codes, or sensitive personal information into the training simulator.

### Level 4: Files, Folders, and Cloud Storage
Objective: Organize and retrieve digital information.
Modules: files/folders; names/extensions; create folder; naming/renaming; save/open/close; copy vs move; select multiple; delete/restore; Recycle Bin/Trash; search; Downloads/Documents; local vs cloud; Drive/OneDrive basics; upload/download; sync/offline; sharing permissions/links; storage limits/backups; formats (DOCX/XLSX/PPTX/PDF/images).
Practice project: Create `Job Search` folder, create résumé, save, rename, find, copy to second folder.
Assessment: file-organization challenge without guided hints.

### Level 5: Word Processing (Word & Docs)
Objective: Create, format, save, and share professional documents.
Modules: open app; blank doc; typing/editing; select text; correcting mistakes; undo/redo; font/size/color; bold/italic/underline; alignment/line spacing; bullets/numbered lists; headings/structure; page layout/margins; images; tables; spell-check/proofreading; saving/autosave; naming/organizing; export PDF; print; share; comments/suggestions; version history; Word vs Docs differences.
Projects: simple letter, résumé, one-page report, image+table, export PDF, share view-only.
Assessment: correctly formatted, saved, shareable document.

### Level 6: Spreadsheets (Excel & Sheets)
Objective: Organize info, basic calculations, interpret simple data.
Modules: what spreadsheets are; rows/columns/cells/addresses; enter text/numbers/dates; select/edit; column/row sizing; currency/percentages; simple tables; sort/filter; formulas; + - * /; SUM/AVERAGE; relative references (beginner); copy formulas; simple charts; rename worksheets; save/share; common formula errors; Excel vs Sheets differences.
Projects: household budget, monthly expense tracker, totals/averages, sort expenses, simple chart.
Assessment: practical spreadsheet task with formulas and basic formatting.
Advanced optional later: pivot tables, lookups, conditional formatting, complex formulas.

### Level 7: Presentations (PowerPoint & Slides)
Objective: Create and present simple professional slide deck.
Modules: what a presentation is; create/name; slides/layouts; add/format text; images; themes; add/rearrange slides; bullet lists; simple transitions; animations; presenter/slideshow modes; share/export; accessibility/readable design.
Project: five-slide presentation introducing self/hobby/service/small business.
Assessment: build and present simple slide deck.

### Level 8: Email and Professional Communication (Gmail & Outlook)
Objective: Communicate confidently using email.
Modules: inbox; reading/opening; composing; recipients/subject; reply/reply all/forward; To/CC/BCC; attach/download files; suspicious attachments; search; organize (folders/labels/categories); archive vs delete; spam/junk; signatures; drafts/sent; professional etiquette; phishing/impersonation; notifications; Gmail vs Outlook.
Projects: send professional email, attach résumé, reply, organize messages, identify suspicious email.
Assessment: realistic email workflow from compose to attach to verify sent.

### Level 9: Calendars, Meetings, and Collaboration
**Calendar (Google/Outlook):** events, create/edit/delete, reminders, invite attendees, respond to invitations, time zones, recurring events, sharing availability.
**Meet/Teams:** join meeting, mic/camera, mute/unmute, speakers/mics, chat, share screen safely, meeting links, invitations, basic audio/video troubleshooting.
**Collaboration:** share docs, viewer/commenter/editor permissions, real-time collaboration, comments, version history, shared folders, accidental public sharing, OneNote/Keep notes, intro to To Do/Google Tasks.
Assessment: schedule practice meeting, share doc with appropriate permissions, collaborate on sample file.

### Level 10: Integrated Workplace Skills
Objective: Combine multiple apps for realistic assignments.
Projects: (A) Apply for a job (find posting, create résumé, save/organize, export PDF, draft email, attach, calendar interview). (B) Household budget (spreadsheet, expenses, totals, chart, save/share). (C) Prepare presentation (report, slides, images, organize, share). (D) Organize small event (planning doc, expense sheet, calendar events, invitations, shared docs, presentation). (E) Run small business (customer contacts, professional message, appointment, presentation, organized shared folder).
**Final outcome:** Learner can perform common digital tasks independently and safely.

---

## 6. Interactive Simulation Engine

### 6.1 Simulated desktop environment
Simplified desktop with workspace, Start/launcher, taskbar/dock, simulated windows, basic file explorer, sample files/folders, simulated notifications, context menus/common controls. Teach transferable concepts, not exact OS imitation.

### 6.2 Simulated productivity applications
Simplified learning environments for Word/Docs, Excel/Sheets, PowerPoint/Slides, Gmail/Outlook, Calendar, Drive/OneDrive, Meet/Teams. Support interactions needed by curriculum (typing, selection, drag-drop, buttons, menus, forms, file ops, simple formulas). No need for full commercial feature parity.

### 6.3 Simulation architecture
Represent exercises as structured lesson data (not hard-coded UI behavior).
Exercise definition includes: learning objective, initial state, available actions, expected end state, valid action sequences, optional hints, error recovery, completion criteria, assessment rules. Evaluate by required state reached, not predetermined click sequence.

### 6.4 Progressive assistance
1. Demonstration (watch)
2. Guided practice (highlighted instructions)
3. Optional hint
4. Independent practice
5. Recovery mode
Allow restart of any exercise.

### 6.5 Real-world transfer
Each major simulated skill has corresponding real-world practice activity. Explain where to find feature in actual software and differences. Offer printable/on-screen checklist. Do not require learners to connect personal account.

---

## 7. AI Personal Tutor: TechGuide

### 7.1 Core capabilities
Explain terms in plain language; answer lesson questions; explain controls; offer simpler explanation; hint before answer; break tasks into steps; explain why action failed; recommend revision; text + optional voice; translated explanations in supported languages.

### 7.2 Context awareness
With consent, receive only info needed: current lesson, simulated app, exercise state, recent failed actions, relevant preferences. No unrestricted access to user's computer/mic/camera/personal files/browsing history.

### 7.3 Tutor behavior
No shaming/impatience/unnecessary jargon. Prefer hints before answers. Never claim real task completed when only simulated. Distinguish simulation from real products. Never ask for passwords/auth codes/sensitive info. Non-AI fallback for essential instructions. Acknowledge uncertainty about changing interfaces.

### 7.4 Tutor evaluation
Measure correctness, clarity, successful recovery, independent completion after help, safety/privacy compliance, accessibility of voice/text.

---

## 8. User Experience and Interface Design

### 8.1 Design principles
Calm, clear, adult-friendly, predictable.
Layout: top (course/progress/accessibility), left (optional roadmap), center (instructions+simulator), bottom (Back/Next/Repeat/Help), persistent Help. Avoid too many controls at once.

### 8.2 Accessibility (WCAG 2.2 AA baseline)
Adjustable text size (large default option), strong contrast, keyboard navigation, screen-reader-compatible controls, visible focus, captions/transcripts, no color-only meaning, reduced motion, large targets, clear focus indicators, browser zoom/responsive, plain language/predictable navigation, adequate time/no forced limits. Simulator must expose meaningful accessibility info to assistive tech.

### 8.3 Language support
Localization from beginning. Potential initial: English, Spanish, Urdu. Preserve meaning of computer terms while explaining naturally.

### 8.4 Onboarding
Welcome without assuming experience; ask goals; optional short skills check; preference for reading/audio/both; text-size/language adjustments; recommend path; begin with simple confidence-building task. No forced registration before intro lesson.

---

## 9. Assessment and Competency Framework

### 9.1 Assessment types
Knowledge checks, identification exercises, guided simulations, independent task completion, error-recovery challenges, integrated projects, real-world practice checklists.

### 9.2 Competency levels
- **Level 1 Introduced:** understands concept.
- **Level 2 Guided:** can perform with instructions.
- **Level 3 Independent:** completes without step-by-step assistance.
- **Level 4 Transferable:** completes similar task in different app/unfamiliar scenario.
Goal for core skills: Level 3 (Level 4 for foundational concepts).

### 9.3 Assessment rules
Unlimited practice attempts; distinguish practice from formal assessment; no penalty for mistakes; record assistance used; define passing criteria; realistic tasks over MCQ-only; specific feedback; reassess important skills after interval.

### 9.4 Certificates
Downloadable certificates identifying curriculum completed and skills demonstrated. Clearly distinguish from official Microsoft/Google/external certifications.

---

## 10. Learner Dashboard and Progress Tracking
Show: current course/next lesson, completed/mastered skills, recent achievements, practice recommendations, confidence trends, saved projects, resume, certificates. Progress emphasizes capability not speed. Optional achievements (non-pressuring).

---

## 11. Instructor and Organization Features (future-ready)
Instructor/learner roles, classes/cohorts, assignments, assessment results, competency reports, activity summaries, exportable reports, org accessibility/language defaults, optional LMS integration. Reporting shows demonstrated skills, not unnecessary private tutor conversations.

---

## 12. Technical Architecture

### 12.1 Recommended stack
| Layer | Recommendation |
|---|---|
| Frontend | React, TypeScript, mature accessible component library |
| Styling | CSS with design tokens and responsive layouts |
| Simulation | DOM-based interactive components and reusable state machine |
| Backend | Node.js with TypeScript |
| API | REST API with versioned endpoints |
| Database | PostgreSQL |
| Authentication | Secure, established auth provider/library |
| File storage | Object storage for permitted learner artifacts |
| AI tutor | Provider-agnostic service layer with controlled context |
| Testing | Unit, integration, e2e, accessibility, usability |
| Deployment | Managed cloud hosting with automated deployment pipelines |

### 12.2 Why DOM-based simulation
Supports keyboard interaction, screen readers, browser zoom, automated testing, individual controls, accessible focus management, responsive layouts. Canvas/SVG only for diagrams/animations.

### 12.3 High-level architecture
Frontend: dashboard, curriculum player, simulator, assessments, accessibility settings. Backend: auth, curriculum delivery, progress tracking, assessment evaluation, AI tutor orchestration. PostgreSQL for structured data. Object storage for authorized artifacts/assets. Optional CMS workflow.

### 12.4 Core data entities
User, UserPreferences, Course, Module, Lesson, Exercise, ExerciseAttempt, Competency, UserCompetency, Assessment, AssessmentResult, LearningSession, LearningArtifact, TutorSession, Certificate, Organization, OrganizationMembership. Stable IDs and versioned curriculum definitions. No raw passwords/secrets/unnecessary sensitive info.

---

## 13. API Requirements
Versioned routes, validated inputs, enforced authorization, consistent errors.
Representative endpoints: `GET /api/v1/courses`, `GET /api/v1/courses/:id`, `GET /api/v1/lessons/:id`, `POST /api/v1/lessons/:id/start`, `POST /api/v1/exercises/:id/attempts`, `GET /api/v1/progress`, `GET /api/v1/competencies`, `POST /api/v1/assessments/:id/submit`, `POST /api/v1/tutor/messages`, `GET /api/v1/artifacts`, `POST /api/v1/artifacts`, `GET /api/v1/certificates`.
Server-validated exercise evaluation; frontend must not award certificates by client-side flag.

---

## 14. Security, Privacy, and Reliability

### 14.1 Security
HTTPS, secure auth/session practices, least privilege, protect against common web vulns, validate inputs, rate-limit sensitive/AI endpoints, secure cookies, dependency updates, backups/restoration tests, no secrets in source/client bundles, log security events without unnecessary personal data.

### 14.2 Privacy
Collect minimum data; explain recorded data; account/data deletion process; retention periods for tutor/activity records; no personal content used for AI training without disclosed basis/permission; private projects by default; explicit permission before sharing/external accounts; avoid unnecessary tracking/ads.

### 14.3 Reliability
Auto-save at checkpoints; restore unfinished lessons; clear error messages; preserve competency evidence across content changes; non-AI fallback if tutor fails; monitor errors/critical workflow failures.

### 14.4 Performance targets (initial)
Core lesson pages <2.5s p75 (reference conditions); common simulator interactions <100ms p95; progress saves without interrupting; usable on typical home broadband/moderate mobile; essential content resilient to brief interruptions.

---

## 15. Analytics and Success Metrics

### 15.1 North-star metric
**Independent Task Success Rate:** % of core practical tasks completed successfully without step-by-step assistance.

### 15.2 Product KPIs
- **Learning outcomes:** independent task success, competency mastery, retention at 7/30 days, pre/post improvement, sim-to-real transfer.
- **Engagement:** lesson completion, return rate, retry rate, voluntary practice, abandonment points.
- **Learner confidence:** self-reported confidence before/after, perceived difficulty, confidence in independent completion.
- **Product quality:** accessibility defects, simulator error rate, tutor helpfulness/correctness, load time, progress-save failures, user-reported confusion.
- **Institutional:** cohort competency attainment, instructor intervention time, assigned project completion.

---

## 16. Content Management and Curriculum Governance
Structured lesson definitions, reusable instruction/hint components, exercise config, translation workflows, version history, review/approval states, prerequisites, accessibility checks, publication/rollback, app-specific labels, scheduled review of software-dependent lessons. Each lesson has owner, last-reviewed date, target app/version, review trigger.

---

## 17. Testing and Quality Assurance

### 17.1 Functional
Account/onboarding, lesson navigation, exercise completion, progress save/restore, assessment scoring, certificate generation, tutor interactions, language/accessibility settings, file/project persistence.

### 17.2 Simulation
Correct initial state, valid completion paths, incorrect-action handling, undo/reset, keyboard nav, screen-reader compatibility, restart/resume, accurate completion evaluation.

### 17.3 Usability
Test with genuine beginners (never used computer, smartphone-only, limited typing, prefer larger text, varied confidence). Observe task completion without intervention.

### 17.4 Accessibility
Automated checks + manual keyboard/screen-reader testing + testing with assistive-tech users.

### 17.5 Release criteria
No core lesson ships unless: measurable objective, validated completion rule, accessible instructions, working recovery paths, reviewed for accuracy, tested with representative beginners.

---

## 18. Phased Development Roadmap

### Phase 1: Discovery and validation
User interviews/research, curriculum map, competency framework, design system, clickable prototype, accessibility requirements, tech decisions. Exit: beginners can navigate prototype.

### Phase 2: Minimum Viable Product
Account/onboarding, dashboard, lesson player, progress tracking, computer basics simulator, mouse/keyboard lessons, windows/browser/file simulations, initial assessments. Exit: beginner completes initial curriculum, saves progress, demonstrates core navigation.

### Phase 3: Core Productivity Skills
Word/Docs, Excel/Sheets, PowerPoint/Slides, Email simulations, structured exercise engine, independent assessments, basic certificates.

### Phase 4: AI Tutor and Real-World Transfer
TechGuide, optional voice, progressive hints, personalized revision, real-app practice guides, transfer assessments, content-management tools.

### Phase 5: Collaboration and Expanded Applications
Calendar, Teams/Meet, Drive/OneDrive, notes/tasks, forms/surveys, integrated workplace projects.

### Phase 6: Beta, accessibility, and launch
Usability testing, accessibility audit/remediation, security/privacy review, performance testing, AI evaluation, curriculum accuracy review, monitoring, support docs, launch readiness.

### Phase 7: Continuous improvement
More languages, mobile-specific lessons, advanced courses, institutional accounts/reporting, curriculum updates, retention research, more projects.

---

## 19. Minimum Viable Product Definition

### Required for MVP
Responsive web app; beginner-friendly onboarding; course/lesson navigation; accessible computer-basics simulator; mouse/keyboard practice; window/browser navigation; file/folder exercises; download/upload simulations; guided+independent modes; undo/reset/contextual help; account-based progress persistence; basic competency assessments; foundational accessibility; privacy/security controls; small set of real-world transfer activities.

### Defer until after MVP validation
Full MS/Google coverage; voice AI tutoring; complex adaptive learning; institutional admin; advanced collaboration; extensive certification pathways; sophisticated gamification.

---

## 20. Definition of Done
1. Genuine beginner can start without prior knowledge.
2. Learner can navigate training environment without external assistance.
3. Core lessons teach measurable practical skills.
4. Simulator supports reliable practice and error recovery.
5. Progress saved/restored correctly.
6. Curriculum includes real-world transfer activities.
7. AI tutor (where enabled) provides safe and accurate assistance.
8. Core workflows meet accessibility requirements.
9. Privacy/security/account-management implemented.
10. Assessments measure independent performance.
11. Curriculum content versioned and maintainable.
12. Beta testing shows meaningful improvement in practical competency.
13. Monitoring/support/incident-response in place.

---

## 21. Final Product Vision
Digital Foundations should function as a personal digital-skills coach that patiently teaches learners how to navigate technology, understand unfamiliar concepts, recover from mistakes, and complete practical tasks on their own.

**Ultimate measure of success:** a learner who once felt intimidated by a computer can sit down in front of an unfamiliar application, understand what they are seeing, find the tools they need, complete a task, and recover confidently when something goes wrong.
