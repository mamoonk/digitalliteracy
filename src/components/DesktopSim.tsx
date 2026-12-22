import { useEffect, useMemo, useState } from 'react';
import type { ExerciseId, SimFile, SimWindow } from '../types';

interface Props { exerciseId: ExerciseId; mode: 'guided' | 'independent'; onComplete: () => void; }
type SimApp = 'files' | 'notes' | 'browser' | 'email' | 'writer' | 'sheet' | 'calendar' | 'slides';
interface Win extends Omit<SimWindow, 'app'> { app: SimApp; }
interface Email { id: string; to: string; subject: string; body: string; sent: boolean; attachment?: string; folder: 'sent' | 'inbox' | 'drafts'; unread?: boolean; from?: string; }
interface CalEvent { id: string; title: string; date: string; time: string; reminder: boolean; }
interface Slide { id: string; title: string; bullets: string; }

interface SimState {
  windows: Win[]; activeWindowId: string | null; nextZ: number; files: SimFile[]; currentFolderByWindow: Record<string, string>;
  notesText: string; notesSaveName: string; notesSaveFolder: string; notesSavedFileId: string | null; showSaveDialog: boolean;
  browserUrl: string; browserPage: 'home' | 'library'; downloadedFileId: string | null; selectedFileId: string | null;
  newFolderName: Record<string, string>; status: string;
  uiStyle: 'microsoft' | 'google';
  emailTo: string; emailSubject: string; emailBody: string; emailAttachment: string; sentEmails: Email[]; emailFolder: 'inbox'|'sent'|'drafts'; emailComposeOpen: boolean; emailSelectedId: string | null;
  writerText: string; writerBold: boolean; writerItalic: boolean; writerUnderline: boolean; writerAlign: 'left'|'center'; writerFontSize: string; writerSavedName: string; writerSaved: boolean; showWriterSave: boolean; writerBullets: boolean;
  sheet: Record<string, string>; sheetSelected: string;
  calTitle: string; calDate: string; calTime: string; calReminder: boolean; calEvents: CalEvent[];
  slides: Slide[]; activeSlide: number; slideSaved: boolean;
  filesView: 'list'|'grid'; contextMenu: { x:number; y:number; fileId:string; windowId:string } | null; dragFileId: string | null;
}

function makeInitialState(_exerciseId: ExerciseId): SimState {
  return {
    windows: [], activeWindowId: null, nextZ: 10,
    files: [
      { id: 'f-welcome', name: 'Welcome.txt', type: 'file', location: 'documents', content: 'Welcome!' },
      { id: 'f-budget', name: 'Budget.xlsx', type: 'file', location: 'documents', content: 'budget' },
      { id: 'f-photo', name: 'Photo.jpg', type: 'file', location: 'documents', content: 'photo' },
    ],
    currentFolderByWindow: {}, notesText: '', notesSaveName: 'My Resume', notesSaveFolder: 'documents', notesSavedFileId: null, showSaveDialog: false,
    browserUrl: 'home.practice', browserPage: 'home', downloadedFileId: null, selectedFileId: null, newFolderName: {}, status: 'Ready.',
    uiStyle: 'microsoft',
    emailTo: '', emailSubject: '', emailBody: '', emailAttachment: '', sentEmails: [
      { id:'in1', to:'you@example.com', from:'hr@example.com', subject:'Welcome to your inbox', body:'Hello! This is a practice inbox message. You can open it, reply, and practice safely.', sent:false, folder:'inbox', unread:true },
      { id:'in2', to:'you@example.com', from:'team@example.com', subject:'Team meeting reminder', body:'Reminder: Meeting tomorrow at 10:00. Please bring your notes.', sent:false, folder:'inbox', unread:false },
    ], emailFolder: 'inbox', emailComposeOpen: false, emailSelectedId: 'in1',
    writerText: '', writerBold: false, writerItalic: false, writerUnderline: false, writerAlign: 'left', writerFontSize: '14', writerSavedName: 'My Letter', writerSaved: false, showWriterSave: false, writerBullets: false,
    sheet: { A1: '100', A2: '50', A3: '25', A4: '', B1:'Rent', B2:'Food', B3:'Transport', B4:'Total' }, sheetSelected: 'A4',
    calTitle: '', calDate: '2026-05-10', calTime: '10:00', calReminder: true, calEvents: [],
    slides: [{ id: uid('s'), title: 'My Presentation', bullets: 'First point\nSecond point\nThird point' }], activeSlide: 0, slideSaved: false,
    filesView: 'list', contextMenu: null, dragFileId: null,
  };
}
function uid(p: string) { return `${p}-${Math.random().toString(36).slice(2, 8)}`; }
function folderLabel(id: string): string { return ({ documents: 'Documents', downloads: 'Downloads', desktop: 'Desktop' } as Record<string,string>)[id] || 'Folder'; }
function appLabel(app: SimApp, style: 'microsoft'|'google') {
  const ms: Record<SimApp,string> = { files:'File Explorer', notes:'Notes', browser:'Edge', email:'Outlook', writer:'Word', sheet:'Excel', calendar:'Calendar', slides:'PowerPoint' };
  const g: Record<SimApp,string> = { files:'Drive', notes:'Notes', browser:'Chrome', email:'Gmail', writer:'Docs', sheet:'Sheets', calendar:'Calendar', slides:'Slides' };
  return (style==='google'?g:ms)[app];
}
function appIcon(app: SimApp) { return ({ files: '🗂️', notes: '📝', browser: '🌐', email: '✉️', writer: '📄', sheet: '📊', calendar: '📅', slides:'🖼️' } as Record<SimApp,string>)[app]; }

