import type { Lesson } from '../types';

export const lessons: Lesson[] = [
  // LEVEL 0-1
  {
    id: 'l1-computer-basics', moduleId: 'm1', moduleTitle: 'Module 1: Computer Basics', title: 'Parts of a computer', minutes: 4,
    objective: 'Understand what a computer, screen, keyboard, mouse, and pointer do.',
    competencyId: 'c-computer-basics', competencyName: 'Computer basics',
    steps: [
      { type: 'explain', id: 'l1-s1', title: 'What a computer does', body: 'A computer is a tool that helps you do everyday tasks: write letters, find information, send messages, and organize photos or documents. You do not need to know everything at once. You will learn one small skill at a time.', bullets: ['A screen shows you what the computer is doing.', 'A keyboard lets you type letters and numbers.', 'A mouse or trackpad lets you point to things and choose them.', 'The pointer is the small arrow on the screen that moves when you move the mouse.'], tip: 'If you make a mistake, that is normal. You can undo, go back, or try again.', visual: 'computer-parts' },
      { type: 'quiz', id: 'l1-q1', title: 'Quick check', question: 'What do you use to move the pointer on the screen?', options: ['A mouse or trackpad', 'The power cable', 'The speaker', 'The printer'], answerIndex: 0, explanation: 'A mouse or trackpad controls the pointer. The pointer shows where you are working on the screen.' },
      { type: 'quiz', id: 'l1-q2', title: 'Quick check', question: 'What is the screen for?', options: ['It shows information and what you are working on', 'It stores your papers', 'It charges the computer', 'It types letters by itself'], answerIndex: 0, explanation: 'The screen displays what the computer is doing, like documents, websites, and buttons you can use.' },
      { type: 'transfer', id: 'l1-t1', title: 'Try it in real life', body: 'When you are near a real computer, take a moment to notice its parts. There is no rush.', checklist: ['Find the screen.', 'Find the keyboard.', 'Find the mouse or trackpad.', 'Find the power button (do not press it unless you need to).'] },
    ],
  },
  {
    id: 'l2-mouse-windows', moduleId: 'm1', moduleTitle: 'Module 1: Computer Basics', title: 'Using windows and controls', minutes: 6,
    objective: 'Open, move focus to, and control windows on the screen.',
    competencyId: 'c-navigation', competencyName: 'Screen navigation',
    steps: [
      { type: 'explain', id: 'l2-s1', title: 'What is a window?', body: 'A window is a box on the screen that shows a program. You can have more than one window open at the same time. Each window has controls at the top:', bullets: ['Minimize ( — ) hides the window for a moment without closing it.', 'Maximize ( □ ) makes the window fill the screen.', 'Close ( X ) closes the window.', 'The title bar is the top strip that shows the window name.'], tip: 'If a window disappears, it may be minimized. Look for it on the taskbar at the bottom.', visual: 'window' },
      { type: 'demo', id: 'l2-d1', title: 'See how it works', body: 'In the practice, you will open File Explorer from the desktop. Then you will use the window controls. Watch for the highlighted area — that shows where to click.', visual: 'window-controls' },
      { type: 'practice', id: 'l2-p1', title: 'Guided practice: Open File Explorer', instruction: 'Open the File Explorer app. Look for the icon named "File Explorer" on the desktop and click it once.', exerciseId: 'open-file-explorer', mode: 'guided', successMessage: 'Great job. You opened a window. You can see its name at the top.' },
      { type: 'practice', id: 'l2-p2', title: 'Practice: Use window controls', instruction: 'Try the window controls. First minimize the File Explorer window, then bring it back by clicking "File Explorer" on the taskbar. When you are done, close the window.', exerciseId: 'window-controls', mode: 'guided', successMessage: 'Nice work. You controlled a window — a key skill for using any computer.' },
      { type: 'transfer', id: 'l2-t1', title: 'Try it in real life', body: 'On a real computer, windows work the same way. The buttons may look slightly different, but the idea is the same.', checklist: ['Open any program (for example, a browser).', 'Try minimizing it, then bring it back from the taskbar/dock.', 'Try maximizing and restoring it.', 'Close it when you are finished.'] },
    ],
  },
  {
    id: 'l3-keyboard-mouse', moduleId: 'm1', moduleTitle: 'Module 1: Computer Basics', title: 'Mouse and keyboard basics', minutes: 5,
    objective: 'Learn common mouse actions and keyboard keys used every day.',
    competencyId: 'c-navigation', competencyName: 'Screen navigation',
    steps: [
      { type: 'explain', id: 'l3-s1', title: 'Mouse and keyboard', body: 'The mouse and keyboard help you tell the computer what to do.', bullets: ['Click: press the left mouse button once to select or open something.', 'Double-click: press twice quickly (often used to open).', 'Right-click: shows extra options (a menu).', 'Scroll: move up/down on a page.', 'Backspace removes text to the left. Enter makes a new line or confirms.', 'Ctrl+C copies, Ctrl+V pastes, Ctrl+Z undoes (Cmd on Mac).'], visual: 'mouse' },
      { type: 'quiz', id: 'l3-q1', title: 'Quick check', question: 'Which key removes the letter before the cursor?', options: ['Backspace', 'Enter', 'Shift', 'Space'], answerIndex: 0, explanation: 'Backspace removes the character to the left of where you are typing.' },
      { type: 'quiz', id: 'l3-q2', title: 'Quick check', question: 'What does Ctrl+Z (or Cmd+Z) usually do?', options: ['Undo the last action', 'Close the computer', 'Print the page', 'Delete everything'], answerIndex: 0, explanation: 'Undo reverses your last action. It is a safe way to recover from mistakes.' },
      { type: 'transfer', id: 'l3-t1', title: 'Try it in real life', body: 'Practice these small actions on a real computer when you can.', checklist: ['Click an icon once to select it.', 'Type a few words and use Backspace to fix a mistake.', 'Try Ctrl+Z (or Cmd+Z) to undo.'] },
    ],
  },

  // LEVEL 2/3/4 Files & Internet basics
  {
    id: 'l4-files-folders', moduleId: 'm2', moduleTitle: 'Module 2: Files and Folders', title: 'Files, folders, and saving', minutes: 5,
    objective: 'Understand files and folders, and know why saving matters.',
    competencyId: 'c-files', competencyName: 'Files and folders',
    steps: [
      { type: 'explain', id: 'l4-s1', title: 'Files and folders', body: 'A file is a single item on your computer, like a letter, photo, or spreadsheet. A folder is a place to keep related files together so you can find them later.', bullets: ['Think of a folder like a real folder that holds papers.', 'A file name helps you know what is inside (for example, "Resume").', 'Saving means keeping your work so it is still there later.', 'The Documents folder is a common place to save your work.', 'The Downloads folder is where files from the internet usually go.'], tip: 'A good habit: save your work and give it a clear name you will recognize later.', visual: 'files' },
      { type: 'quiz', id: 'l4-q1', title: 'Quick check', question: 'You wrote a letter and want to keep it for later. What should you do?', options: ['Save the file', 'Close the screen', 'Turn off the mouse', 'Open a new tab'], answerIndex: 0, explanation: 'Saving keeps your work on the computer so you can open it again later.' },
      { type: 'quiz', id: 'l4-q2', title: 'Quick check', question: 'What is a folder used for?', options: ['To organize related files in one place', 'To make the computer louder', 'To connect to the internet', 'To print a page'], answerIndex: 0, explanation: 'Folders help you organize files so they are easy to find.' },
      { type: 'transfer', id: 'l4-t1', title: 'Try it in real life', body: 'Think about something you might want to keep on a computer.', checklist: ['Imagine you are writing a résumé. What would you name the file?', 'Which folder would you save it in?', 'Why is a clear name better than "Document1"?'] },
    ],
  },
  {
    id: 'l5-create-folder', moduleId: 'm2', moduleTitle: 'Module 2: Files and Folders', title: 'Create a folder', minutes: 5,
    objective: 'Create a new folder and give it a clear name.',
    competencyId: 'c-file-organize', competencyName: 'Organizing files',
    steps: [
      { type: 'explain', id: 'l5-s1', title: 'Creating a folder', body: 'When you start a new project, like a job search, it helps to make a folder for it. Then all your related files stay together.', bullets: ['Open File Explorer to see your folders.', 'Choose where the folder should go (for example, Documents).', 'Use "New folder" and type a clear name.'], visual: 'files' },
      { type: 'demo', id: 'l5-d1', title: 'See how it works', body: 'You will open File Explorer, go to Documents, and create a folder named "Job Search". The simulator will highlight what to do.', visual: 'create-folder' },
      { type: 'practice', id: 'l5-p1', title: 'Guided practice: Create a folder', instruction: 'Create a new folder named "Job Search" inside Documents. Hint: open File Explorer, click Documents, then click "New folder".', exerciseId: 'create-folder', mode: 'guided', successMessage: 'You created a folder. This is how you keep your work organized.' },
      { type: 'practice', id: 'l5-p2', title: 'Independent practice: Do it again', instruction: 'Try it once more with less help. Create a folder named "Job Search" in Documents. (If it already exists, you can continue.)', exerciseId: 'create-folder', mode: 'independent', successMessage: 'You did it independently. That is real progress.' },
      { type: 'transfer', id: 'l5-t1', title: 'Try it in real life', body: 'On a real computer, creating a folder works very similarly.', checklist: ['Open File Explorer (Windows) or Finder (Mac).', 'Go to Documents.', 'Create a new folder with a name you choose.', 'Open the folder to see that it is empty and ready to use.'] },
    ],
  },
  {
    id: 'l5b-move',
    moduleId: 'm2',
    moduleTitle: 'Module 2: Files and Folders',
    title: 'Move a file into a folder',
    minutes: 5,
    objective: 'Move a file into the right folder to stay organized.',
    competencyId: 'c-folders',
    competencyName: 'Files and folders',
    steps: [
      { type: 'explain', id: 'l5b-s1', title: 'Why move files?', body: 'Sometimes a file is saved in the wrong place. You can move it into the correct folder.', bullets: ['Keep related files together (for example, all job files in "Job Search").', 'You can drag and drop files, or use a Move action.', 'After moving, check the destination folder to confirm.'], visual: 'files' },
      { type: 'demo', id: 'l5b-d1', title: 'See how it works', body: 'You will move "My Resume" into the "Job Search" folder.', visual: 'save-file' },
      { type: 'practice', id: 'l5b-p1', title: 'Guided practice: Move a file', instruction: 'Make sure "Job Search" folder exists in Documents and "My Resume" is in Documents. Then move "My Resume" into "Job Search" (drag it onto the folder, or select it and use Move).', exerciseId: 'move-file', mode: 'guided', successMessage: 'You moved a file into the right folder.' },
      { type: 'quiz', id: 'l5b-q1', title: 'Quick check', question: 'Why is moving files into folders helpful?', options: ['It keeps related files organized and easier to find', 'It deletes the file', 'It sends the file by email', 'It turns off the computer'], answerIndex: 0, explanation: 'Organizing files saves time and prevents confusion.' },
    ],
  },
  {
    id: 'l6-save-document', moduleId: 'm2', moduleTitle: 'Module 2: Files and Folders', title: 'Save a document', minutes: 7,
    objective: 'Type a short note and save it with a clear name in the right folder.',
    competencyId: 'c-save', competencyName: 'Saving documents',
    steps: [
      { type: 'explain', id: 'l6-s1', title: 'How saving works', body: 'When you create something on a computer, it is important to save it. Saving asks two important questions:', bullets: ['Where do you want to keep it? (the folder)', 'What do you want to call it? (the file name)', 'After you save, you can close the program and open the file later.'], tip: 'Use names that make sense later, like "My Resume" instead of "asdf".', visual: 'save' },
      { type: 'demo', id: 'l6-d1', title: 'See how it works', body: 'You will open Notes, type a short message, click Save, choose Documents, name the file "My Resume", and confirm Save.', visual: 'save-file' },
      { type: 'practice', id: 'l6-p1', title: 'Guided practice: Save a document', instruction: 'Open Notes, type your name (or any text), then save the file as "My Resume" in the Documents folder.', exerciseId: 'save-document', mode: 'guided', successMessage: 'Your document was saved. You chose where it goes and what it is called.' },
      { type: 'practice', id: 'l6-p2', title: 'Independent practice: Save it yourself', instruction: 'Save a note named "My Resume" in Documents. This time, try with fewer hints.', exerciseId: 'save-document', mode: 'independent', successMessage: 'Excellent. Saving is one of the most important computer skills.' },
      { type: 'transfer', id: 'l6-t1', title: 'Try it in real life', body: 'In real apps like Word or Google Docs, saving works the same way. Some apps auto-save, but you should still check the file name and location.', checklist: ['Open a document app (Word, Google Docs, or Notes).', 'Type a short sentence.', 'Save the file with a clear name.', 'Notice which folder it was saved in.'] },
    ],
  },

  // LEVEL 2 Internet
  {
    id: 'l7-browser-basics', moduleId: 'm3', moduleTitle: 'Module 3: Internet Basics', title: 'Use a browser and download a file', minutes: 7,
    objective: 'Open a website in a browser and download a file safely into Downloads.',
    competencyId: 'c-browser', competencyName: 'Internet and downloads',
    steps: [
      { type: 'explain', id: 'l7-s1', title: 'Browsers and downloads', body: 'A browser is the app you use to visit websites. When you download a file, the computer saves a copy of it — usually in the Downloads folder.', bullets: ['The address bar shows where you are on the internet.', 'A link or button can open a page or download a file.', 'After downloading, look in the Downloads folder to find your file.', 'Only download files from websites you trust.'], tip: 'If you cannot find a downloaded file, check the Downloads folder first.', visual: 'browser' },
      { type: 'demo', id: 'l7-d1', title: 'See how it works', body: 'You will open the Browser, visit the practice library page, download a file, then open File Explorer and check the Downloads folder.', visual: 'browser-download' },
      { type: 'practice', id: 'l7-p1', title: 'Guided practice: Download a file', instruction: 'Open the Browser, go to the "Practice Library" page, and download the "Practice Form". Then open File Explorer and look in Downloads to confirm it is there.', exerciseId: 'browser-download', mode: 'guided', successMessage: 'You downloaded a file and found it. That is a real-world computer skill.' },
      { type: 'quiz', id: 'l7-q1', title: 'Safety check', question: 'Where do downloaded files usually go?', options: ['The Downloads folder', 'The printer', 'The email app', 'They disappear'], answerIndex: 0, explanation: 'Most browsers save downloaded files to the Downloads folder unless you choose a different place.' },
      { type: 'transfer', id: 'l7-t1', title: 'Try it in real life', body: 'On a real computer, use the same steps carefully and only download from trusted sites.', checklist: ['Open a browser (Chrome, Edge, Safari, or Firefox).', 'Visit a website you trust.', 'Download a file.', 'Open your Downloads folder and find it.'] },
    ],
  },

  // LEVEL 3 Safety
  {
    id: 'l8-digital-safety', moduleId: 'm4', moduleTitle: 'Module 4: Safety and Accounts', title: 'Passwords and online safety', minutes: 6,
    objective: 'Recognize safe password habits and common online scams.',
    competencyId: 'c-safety', competencyName: 'Digital safety',
    steps: [
      { type: 'explain', id: 'l8-s1', title: 'Staying safe online', body: 'Your accounts (like email) protect your personal information. A few habits make a big difference.', bullets: ['Use a strong password: long, hard to guess, and different for each account.', 'Do not share passwords in messages or emails.', 'Be careful with unexpected messages asking you to click a link or open an attachment.', 'Check who a message is really from before replying.', 'When in doubt, do not click. Ask someone you trust or go to the official website yourself.'], tip: 'This training will never ask for your real password.', visual: 'safety' },
      { type: 'quiz', id: 'l8-q1', title: 'Safety check', question: 'You get an unexpected email saying "Your account is locked. Click here now and enter your password." What is the safest first step?', options: ['Do not click the link; go to the official website yourself or ask for help', 'Click quickly before it expires', 'Reply with your password', 'Forward it to everyone'], answerIndex: 0, explanation: 'Urgent unexpected messages can be scams (phishing). Do not use the link. Go to the real site directly or get help.' },
      { type: 'quiz', id: 'l8-q2', title: 'Safety check', question: 'Which password is stronger?', options: ['PurpleRiver!47coffee', 'password123', 'your name', '123456'], answerIndex: 0, explanation: 'Long passwords with mixed words/symbols are harder to guess. Avoid common words and personal info.' },
      { type: 'transfer', id: 'l8-t1', title: 'Try it in real life', body: 'Practice safe habits without entering real secrets here.', checklist: ['Check if your important accounts use different passwords.', 'Turn on multi-factor authentication where available.', 'Be suspicious of urgent "click now" messages.'] },
    ],
  },

  // LEVEL 5 Word processing
  {
    id: 'l9-documents', moduleId: 'm5', moduleTitle: 'Module 5: Documents (Word/Docs)', title: 'Create and format a document', minutes: 7,
    objective: 'Type, format, and save a simple document.',
    competencyId: 'c-docs', competencyName: 'Word processing',
    steps: [
      { type: 'explain', id: 'l9-s1', title: 'Word processors', body: 'A word processor (like Microsoft Word or Google Docs) is used to write letters, résumés, and reports.', bullets: ['You type text, then format it (bold, size, lists).', 'Always save with a clear name.', 'Use Undo (Ctrl/Cmd+Z) if you make a mistake.', 'You can export/share as PDF when needed.'], visual: 'document' },
      { type: 'demo', id: 'l9-d1', title: 'See how it works', body: 'You will type text in Writer, make it clear, and save it as "My Letter".', visual: 'doc-format' },
      { type: 'practice', id: 'l9-p1', title: 'Guided practice: Create a simple document', instruction: 'Open Writer, type a short letter (at least a few words), name it "My Letter", and click Save.', exerciseId: 'doc-format', mode: 'guided', successMessage: 'You created and saved a document.' },
      { type: 'quiz', id: 'l9-q1', title: 'Quick check', question: 'What should you do before closing a document you just wrote?', options: ['Save it with a clear name', 'Delete it', 'Unplug the keyboard', 'Change the wallpaper'], answerIndex: 0, explanation: 'Saving prevents losing your work and helps you find it later.' },
      { type: 'transfer', id: 'l9-t1', title: 'Try it in real life', body: 'Try this in Word or Google Docs.', checklist: ['Create a blank document.', 'Type a short paragraph.', 'Make the title bold.', 'Save it as "Practice Document".'] },
    ],
  },

  // LEVEL 6 Spreadsheets
  {
    id: 'l10-spreadsheets', moduleId: 'm6', moduleTitle: 'Module 6: Spreadsheets (Excel/Sheets)', title: 'Spreadsheet basics', minutes: 7,
    objective: 'Understand cells, rows, columns, and simple totals.',
    competencyId: 'c-sheets', competencyName: 'Spreadsheets',
    steps: [
      { type: 'explain', id: 'l10-s1', title: 'What is a spreadsheet?', body: 'A spreadsheet (like Excel or Google Sheets) organizes information in rows and columns. It can also calculate totals.', bullets: ['A cell is one box (like A1).', 'Columns go up/down (letters). Rows go left/right (numbers).', 'You can use formulas like =SUM(A1:A3) to add numbers.', 'Spreadsheets are great for budgets and lists.'], visual: 'spreadsheet' },
      { type: 'demo', id: 'l10-d1', title: 'See how it works', body: 'You will enter a formula to add numbers in the practice spreadsheet.', visual: 'spreadsheet-sum' },
      { type: 'practice', id: 'l10-p1', title: 'Guided practice: Add numbers', instruction: 'Open Spreadsheet. In cell A4 type =SUM(A1:A3) (or type 175) to calculate the total.', exerciseId: 'spreadsheet-sum', mode: 'guided', successMessage: 'You calculated a total in a spreadsheet.' },
      { type: 'quiz', id: 'l10-q2', title: 'Quick check', question: 'Which formula adds numbers?', options: ['=SUM(A1:A3)', '=DRAW(A1:A3)', '=EMAIL(A1:A3)', '=FOLDER(A1:A3)'], answerIndex: 0, explanation: 'SUM adds a range of numbers. Formulas usually start with =.' },
      { type: 'transfer', id: 'l10-t1', title: 'Try it in real life', body: 'Try a simple budget in Excel or Google Sheets.', checklist: ['Type "Rent", "Food", "Transport" in column A.', 'Type amounts in column B.', 'Use SUM to calculate the total.', 'Save the file as "Budget".'] },
    ],
  },

  // LEVEL 7 Presentations
  {
    id: 'l11-presentations', moduleId: 'm7', moduleTitle: 'Module 7: Presentations (PowerPoint/Slides)', title: 'Presentation basics', minutes: 6,
    objective: 'Understand slides and how to build a simple presentation.',
    competencyId: 'c-slides', competencyName: 'Presentations',
    steps: [
      { type: 'explain', id: 'l11-s1', title: 'Presentations', body: 'A presentation (PowerPoint or Google Slides) is a set of slides you show to people.', bullets: ['Each slide should have one clear idea.', 'Use large, readable text.', 'Pictures can help, but keep slides simple.', 'You can present in full-screen slideshow mode.'], visual: 'document' },
      { type: 'quiz', id: 'l11-q1', title: 'Quick check', question: 'What makes a good slide?', options: ['One clear idea and readable text', 'Lots of tiny text', 'As many colors as possible', 'No title'], answerIndex: 0, explanation: 'Simple, readable slides are easier for everyone to understand.' },
      { type: 'transfer', id: 'l11-t1', title: 'Try it in real life', body: 'Create a simple 3-slide presentation.', checklist: ['Slide 1: Title with your name.', 'Slide 2: Three bullet points about a topic.', 'Slide 3: A closing message or thank you.', 'Save and name the file clearly.'] },
    ],
  },

  // LEVEL 8 Email
  {
    id: 'l12-email', moduleId: 'm8', moduleTitle: 'Module 8: Email and Communication', title: 'Email basics', minutes: 7,
    objective: 'Understand how to read, write, and reply to email safely.',
    competencyId: 'c-email', competencyName: 'Email communication',
    steps: [
      { type: 'explain', id: 'l12-s1', title: 'How email works', body: 'Email is a way to send messages over the internet. It is commonly used for work, school, and services.', bullets: ['To: the main person you are writing to.', 'Subject: a short summary (for example, "Job application").', 'Message: clear and polite text.', 'Attach: add a file like a résumé.', 'Be careful with unexpected attachments/links.'], tip: 'Use a clear subject and a polite greeting/sign-off.', visual: 'email' },
      { type: 'demo', id: 'l12-d1', title: 'See how it works', body: 'You will compose and send a practice email in the simulator (no real email is sent).', visual: 'email-compose' },
      { type: 'practice', id: 'l12-p1', title: 'Guided practice: Compose an email', instruction: 'Open Email. Fill in To, Subject, and a short message, then click Send. (This is practice only.)', exerciseId: 'email-compose', mode: 'guided', successMessage: 'You composed and sent a practice email.' },
      { type: 'quiz', id: 'l12-q2', title: 'Quick check', question: 'You want to send your résumé with an email. What do you use?', options: ['Attach', 'Delete', 'Minimize', 'Wallpaper'], answerIndex: 0, explanation: 'The Attach (paperclip) option adds a file to your email.' },
      { type: 'transfer', id: 'l12-t1', title: 'Try it in real life', body: 'Practice writing a professional email (you can save as draft).', checklist: ['Write a clear subject line.', 'Add a greeting and short message.', 'Attach a file (if appropriate).', 'Check the recipient address before sending.'] },
    ],
  },

  // LEVEL 9 Calendar/Meetings
  {
    id: 'l13-calendar-meetings', moduleId: 'm9', moduleTitle: 'Module 9: Calendar and Meetings', title: 'Calendar and video meetings', minutes: 6,
    objective: 'Understand scheduling and basic video-meeting controls.',
    competencyId: 'c-calendar', competencyName: 'Calendar and meetings',
    steps: [
      { type: 'explain', id: 'l13-s1', title: 'Calendars and meetings', body: 'Calendars help you remember appointments. Video meetings let you talk with people online.', bullets: ['An event has a title, date, time, and sometimes a location/link.', 'Reminders help you be on time.', 'In video calls: mute/unmute mic, turn camera on/off, share screen carefully.', 'Join from a trusted meeting link.'], visual: 'calendar' },
      { type: 'demo', id: 'l13-d1', title: 'See how it works', body: 'You will create a calendar event with a title, date, and time.', visual: 'calendar-event' },
      { type: 'practice', id: 'l13-p1', title: 'Guided practice: Create an event', instruction: 'Open Calendar, create an event titled "Interview" (any date/time is fine), then save it.', exerciseId: 'calendar-event', mode: 'guided', successMessage: 'You created a calendar event.' },
      { type: 'quiz', id: 'l13-q1', title: 'Quick check', question: 'What does "mute" do in a video meeting?', options: ['Turns your microphone off so others cannot hear you', 'Deletes the meeting', 'Sends an email', 'Closes your calendar'], answerIndex: 0, explanation: 'Mute controls your microphone. You can unmute when you want to speak.' },
      { type: 'transfer', id: 'l13-t1', title: 'Try it in real life', body: 'Practice with your calendar or a meeting app.', checklist: ['Create a calendar event with title, date, and time.', 'Set a reminder.', 'In a meeting app, find the mute and camera buttons.'] },
    ],
  },

  // LEVEL 10 Integrated
  {
    id: 'l14-final-project', moduleId: 'm10', moduleTitle: 'Module 10: Real-World Project', title: 'Final project: apply for a job workflow', minutes: 10,
    objective: 'Combine skills: folders, document, browser, and email habits.',
    competencyId: 'c-integrated', competencyName: 'Integrated digital skills',
    steps: [
      { type: 'explain', id: 'l14-s1', title: 'Putting it all together', body: 'Real tasks usually use more than one app. Let’s practice a common workflow: preparing a job application.', bullets: ['Create a folder to stay organized.', 'Create/save a résumé document.', 'Download or find the information you need.', 'Write a clear email with an attachment (in real life).'], visual: 'files' },
      { type: 'practice', id: 'l14-p1', title: 'Step 1: Create your folder', instruction: 'Create a folder named "Job Search" in Documents.', exerciseId: 'create-folder', mode: 'guided', successMessage: 'Folder ready.' },
      { type: 'practice', id: 'l14-p2', title: 'Step 2: Save your résumé', instruction: 'Open Notes, type a short résumé line, and save it as "My Resume" in Documents.', exerciseId: 'save-document', mode: 'independent', successMessage: 'Résumé saved.' },
      { type: 'practice', id: 'l14-p3', title: 'Step 3: Download a form', instruction: 'Use the Browser to download the Practice Form, then confirm it is in Downloads using File Explorer.', exerciseId: 'browser-download', mode: 'independent', successMessage: 'You found the downloaded form.' },
      { type: 'quiz', id: 'l14-q1', title: 'Final check', question: 'You finished your résumé and need to send it. What is a good next step?', options: ['Write a clear email, attach the résumé file, and check the recipient before sending', 'Post your password online', 'Delete the file', 'Rename it randomly'], answerIndex: 0, explanation: 'A clear email with the correct attachment is a professional, safe workflow.' },
      { type: 'transfer', id: 'l14-t1', title: 'Real-world checklist', body: 'You can do this on a real computer when ready.', checklist: ['Create a Job Search folder.', 'Save your résumé with a clear name.', 'Export or save a PDF copy.', 'Draft a professional email and attach the file.', 'Review before sending.'] },
    ],
  },
];