export function DesktopSim({ exerciseId, mode, onComplete }: Props) {
  const [sim, setSim] = useState<SimState>(() => makeInitialState(exerciseId));
  const [completed, setCompleted] = useState(false);
  const [hintLevel, setHintLevel] = useState(0);
  useEffect(() => { setSim(makeInitialState(exerciseId)); setCompleted(false); setHintLevel(0); }, [exerciseId]);
  const goalMet = useMemo(() => checkGoal(exerciseId, sim), [exerciseId, sim]);
  useEffect(() => { if (goalMet && !completed) { setCompleted(true); onComplete(); } }, [goalMet, completed, onComplete]);
  function update(mutator: (prev: SimState) => SimState) { setSim((prev) => mutator(prev)); }

  function openApp(app: SimApp) {
    update((prev) => {
      const existing = prev.windows.find((w) => w.app === app);
      if (existing) return { ...prev, activeWindowId: existing.id, windows: prev.windows.map((w) => w.id === existing.id ? { ...w, minimized: false, z: prev.nextZ } : w), nextZ: prev.nextZ + 1, status: `${appLabel(app,prev.uiStyle)} brought to front.` };
      const id = uid('win');
      const win: Win = { id, app, title: appLabel(app, prev.uiStyle), minimized: false, maximized: false, x: 70 + prev.windows.length * 22, y: 30 + prev.windows.length * 18, w: app==='sheet'?740:640, h: app==='sheet'?440:420, z: prev.nextZ };
      return { ...prev, windows: [...prev.windows, win], activeWindowId: id, nextZ: prev.nextZ + 1, currentFolderByWindow: app === 'files' ? { ...prev.currentFolderByWindow, [id]: 'documents' } : prev.currentFolderByWindow, status: `${win.title} opened.` };
    });
  }
  function focusWindow(id: string) { update((p) => ({ ...p, activeWindowId: id, windows: p.windows.map((w) => w.id === id ? { ...w, minimized: false, z: p.nextZ } : w), nextZ: p.nextZ + 1 })); }
  function closeWindow(id: string) { update((p) => { const win = p.windows.find(w=>w.id===id); const remaining = p.windows.filter(w=>w.id!==id); const nextActive = p.activeWindowId===id ? (remaining[remaining.length-1]?.id ?? null) : p.activeWindowId; const nf={...p.currentFolderByWindow}; delete nf[id]; return { ...p, windows: remaining, activeWindowId: nextActive, currentFolderByWindow: nf, status: win?`${win.title} closed.`:p.status }; }); }
  function minimizeWindow(id: string) { update((p) => { const win=p.windows.find(w=>w.id===id); const nextActive = p.activeWindowId===id ? (p.windows.filter(w=>w.id!==id && !w.minimized).slice(-1)[0]?.id ?? null) : p.activeWindowId; return { ...p, windows: p.windows.map(w=>w.id===id?{...w,minimized:true}:w), activeWindowId: nextActive, status: win?`${win.title} minimized.`:p.status }; }); }
  function toggleMaximize(id: string) { update((p) => ({ ...p, windows: p.windows.map(w=>w.id===id?{...w,maximized:!w.maximized}:w), activeWindowId: id })); }

  function setFolder(windowId: string, folder: string) { update((p) => ({ ...p, currentFolderByWindow: { ...p.currentFolderByWindow, [windowId]: folder }, selectedFileId: null, contextMenu:null, status: `Opened ${folderLabel(folder)}.` })); }
  function createFolder(windowId: string) { update((p) => { const folder=p.currentFolderByWindow[windowId]||'documents'; const name=(p.newFolderName[windowId]||'New folder').trim()||'New folder'; if (p.files.some(f=>f.location===folder && f.type==='folder' && f.name.toLowerCase()===name.toLowerCase())) return { ...p, status:`A folder named "${name}" already exists here.` }; const nf:SimFile={id:uid('folder'), name, type:'folder', location:folder}; return { ...p, files:[...p.files,nf], newFolderName:{...p.newFolderName,[windowId]:''}, selectedFileId:nf.id, status:`Folder "${name}" created.` }; }); }
  function moveSelectedTo(folderId: string) { update((p)=>{ if(!p.selectedFileId) return {...p,status:'Select a file first.'}; const target=p.files.find(f=>f.id===p.selectedFileId); if(!target||target.type!=='file') return {...p,status:'Select a file to move (folders cannot be moved in this practice).'}; return {...p, files:p.files.map(f=>f.id===p.selectedFileId?{...f,location:folderId}:f), status:`"${target.name}" moved to ${folderLabel(folderId)}.`, selectedFileId:null, contextMenu:null}; }); }
  function moveSelectedToJobSearch() { update((p)=>{ const job=p.files.find(f=>f.type==='folder'&&f.name.toLowerCase()==='job search'&&f.location==='documents'); if(!job) return {...p,status:'Create a "Job Search" folder in Documents first.'}; if(!p.selectedFileId) return {...p,status:'Select a file first.'}; const target=p.files.find(f=>f.id===p.selectedFileId); if(!target||target.type!=='file') return {...p,status:'Select a file to move.'}; return {...p, files:p.files.map(f=>f.id===p.selectedFileId?{...f,location:job.id}:f), status:`"${target.name}" moved to Job Search.`, selectedFileId:null, contextMenu:null}; }); }
  function deleteFile(fileId: string) { update((p)=>{ const t=p.files.find(f=>f.id===fileId); if(!t) return p; return {...p, files:p.files.filter(f=>f.id!==fileId && f.location!==fileId), selectedFileId: p.selectedFileId===fileId?null:p.selectedFileId, contextMenu:null, status:`"${t.name}" deleted (practice).`}; }); }
  function saveNotes() { update((p)=>{ const name=p.notesSaveName.trim()||'Untitled'; const location=p.notesSaveFolder; const content=p.notesText; const existing=p.files.find(f=>f.type==='file'&&f.location===location&&f.name.toLowerCase()===name.toLowerCase()); if(existing) return {...p, files:p.files.map(f=>f.id===existing.id?{...f,content}:f), notesSavedFileId:existing.id, showSaveDialog:false, status:`Saved "${name}".`}; const file:SimFile={id:uid('file'),name,type:'file',location,content}; return {...p, files:[...p.files,file], notesSavedFileId:file.id, showSaveDialog:false, status:`Saved "${name}".`}; }); }
  function downloadPracticeForm() { update((p)=>{ if(p.downloadedFileId && p.files.some(f=>f.id===p.downloadedFileId)) return {...p,status:'Already downloaded.'}; const file:SimFile={id:uid('dl'),name:'Practice Form.txt',type:'file',location:'downloads',content:'Practice form'}; return {...p, files:[...p.files,file], downloadedFileId:file.id, status:'Downloaded "Practice Form.txt" to Downloads.'}; }); }
  function sendEmail() { update((p)=>{ if(!p.emailTo.trim()||!p.emailSubject.trim()||!p.emailBody.trim()) return {...p,status:'Fill in To, Subject, and Message before sending.'}; const email:Email={id:uid('em'), to:p.emailTo, subject:p.emailSubject, body:p.emailBody, attachment:p.emailAttachment||undefined, sent:true, folder:'sent', from:'you@practice.com'}; return {...p, sentEmails:[...p.sentEmails,email], status:`Email sent to ${p.emailTo}.`, emailTo:'', emailSubject:'', emailBody:'', emailAttachment:'', emailComposeOpen:false, emailFolder:'sent', emailSelectedId:email.id}; }); }
  function saveWriter() { update((p)=>{ const name=p.writerSavedName.trim()||'My Letter'; const existing=p.files.find(f=>f.type==='file'&&f.location==='documents'&&f.name.toLowerCase()===name.toLowerCase()); const file:SimFile= existing?{...existing,content:p.writerText}:{id:uid('doc'),name,type:'file',location:'documents',content:p.writerText}; return {...p, files: existing ? p.files.map(f=>f.id===existing.id?file:f) : [...p.files,file], writerSaved:true, showWriterSave:false, status:`Saved "${name}" in Documents.`}; }); }
  function addCalendarEvent() { update((p)=>{ if(!p.calTitle.trim()) return {...p,status:'Add an event title first.'}; const ev:CalEvent={id:uid('cal'), title:p.calTitle.trim(), date:p.calDate, time:p.calTime, reminder:p.calReminder}; return {...p, calEvents:[...p.calEvents,ev], calTitle:'', status:`Event "${ev.title}" saved.`}; }); }

  function reset() { setSim(makeInitialState(exerciseId)); setCompleted(false); setHintLevel(0); }
  function setStyle(style:'microsoft'|'google') { update((p)=>({ ...p, uiStyle: style, windows: p.windows.map(w=>({...w, title: appLabel(w.app, style)})), status:`Switched to ${style==='google'?'Google':'Microsoft'} style.` })); }
  const hint = getHint(exerciseId, sim, hintLevel, mode);
  const activeWindow = sim.windows.find((w) => w.id === sim.activeWindowId) || null;
  const sortedWindows = [...sim.windows].sort((a, b) => a.z - b.z);

  return (
    <div className="sim-wrap" onClick={()=>update(p=>p.contextMenu?{...p,contextMenu:null}:p)}>
      <div className="sim-toolbar">
        <div className="sim-toolbar-left">
          <span className="sim-title">Practice computer (safe simulator)</span>
          <span className={`sim-mode ${mode}`}>{mode === 'guided' ? 'Guided' : 'Independent'}</span>
        </div>
        <div className="sim-toolbar-right">
          <div className="style-switch" aria-label="UI style">
            <button className={`btn btn-small ${sim.uiStyle==='microsoft'?'btn-primary':'btn-secondary'}`} onClick={()=>setStyle('microsoft')}>Microsoft style</button>
            <button className={`btn btn-small ${sim.uiStyle==='google'?'btn-primary':'btn-secondary'}`} onClick={()=>setStyle('google')}>Google style</button>
          </div>
          <button className="btn btn-secondary btn-small" onClick={() => setHintLevel((h) => h + 1)}>I need a hint</button>
          <button className="btn btn-secondary btn-small" onClick={reset}>Reset practice</button>
        </div>
      </div>
      {hint && <div className="sim-hint" role="status" aria-live="polite"><strong>Hint:</strong> {hint}</div>}
      <div className="desktop" role="application" aria-label="Simulated computer desktop">
        <div className="desktop-area">
          <div className="desktop-icons" aria-label="Desktop icons">
            {(['files','notes','browser','email','writer','sheet','calendar','slides'] as SimApp[]).map((app) => (
              <DesktopIcon key={app} label={appLabel(app,sim.uiStyle)} icon={appIcon(app)} onOpen={() => openApp(app)} highlighted={isHighlighted(exerciseId, sim, `icon-${app}`)} />
            ))}
          </div>
          {sortedWindows.filter((w) => !w.minimized).map((win) => (
            <div key={win.id} className={`sim-window ${sim.activeWindowId === win.id ? 'active' : ''} ${win.maximized ? 'maximized' : ''}`} style={win.maximized ? undefined : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }} onMouseDown={() => focusWindow(win.id)}>
              <div className="sim-window-titlebar">
                <span className="sim-window-title">{win.title}</span>
                <div className="sim-window-controls">
                  <button className="win-btn" aria-label={`Minimize ${win.title}`} onClick={(e) => { e.stopPropagation(); minimizeWindow(win.id); }}>—</button>
                  <button className="win-btn" aria-label={`Maximize ${win.title}`} onClick={(e) => { e.stopPropagation(); toggleMaximize(win.id); }}>□</button>
                  <button className="win-btn win-btn-close" aria-label={`Close ${win.title}`} onClick={(e) => { e.stopPropagation(); closeWindow(win.id); }}>×</button>
                </div>
              </div>
              <div className="sim-window-body">
                {win.app === 'files' && <FileExplorer windowId={win.id} sim={sim} mode={mode} exerciseId={exerciseId} onOpenFolder={(f)=>setFolder(win.id,f)} onCreateFolder={()=>createFolder(win.id)} onFolderNameChange={(name)=>update(p=>({...p,newFolderName:{...p.newFolderName,[win.id]:name}}))} onSelectFile={(id)=>update(p=>({...p,selectedFileId:id,status:'File selected.',contextMenu:null}))} onMoveSelected={moveSelectedToJobSearch} onMoveTo={moveSelectedTo} onDelete={deleteFile} onSetView={(v)=>update(p=>({...p,filesView:v}))} onContextMenu={(x,y,fileId)=>update(p=>({...p,contextMenu:{x,y,fileId,windowId:win.id}, selectedFileId:fileId}))} onDragStart={(id)=>update(p=>({...p,dragFileId:id, selectedFileId:id}))} onDropOnFolder={(folderId)=>update(p=>{ if(!p.dragFileId) return {...p,dragFileId:null}; const t=p.files.find(f=>f.id===p.dragFileId); if(!t||t.type!=='file') return {...p,dragFileId:null,status:'Only files can be dragged in this practice.'}; return {...p, files:p.files.map(f=>f.id===p.dragFileId?{...f,location:folderId}:f), dragFileId:null, selectedFileId:null, status:`"${t.name}" moved to ${folderLabel(folderId)}.`}; })} onDragEnd={()=>update(p=>({...p,dragFileId:null}))} />}
                {win.app === 'notes' && <NotesApp sim={sim} mode={mode} exerciseId={exerciseId} onChangeText={(t)=>update(p=>({...p,notesText:t}))} onOpenSave={()=>update(p=>({...p,showSaveDialog:true,status:'Choose where to save and type a file name.'}))} onChangeSaveName={(v)=>update(p=>({...p,notesSaveName:v}))} onChangeSaveFolder={(v)=>update(p=>({...p,notesSaveFolder:v}))} onSave={saveNotes} onCancelSave={()=>update(p=>({...p,showSaveDialog:false}))} />}
                {win.app === 'browser' && <BrowserApp sim={sim} mode={mode} exerciseId={exerciseId} onGoLibrary={()=>update(p=>({...p,browserPage:'library',browserUrl:'library.practice',status:'Opened Practice Library.'}))} onGoHome={()=>update(p=>({...p,browserPage:'home',browserUrl:'home.practice',status:'Home page.'}))} onDownload={downloadPracticeForm} />}
                {win.app === 'email' && <EmailApp sim={sim} onChange={(patch)=>update(p=>({...p,...patch}))} onSend={sendEmail} />}
                {win.app === 'writer' && <WriterApp sim={sim} onChange={(patch)=>update(p=>({...p,...patch}))} onSave={saveWriter} />}
                {win.app === 'sheet' && <SheetApp sim={sim} onChange={(patch)=>update(p=>({...p,...patch}))} />}
                {win.app === 'calendar' && <CalendarApp sim={sim} onChange={(patch)=>update(p=>({...p,...patch}))} onAdd={addCalendarEvent} />}
                {win.app === 'slides' && <SlidesApp sim={sim} onChange={(patch)=>update(p=>({...p,...patch}))} />}
              </div>
            </div>
          ))}
          {sim.windows.length === 0 && <div className="desktop-empty-hint"><p><strong>Your practice desktop</strong></p><p>Click an icon to open an app. Try Microsoft/Google style.</p></div>}
        </div>
        <div className="taskbar" aria-label="Taskbar">
          <div className="taskbar-start" aria-hidden="true">⊞ Start</div>
          <div className="taskbar-apps">
            {(['files','browser','email','writer','sheet','calendar','slides'] as SimApp[]).map((app) => {
              const wins = sim.windows.filter((w) => w.app === app);
              const isOpen = wins.length > 0;
              const isActive = activeWindow?.app === app && !activeWindow?.minimized;
              return <button key={app} className={`taskbar-app ${isOpen ? 'open' : ''} ${isActive ? 'active' : ''}`} onClick={() => { const win=wins[wins.length-1]; if(!win) openApp(app); else if(win.minimized||sim.activeWindowId!==win.id) focusWindow(win.id); else minimizeWindow(win.id); }} aria-label={`${appLabel(app,sim.uiStyle)}${isOpen?', open':''}`} aria-pressed={isActive}><span aria-hidden="true">{appIcon(app)}</span><span className="taskbar-label">{appLabel(app,sim.uiStyle)}</span></button>;
            })}
          </div>
          <div className="taskbar-status" aria-label="Status">{completed ? '✅ Done!' : (sim.uiStyle==='google'?'Google style':'Microsoft style')}</div>
        </div>
      </div>
      <div className="sim-statusbar" aria-live="polite"><span>{sim.status}</span>{completed && <span className="sim-complete-badge">Exercise complete</span>}</div>
    </div>
  );
}

function DesktopIcon({ label, icon, onOpen, highlighted }: { label: string; icon: string; onOpen: () => void; highlighted: boolean }) {
  return <button className={`desktop-icon ${highlighted ? 'highlighted' : ''}`} onDoubleClick={onOpen} onClick={onOpen} aria-label={`Open ${label}`}><span className="desktop-icon-img" aria-hidden="true">{icon}</span><span className="desktop-icon-label">{label}</span></button>;
}

function FileExplorer({ windowId, sim, mode, exerciseId, onOpenFolder, onCreateFolder, onFolderNameChange, onSelectFile, onMoveSelected, onMoveTo, onDelete, onSetView, onContextMenu, onDragStart, onDropOnFolder, onDragEnd }: { windowId: string; sim: SimState; mode: 'guided'|'independent'; exerciseId: ExerciseId; onOpenFolder: (f:string)=>void; onCreateFolder: ()=>void; onFolderNameChange:(n:string)=>void; onSelectFile:(id:string)=>void; onMoveSelected:()=>void; onMoveTo:(folderId:string)=>void; onDelete:(id:string)=>void; onSetView:(v:'list'|'grid')=>void; onContextMenu:(x:number,y:number,fileId:string)=>void; onDragStart:(id:string)=>void; onDropOnFolder:(folderId:string)=>void; onDragEnd:()=>void; }) {
  const currentFolder = sim.currentFolderByWindow[windowId] || 'documents';
  const items = sim.files.filter((f) => f.location === currentFolder);
  const nameValue = sim.newFolderName[windowId] ?? '';
  const showNewFolder = ['create-folder','move-file','save-document','browser-download','doc-format'].includes(exerciseId);
  const jobSearchExists = sim.files.some((f) => f.type === 'folder' && f.name.toLowerCase() === 'job search' && f.location === 'documents');
  const jobSearch = sim.files.find((f) => f.type === 'folder' && f.name.toLowerCase() === 'job search' && f.location === 'documents');
  const isGoogle = sim.uiStyle === 'google';
  return (
    <div className={`file-explorer ${isGoogle ? 'drive-style' : ''}`} onClick={()=>{ /* close menu handled at wrap */ }}>
      <div className="files-sidebar">
        <p className="files-sidebar-title">{isGoogle ? 'My Drive' : 'Quick access'}</p>
        <button className={`files-place ${currentFolder === 'documents' ? 'active' : ''} ${isHighlighted(exerciseId, sim, 'nav-documents') ? 'highlighted' : ''}`} onClick={() => onOpenFolder('documents')} onDragOver={(e)=>e.preventDefault()} onDrop={()=>onDropOnFolder('documents')}>{isGoogle ? 'ðŸ“„ My files / Documents' : 'ðŸ“ Documents'}</button>
        <button className={`files-place ${currentFolder === 'downloads' ? 'active' : ''} ${isHighlighted(exerciseId, sim, 'nav-downloads') ? 'highlighted' : ''}`} onClick={() => onOpenFolder('downloads')} onDragOver={(e)=>e.preventDefault()} onDrop={()=>onDropOnFolder('downloads')}>{isGoogle ? 'â¬‡ï¸ Downloads' : 'â¬‡ï¸ Downloads'}</button>
        {jobSearch && <button className={`files-place ${currentFolder === jobSearch.id ? 'active' : ''}`} onClick={() => onOpenFolder(jobSearch.id)} onDragOver={(e)=>e.preventDefault()} onDrop={()=>onDropOnFolder(jobSearch.id)}>ðŸ“ Job Search</button>}
        <div className="muted small" style={{padding:'0.75rem 0.5rem'}}>{isGoogle ? 'Shared drives Â· Recent Â· Starred' : 'Desktop Â· This PC Â· OneDrive'}</div>
      </div>
      <div className="files-main">
        <div className="files-toolbar">
          <span className="files-path">{isGoogle ? 'My Drive â€º ' : 'ðŸ“‚ '}{folderLabel(currentFolder)}</span>
          <div className="files-toolbar-actions">
            <div className="view-toggle" aria-label="View">
              <button className={`btn btn-secondary btn-small ${sim.filesView==='list'?'active-toggle':''}`} onClick={()=>onSetView('list')}>â˜° List</button>
              <button className={`btn btn-secondary btn-small ${sim.filesView==='grid'?'active-toggle':''}`} onClick={()=>onSetView('grid')}>â–¦ Grid</button>
            </div>
            {showNewFolder && <div className="new-folder-row"><label className="sr-only" htmlFor={`nf-${windowId}`}>New folder name</label><input id={`nf-${windowId}`} className={`input input-small ${isHighlighted(exerciseId, sim, 'new-folder-input') ? 'highlighted' : ''}`} placeholder="New folder name" value={nameValue} onChange={(e) => onFolderNameChange(e.target.value)} /><button className={`btn btn-secondary btn-small ${isHighlighted(exerciseId, sim, 'new-folder-btn') ? 'highlighted' : ''}`} onClick={onCreateFolder}>{isGoogle ? '+ New folder' : 'New folder'}</button></div>}
            {exerciseId === 'move-file' && jobSearchExists && <button className="btn btn-secondary btn-small" onClick={onMoveSelected}>Move selected to Job Search</button>}
          </div>
        </div>
        <div className={`files-list ${sim.filesView==='grid' ? 'files-grid' : ''}`} role="list" aria-label={`Files in ${folderLabel(currentFolder)}`}>
          {items.length === 0 && <p className="muted empty-folder">This folder is empty.</p>}
          {items.map((item) => (
            <button key={item.id} role="listitem" className={`file-item ${sim.selectedFileId === item.id ? 'selected' : ''} ${sim.dragFileId===item.id?'dragging':''}`}
              draggable={item.type==='file'}
              onDragStart={()=>onDragStart(item.id)} onDragEnd={onDragEnd}
              onDragOver={(e)=>{ if(item.type==='folder') e.preventDefault(); }}
              onDrop={()=>{ if(item.type==='folder') onDropOnFolder(item.id); }}
              onContextMenu={(e)=>{ e.preventDefault(); e.stopPropagation(); onContextMenu(e.clientX, e.clientY, item.id); }}
              onClick={() => { if (item.type === 'folder') onOpenFolder(item.id); else onSelectFile(item.id); }}
              onDoubleClick={() => { if (item.type === 'folder') onOpenFolder(item.id); }}>
              <span className="file-icon" aria-hidden="true">{item.type === 'folder' ? 'ðŸ“' : (item.name.endsWith('.jpg') ? 'ðŸ–¼ï¸' : item.name.endsWith('.xlsx') ? 'ðŸ“Š' : 'ðŸ“„')}</span>
              <span className="file-name">{item.name}</span>
              <span className="file-type">{item.type === 'folder' ? 'Folder' : 'File'}</span>
            </button>
          ))}
        </div>
        {mode === 'guided' && exerciseId === 'create-folder' && <p className="inline-help">Tip: Click <strong>Documents</strong>, type <strong>Job Search</strong>, then click <strong>New folder</strong>.</p>}
        {mode === 'guided' && exerciseId === 'move-file' && <p className="inline-help">Tip: Drag <strong>My Resume</strong> onto the <strong>Job Search</strong> folder (or select it and use Move). Right-click a file for options.</p>}
        {sim.contextMenu && sim.contextMenu.windowId===windowId && (() => { const f = sim.files.find(x=>x.id===sim.contextMenu?.fileId); if(!f) return null; return (
          <div className="context-menu" style={{position:'fixed', left: sim.contextMenu.x, top: sim.contextMenu.y}} onClick={(e)=>e.stopPropagation()}>
            <button className="context-menu-item" onClick={()=>{ if(f.type==='folder') onOpenFolder(f.id); else onSelectFile(f.id); }}>Open</button>
            {f.type==='file' && jobSearch && <button className="context-menu-item" onClick={()=>{ onSelectFile(f.id); onMoveTo(jobSearch.id); }}>Move to Job Search</button>}
            <button className="context-menu-item danger" onClick={()=>onDelete(f.id)}>Delete</button>
          </div>
        ); })()}
      </div>
    </div>
  );
}