export const modules = [
  { id: 'm1', title: 'Module 1: Computer Basics', lessonIds: ['l1-computer-basics', 'l2-mouse-windows', 'l3-keyboard-mouse'] },
  { id: 'm2', title: 'Module 2: Files and Folders', lessonIds: ['l4-files-folders', 'l5-create-folder', 'l6-save-document'] },
  { id: 'm3', title: 'Module 3: Internet Basics', lessonIds: ['l7-browser-basics'] },
  { id: 'm4', title: 'Module 4: Safety and Accounts', lessonIds: ['l8-digital-safety'] },
  { id: 'm5', title: 'Module 5: Documents (Word/Docs)', lessonIds: ['l9-documents'] },
  { id: 'm6', title: 'Module 6: Spreadsheets (Excel/Sheets)', lessonIds: ['l10-spreadsheets'] },
  { id: 'm7', title: 'Module 7: Presentations (PowerPoint/Slides)', lessonIds: ['l11-presentations'] },
  { id: 'm8', title: 'Module 8: Email and Communication', lessonIds: ['l12-email'] },
  { id: 'm9', title: 'Module 9: Calendar and Meetings', lessonIds: ['l13-calendar-meetings'] },
  { id: 'm10', title: 'Module 10: Real-World Project', lessonIds: ['l14-final-project'] },
];

export function getLesson(id: string) {
  return lessons.find((l) => l.id === id);
}

export function getNextLessonId(id: string): string | undefined {
  const idx = lessons.findIndex((l) => l.id === id);
  return idx >= 0 ? lessons[idx + 1]?.id : undefined;
}