function NotesApp({ sim, mode, exerciseId, onChangeText, onOpenSave, onChangeSaveName, onChangeSaveFolder, onSave, onCancelSave }: { sim: SimState; mode:'guided'|'independent'; exerciseId: ExerciseId; onChangeText:(v:string)=>void; onOpenSave:()=>void; onChangeSaveName:(v:string)=>void; onChangeSaveFolder:(v:string)=>void; onSave:()=>void; onCancelSave:()=>void; }) {
  return (
    <div className="notes-app">
      <div className="notes-toolbar"><button className={`btn btn-secondary btn-small ${isHighlighted(exerciseId, sim, 'notes-save') ? 'highlighted' : ''}`} onClick={onOpenSave}>Save</button><span className="muted small">{sim.notesSavedFileId ? 'Saved' : 'Not saved yet'}</span></div>
      <label className="sr-only" htmlFor="notes-text">Document text</label>
      <textarea id="notes-text" className={`notes-textarea ${isHighlighted(exerciseId, sim, 'notes-text') ? 'highlighted' : ''}`} placeholder="Type here..." value={sim.notesText} onChange={(e) => onChangeText(e.target.value)} />
      {mode === 'guided' && exerciseId === 'save-document' && !sim.showSaveDialog && <p className="inline-help">Tip: Type any text, then click <strong>Save</strong>.</p>}
      {sim.showSaveDialog && (
        <div className="dialog-backdrop" role="dialog" aria-modal="true" aria-label="Save document">
          <div className="dialog">
            <h3>Save document</h3>
            <label className="field"><span className="field-label">File name</span><input className={`input ${isHighlighted(exerciseId, sim, 'save-name') ? 'highlighted' : ''}`} value={sim.notesSaveName} onChange={(e) => onChangeSaveName(e.target.value)} /></label>
            <label className="field"><span className="field-label">Where to save (folder)</span><select className={`input ${isHighlighted(exerciseId, sim, 'save-folder') ? 'highlighted' : ''}`} value={sim.notesSaveFolder} onChange={(e) => onChangeSaveFolder(e.target.value)}><option value="documents">Documents</option><option value="downloads">Downloads</option></select></label>
            <div className="actions"><button className="btn btn-secondary" onClick={onCancelSave}>Cancel</button><button className={`btn btn-primary ${isHighlighted(exerciseId, sim, 'save-confirm') ? 'highlighted' : ''}`} onClick={onSave}>Save</button></div>
            {mode === 'guided' && <p className="inline-help">Tip: Name it <strong>My Resume</strong> and choose <strong>Documents</strong>.</p>}
          </div>
        </div>
      )}
    </div>
  );
}

function BrowserApp({ sim, mode, exerciseId, onGoLibrary, onGoHome, onDownload }: { sim: SimState; mode:'guided'|'independent'; exerciseId: ExerciseId; onGoLibrary:()=>void; onGoHome:()=>void; onDownload:()=>void; }) {
  const isG = sim.uiStyle === 'google';
  return (
    <div className="browser-app">
      <div className="browser-chrome">
        <div className="browser-tabs"><span className="browser-tab active">{isG ? 'New Tab' : 'Start'} <span className="muted">Ã—</span></span><span className="browser-tab add">+</span></div>
        <div className="browser-toolbar"><button className="btn btn-secondary btn-small" onClick={onGoHome}>â† Home</button><div className="browser-address" aria-label="Address bar"><span className="muted">{isG ? 'ðŸ”’' : 'ðŸ”Ž'}</span> <span>{sim.browserUrl}</span></div></div>
      </div>
      <div className="browser-page">
        {sim.browserPage === 'home' && <div className="browser-content"><h3>{isG ? 'Google-style practice home' : 'Edge-style practice home'}</h3><p>This is a safe practice website.</p><button className={`btn btn-primary ${isHighlighted(exerciseId, sim, 'browser-library') ? 'highlighted' : ''}`} onClick={onGoLibrary}>Go to Practice Library</button></div>}
        {sim.browserPage === 'library' && <div className="browser-content"><h3>Practice Library</h3><p>Here is a safe file you can download for practice.</p><div className="download-card"><div><strong>Practice Form.txt</strong><p className="muted small">A sample file for practice.</p></div><button className={`btn btn-primary ${isHighlighted(exerciseId, sim, 'browser-download') ? 'highlighted' : ''}`} onClick={onDownload}>Download</button></div>{sim.downloadedFileId && <p className="feedback-good inline-feedback">Downloaded! Now open {sim.uiStyle==='google'?'Drive/File Explorer':'File Explorer'} and check Downloads.</p>}</div>}
      </div>
      {mode === 'guided' && exerciseId === 'browser-download' && !sim.downloadedFileId && <p className="inline-help">Tip: Go to Practice Library, then click <strong>Download</strong>.</p>}
    </div>
  );
}

function EmailApp({ sim, onChange, onSend }: { sim: SimState; onChange:(patch: Partial<SimState>)=>void; onSend:()=>void }) {
  const isG = sim.uiStyle === 'google';
  const folder = sim.emailFolder;
  const messages = sim.sentEmails.filter(m => m.folder === folder);
  const selected = sim.sentEmails.find(m => m.id === sim.emailSelectedId) || messages[0] || null;
  return (
    <div className="email-clone">
      <div className="email-sidebar">
        <button className={`btn btn-primary btn-small ${!sim.emailComposeOpen ? 'highlighted' : ''}`} style={{width:'100%', marginBottom:'0.75rem'}} onClick={()=>onChange({emailComposeOpen:true, emailTo:'', emailSubject:'', emailBody:'', emailAttachment:''})}>{isG ? 'Compose' : 'New mail'}</button>
        {(['inbox','sent','drafts'] as const).map(f => <button key={f} className={`email-nav ${folder===f?'active':''}`} onClick={()=>onChange({emailFolder:f, emailComposeOpen:false})}>{isG ? (f==='inbox'?'ðŸ“¥ Inbox':f==='sent'?'ðŸ“¤ Sent':'ðŸ“ Drafts') : (f==='inbox'?'ðŸ“¥ Inbox':f==='sent'?'ðŸ“¤ Sent Items':'ðŸ“ Drafts')}</button>)}
        <div className="muted small" style={{padding:'0.75rem 0.5rem'}}>{isG ? 'Labels: Work, Personal' : 'Folders: Archive, Junk'}</div>
      </div>
      <div className="email-main">
        <div className="email-topbar"><strong>{isG ? 'Gmail (practice)' : 'Outlook (practice)'}</strong><span className="muted small">No real email is sent</span></div>
        {!sim.emailComposeOpen && <div className="email-split">
          <div className="email-list">
            {messages.length===0 && <p className="muted" style={{padding:'1rem'}}>No messages in {folder}.</p>}
            {messages.map(m => <button key={m.id} className={`email-list-item email-list-btn ${selected?.id===m.id?'selected':''}`} onClick={()=>onChange({emailSelectedId:m.id, sentEmails: sim.sentEmails.map(x=>x.id===m.id?{...x,unread:false}:x)})}><div><div className="email-row-top"><strong>{m.from || m.to}</strong><span className="muted small">{m.attachment ? 'ðŸ“Ž' : ''}</span></div><div className={`${m.unread?'email-unread':''}`}>{m.subject || '(no subject)'}</div><div className="muted small">{m.body.slice(0,50)}{m.body.length>50?'...':''}</div></div></button>)}
          </div>
          <div className="email-reading-pane">
            {selected ? <>
              <div className="reading-pane-head">
                <h3>{selected.subject || '(no subject)'}</h3>
                <div className="muted small">{selected.folder==='sent' ? `To: ${selected.to}` : `From: ${selected.from || selected.to}`} {selected.attachment ? `â€¢ ðŸ“Ž ${selected.attachment}` : ''}</div>
              </div>
              <div className="reading-pane-body"><p>{selected.body}</p></div>
              <div className="actions"><button className="btn btn-secondary btn-small" onClick={()=>onChange({emailComposeOpen:true, emailTo: selected.folder==='sent'?selected.to:(selected.from||''), emailSubject:`Re: ${selected.subject}`, emailBody:'', emailAttachment:''})}>Reply</button></div>
            </> : <p className="muted" style={{padding:'1rem'}}>Select a message to read.</p>}
          </div>
        </div>}
        {sim.emailComposeOpen && <div className="email-compose">
          <div className="email-compose-head"><strong>{isG ? 'New Message' : 'New mail'}</strong></div>
          <div className="email-fields">
            <label className="field"><span className="field-label">To</span><input className="input" value={sim.emailTo} onChange={(e)=>onChange({emailTo:e.target.value})} placeholder="name@example.com" /></label>
            <label className="field"><span className="field-label">Subject</span><input className="input" value={sim.emailSubject} onChange={(e)=>onChange({emailSubject:e.target.value})} placeholder="Subject" /></label>
            <label className="field"><span className="field-label">Attachment (optional)</span><select className="input" value={sim.emailAttachment} onChange={(e)=>onChange({emailAttachment:e.target.value})}><option value="">None</option><option value="My Resume">My Resume</option><option value="Practice Form.txt">Practice Form.txt</option></select></label>
            <label className="field"><span className="field-label">Message</span><textarea className="notes-textarea" style={{minHeight:120}} value={sim.emailBody} onChange={(e)=>onChange({emailBody:e.target.value})} placeholder="Write a clear, polite message..." /></label>
          </div>
          <div className="actions"><button className="btn btn-primary" onClick={onSend}>Send</button><button className="btn btn-secondary" onClick={()=>onChange({emailComposeOpen:false})}>Discard</button><span className="muted small">Practice only.</span></div>
        </div>}
      </div>
    </div>
  );
}


function WriterApp({ sim, onChange, onSave }: { sim: SimState; onChange:(patch:Partial<SimState>)=>void; onSave:()=>void }) {
  const isG = sim.uiStyle === 'google';
  return (
    <div className="writer-clone">
      <div className="office-ribbon">
        <div className="ribbon-tabs"><span className="ribbon-tab active">Home</span><span className="ribbon-tab">Insert</span><span className="ribbon-tab">Layout</span>{!isG && <span className="ribbon-tab">Review</span>}{isG && <span className="ribbon-tab">Tools</span>}</div>
        <div className="ribbon-controls">
          <label className="ribbon-group"><span className="sr-only">Font size</span><select className="input input-small" value={sim.writerFontSize} onChange={(e)=>onChange({writerFontSize:e.target.value})}><option value="12">12</option><option value="14">14</option><option value="18">18</option><option value="24">24</option></select></label>
          <button className={`btn btn-secondary btn-small ${sim.writerBold?'active-toggle':''}`} onClick={()=>onChange({writerBold:!sim.writerBold})}><strong>B</strong></button>
          <button className={`btn btn-secondary btn-small ${sim.writerItalic?'active-toggle':''}`} onClick={()=>onChange({writerItalic:!sim.writerItalic})}><em>I</em></button>
          <button className={`btn btn-secondary btn-small ${sim.writerUnderline?'active-toggle':''}`} onClick={()=>onChange({writerUnderline:!sim.writerUnderline})}><u>U</u></button>
          <button className={`btn btn-secondary btn-small ${sim.writerAlign==='left'?'active-toggle':''}`} onClick={()=>onChange({writerAlign:'left'})}>Left</button>
          <button className={`btn btn-secondary btn-small ${sim.writerAlign==='center'?'active-toggle':''}`} onClick={()=>onChange({writerAlign:'center'})}>Center</button>
          <button className={`btn btn-secondary btn-small ${sim.writerBullets?'active-toggle':''}`} onClick={()=>onChange({writerBullets:!sim.writerBullets, writerText: sim.writerBullets ? sim.writerText : (sim.writerText ? sim.writerText : 'â€¢ First item\nâ€¢ Second item')})}>â€¢ List</button>
          <button className="btn btn-secondary btn-small" onClick={()=>onChange({writerText:'', writerSaved:false, status:'Document cleared.'})}>Clear</button>
          <button className="btn btn-secondary btn-small" onClick={()=>onChange({showWriterSave:true})}>Save</button>
          <span className="muted small">{isG ? (sim.writerSaved ? 'All changes saved' : 'Unsaved changes') : (sim.writerSaved ? 'Saved' : 'Not saved')}</span>
        </div>
      </div>
      <div className="doc-titlebar"><label className="sr-only" htmlFor="doc-name">Document name</label><input id="doc-name" className="doc-name-input" value={sim.writerSavedName} onChange={(e)=>onChange({writerSavedName:e.target.value})} /><span className="muted small">{isG ? 'Docs (practice)' : 'Word (practice)'}</span></div>
      <div className="doc-canvas">
        <div className="doc-page">
          <div className="doc-ruler" aria-hidden="true"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span></div>
          <label className="sr-only" htmlFor="writer-text">Document text</label>
          <textarea id="writer-text" className="writer-textarea" style={{fontWeight: sim.writerBold?700:400, fontStyle: sim.writerItalic?'italic':'normal', textDecoration: sim.writerUnderline?'underline':'none', textAlign: sim.writerAlign, fontSize: `${sim.writerFontSize}px`}} placeholder="Type your document here..." value={sim.writerText} onChange={(e)=>onChange({writerText:e.target.value, writerSaved:false})} />
        </div>
      </div>
      <div className="office-statusbar"><span>Page 1 of 1</span><span>{sim.writerText.trim() ? sim.writerText.trim().split(/\s+/).length : 0} words</span><span>{isG ? 'Google Docs style' : 'Microsoft Word style'}</span></div>
      {sim.showWriterSave && <div className="dialog-backdrop"><div className="dialog"><h3>Save document</h3><p>Save "{sim.writerSavedName || 'My Letter'}" to Documents?</p><div className="actions"><button className="btn btn-secondary" onClick={()=>onChange({showWriterSave:false})}>Cancel</button><button className="btn btn-primary" onClick={onSave}>Save</button></div></div></div>}
    </div>
  );
}

function SheetApp({ sim, onChange }: { sim: SimState; onChange:(patch:Partial<SimState>)=>void }) {
  const isG = sim.uiStyle === 'google';
  const rows = [1,2,3,4,5,6];
  const cols = ['A','B','C','D'];
  function setCell(key: string, value: string) { onChange({ sheet: { ...sim.sheet, [key]: value } }); }
  function displayValue(key: string): string {
    const raw = (sim.sheet[key] || '').trim();
    if (!raw.startsWith('=')) return sim.sheet[key] || '';
    const expr = raw.slice(1).toUpperCase().replace(/\s/g,'');
    const sumMatch = expr.match(/^SUM\(([A-D][1-6]):([A-D][1-6])\)$/);
    if (sumMatch) {
      const [, a, b] = sumMatch;
      const col = a[0]; const r1 = parseInt(a[1],10); const r2 = parseInt(b[1],10);
      let total = 0; for (let r=r1;r<=r2;r++) total += parseFloat(sim.sheet[`${col}${r}`]||'0')||0;
      return String(total);
    }
    if (/^[A-D][1-6](\+[A-D][1-6])+$/.test(expr)) {
      return String(expr.split('+').reduce((acc, k) => acc + (parseFloat(sim.sheet[k]||'0')||0), 0));
    }
    return raw;
  }
  const sel = sim.sheetSelected || 'A1';
  const sum = (parseFloat(sim.sheet.A1||'0')||0)+(parseFloat(sim.sheet.A2||'0')||0)+(parseFloat(sim.sheet.A3||'0')||0);
  const a4 = (sim.sheet.A4||'').trim().toUpperCase();
  const formulaOk = a4 === '=SUM(A1:A3)' || a4 === '=A1+A2+A3' || a4 === String(sum);
  return (
    <div className="sheet-clone">
      <div className="office-ribbon">
        <div className="ribbon-tabs"><span className="ribbon-tab active">Home</span><span className="ribbon-tab">Insert</span><span className="ribbon-tab">Formulas</span><span className="ribbon-tab">Data</span></div>
        <div className="ribbon-controls"><span className="muted small">{isG ? 'Google Sheets (practice)' : 'Microsoft Excel (practice)'}</span><button className="btn btn-secondary btn-small" onClick={()=>onChange({sheet:{...sim.sheet, A4:'=SUM(A1:A3)'}})}>AutoSum</button><span className="muted small">Try =SUM(A1:A3) in A4</span></div>
      </div>
      <div className="formula-bar"><span className="formula-cell">{sel}</span><span className="formula-fx">fx</span><input className="formula-input" value={sim.sheet[sel] || ''} onChange={(e)=>setCell(sel, e.target.value)} aria-label={`Formula bar for ${sel}`} /></div>
      <div className="sheet-grid-wrap">
        <table className="sheet-grid">
          <thead><tr><th className="sheet-corner"></th>{cols.map(c=><th key={c} className={sel.startsWith(c)?'col-active':''}>{c}</th>)}</tr></thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row}>
                <th className={sel.endsWith(String(row))?'col-active':''}>{row}</th>
                {cols.map(col => { const key=`${col}${row}`; const isSel = sim.sheetSelected===key; const raw = sim.sheet[key]||''; const showComputed = !isSel && raw.trim().startsWith('='); return <td key={key} className={isSel?'cell-selected':''}><input className={`sheet-cell ${isSel?'selected':''}`} value={showComputed ? displayValue(key) : raw} onFocus={()=>onChange({sheetSelected:key})} onChange={(e)=>setCell(key, e.target.value)} aria-label={`Cell ${key}`} />{isSel && <span className="fill-handle" aria-hidden="true"></span>}</td>; })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="sheet-tabs"><span className="sheet-tab active">Sheet1</span><span className="sheet-tab">+</span></div>
      <div className="sheet-result"><span>Calculated total (A1+A2+A3): <strong>{sum}</strong></span>{formulaOk && <span className="feedback-good inline-feedback">Correct!</span>}</div>
    </div>
  );
}

function CalendarApp({ sim, onChange, onAdd }: { sim: SimState; onChange:(patch:Partial<SimState>)=>void; onAdd:()=>void }) {
  const isG = sim.uiStyle === 'google';
  return (
    <div className="calendar-clone">
      <div className="calendar-top"><strong>{isG ? 'Google Calendar (practice)' : 'Outlook Calendar (practice)'}</strong><span className="muted small">Month view (simplified)</span></div>
      <div className="calendar-layout">
        <div className="calendar-form">
          <h3>{isG ? 'Create event' : 'New event'}</h3>
          <label className="field"><span className="field-label">Event title</span><input className="input" value={sim.calTitle} onChange={(e)=>onChange({calTitle:e.target.value})} placeholder="For example: Interview" /></label>
          <label className="field"><span className="field-label">Date</span><input className="input" type="date" value={sim.calDate} onChange={(e)=>onChange({calDate:e.target.value})} /></label>
          <label className="field"><span className="field-label">Time</span><input className="input" type="time" value={sim.calTime} onChange={(e)=>onChange({calTime:e.target.value})} /></label>
          <label className="toggle-row"><input type="checkbox" checked={sim.calReminder} onChange={(e)=>onChange({calReminder:e.target.checked})} /><span><strong>Reminder</strong><span className="toggle-desc">Remind me before the event.</span></span></label>
          <div className="actions"><button className="btn btn-primary" onClick={onAdd}>Save event</button></div>
        </div>
        <div className="calendar-events">
          <h3>Events</h3>
          {sim.calEvents.length === 0 && <p className="muted">No events yet.</p>}
          {sim.calEvents.map(ev => <div key={ev.id} className="calendar-event"><strong>{ev.title}</strong><div className="muted small">{ev.date} {ev.time} {ev.reminder ? 'â€¢ Reminder on' : ''}</div></div>)}
        </div>
      </div>
    </div>
  );
}

function SlidesApp({ sim, onChange }: { sim: SimState; onChange:(patch:Partial<SimState>)=>void }) {
  const isG = sim.uiStyle === 'google';
  const slide = sim.slides[sim.activeSlide] || sim.slides[0];
  function setSlide(patch: Partial<Slide>) { const next = sim.slides.map((s,i)=> i===sim.activeSlide ? {...s,...patch} : s); onChange({slides: next, slideSaved:false}); }
  function addSlide() { const next = [...sim.slides, { id: uid('sl'), title: 'New slide', bullets: 'Point 1' }]; onChange({slides: next, activeSlide: next.length-1, slideSaved:false, status:'New slide added.'}); }
  function deleteSlide() { if (sim.slides.length <= 1) { onChange({status:'Keep at least one slide.'}); return; } const next = sim.slides.filter((_,i)=>i!==sim.activeSlide); onChange({slides: next, activeSlide: Math.max(0, sim.activeSlide-1), slideSaved:false}); }
  return (
    <div className="slides-clone">
      <div className="office-ribbon">
        <div className="ribbon-tabs"><span className="ribbon-tab active">Home</span><span className="ribbon-tab">Insert</span><span className="ribbon-tab">Slide show</span></div>
        <div className="ribbon-controls">
          <button className="btn btn-secondary btn-small" onClick={addSlide}>+ New slide</button>
          <button className="btn btn-secondary btn-small" onClick={deleteSlide}>Delete slide</button>
          <button className="btn btn-secondary btn-small" onClick={()=>onChange({slideSaved:true, status:'Presentation saved.'})}>Save</button>
          <span className="muted small">{isG ? 'Google Slides (practice)' : 'PowerPoint (practice)'}</span>
        </div>
      </div>
      <div className="slides-layout">
        <div className="slides-sidebar">
          {sim.slides.map((s,i)=> <button key={s.id} className={`slide-thumb ${i===sim.activeSlide?'active':''}`} onClick={()=>onChange({activeSlide:i})}>{i+1}</button>)}
          <button className="slide-thumb add" onClick={addSlide}>+</button>
        </div>
        <div className="slide-canvas">
          <div className="slide-page">
            <input className="slide-title-input" value={slide.title} onChange={(e)=>setSlide({title:e.target.value})} placeholder="Click to add title" />
            <textarea className="slide-bullets-input" value={slide.bullets} onChange={(e)=>setSlide({bullets:e.target.value})} placeholder="Type bullet points..." />
          </div>
        </div>
      </div>
      <div className="office-statusbar"><span>Slide {sim.activeSlide+1} of {sim.slides.length}</span><span>{sim.slideSaved ? 'Saved' : 'Not saved'}</span></div>
    </div>
  );
}

function checkGoal(exerciseId: ExerciseId, sim: SimState): boolean {
  switch (exerciseId) {
    case 'open-file-explorer': return sim.windows.some((w) => w.app === 'files');
    case 'window-controls': return !sim.windows.some((w) => w.app === 'files') && sim.status.toLowerCase().includes('closed');
    case 'create-folder': return sim.files.some((f) => f.type === 'folder' && f.name.toLowerCase() === 'job search' && f.location === 'documents');
    case 'save-document': { const file = sim.files.find((f) => f.type === 'file' && f.name.toLowerCase() === 'my resume' && f.location === 'documents'); return !!file && (file.content || '').trim().length > 0; }
    case 'browser-download': { const downloaded = sim.files.some((f) => f.type === 'file' && f.name.toLowerCase().includes('practice form') && f.location === 'downloads'); const looking = Object.values(sim.currentFolderByWindow).some((v) => v === 'downloads'); return downloaded && looking; }
    case 'move-file': { const job = sim.files.find((f) => f.type === 'folder' && f.name.toLowerCase() === 'job search' && f.location === 'documents'); if (!job) return false; return sim.files.some((f) => f.type === 'file' && f.name.toLowerCase() === 'my resume' && f.location === job.id); }
    case 'email-compose': return sim.sentEmails.some(e => e.folder==='sent' && e.to.includes('@') && e.subject.trim().length > 0 && e.body.trim().length > 0);
    case 'email-attach': return sim.sentEmails.some(e => e.folder==='sent' && e.to.includes('@') && e.subject.trim().length > 0 && !!e.attachment);
    case 'doc-format': return sim.writerSaved && sim.writerText.trim().length > 5 && sim.writerSavedName.trim().length > 0;
    case 'spreadsheet-sum': { const a4=(sim.sheet.A4||'').trim().toUpperCase(); const sum = (parseFloat(sim.sheet.A1||'0')||0)+(parseFloat(sim.sheet.A2||'0')||0)+(parseFloat(sim.sheet.A3||'0')||0); return a4 === '=SUM(A1:A3)' || a4 === '=A1+A2+A3' || a4 === String(sum); }
    case 'calendar-event': return sim.calEvents.some(e => e.title.toLowerCase().includes('interview'));
    default: return false;
  }
}

function getHint(exerciseId: ExerciseId, _sim: SimState, hintLevel: number, mode: 'guided' | 'independent'): string | null {
  if (hintLevel <= 0 && mode !== 'guided') return null;
  const hints: Record<ExerciseId, string[]> = {
    'open-file-explorer': ['Look for File Explorer/Drive on the desktop and click it.'],
    'window-controls': ['Open File Explorer. Use â€” to minimize, bring it back from taskbar, then use X to close.'],
    'create-folder': ['Open File Explorer/Drive, click Documents, type "Job Search", then click New folder.'],
    'save-document': ['Open Notes, type text, click Save, name it "My Resume", choose Documents, then Save.'],
    'browser-download': ['Open Browser > Practice Library > Download. Then open File Explorer > Downloads.'],
    'move-file': ['Create/select "My Resume" and move it into the Job Search folder (drag-and-drop or the Move button).'],
    'email-compose': ['Open Email. Click New mail/Compose. Fill To, Subject, Message, then Send.'],
    'email-attach': ['Open Email, fill fields, choose an attachment, then Send.'],
    'doc-format': ['Open Word/Docs, type a short letter, then Save.'],
    'spreadsheet-sum': ['Open Excel/Sheets. In cell A4 type =SUM(A1:A3) (or use AutoSum).'],
    'calendar-event': ['Open Calendar. Enter title "Interview", pick date/time, then Save event.'],
  };
  const list = hints[exerciseId] || ['Follow the instruction above.'];
  const idx = Math.min(Math.max(hintLevel - 1, 0), list.length - 1);
  return list[idx];
}

function isHighlighted(exerciseId: ExerciseId, sim: SimState, target: string): boolean {
  const has = (app: SimApp) => sim.windows.some(w=>w.app===app);
  const inDocs = Object.values(sim.currentFolderByWindow).includes('documents');
  const inDownloads = Object.values(sim.currentFolderByWindow).includes('downloads');
  switch (exerciseId) {
    case 'open-file-explorer': return target==='icon-files' && !has('files');
    case 'create-folder': return (target==='icon-files'&&!has('files'))||(target==='nav-documents'&&has('files')&&!inDocs)||(target==='new-folder-input'&&has('files')&&inDocs)||(target==='new-folder-btn'&&has('files')&&inDocs);
    case 'save-document': return (target==='icon-notes'&&!has('notes'))||(target==='notes-text'&&has('notes')&&!sim.notesText)||(target==='notes-save'&&has('notes')&&!!sim.notesText&&!sim.showSaveDialog)||(target==='save-name'&&sim.showSaveDialog)||(target==='save-confirm'&&sim.showSaveDialog);
    case 'browser-download': return (target==='icon-browser'&&!has('browser')&&!sim.downloadedFileId)||(target==='browser-library'&&has('browser')&&sim.browserPage==='home')||(target==='browser-download'&&has('browser')&&sim.browserPage==='library'&&!sim.downloadedFileId)||(target==='icon-files'&&!!sim.downloadedFileId&&!has('files'))||(target==='nav-downloads'&&!!sim.downloadedFileId&&has('files')&&!inDownloads);
    case 'email-compose': case 'email-attach': return target==='icon-email' && !has('email');
    case 'doc-format': return target==='icon-writer' && !has('writer');
    case 'spreadsheet-sum': return target==='icon-sheet' && !has('sheet');
    case 'calendar-event': return target==='icon-calendar' && !has('calendar');
    default: return false;
  }
}

