import type { Lesson } from '../types'

export type TutorMessage = { role: 'user' | 'assistant'; content: string }

export interface TutorProvider {
  reply(input: string, context: { lesson: Lesson; stepTitle: string }): Promise<string>
}

// Default: rule-based (no external API, privacy-safe)
export class RuleBasedTutor implements TutorProvider {
  async reply(input: string, context: { lesson: Lesson; stepTitle: string }): Promise<string> {
    const q = input.toLowerCase()
    if (q.includes('save')) return 'To save: open the file/menu, choose Save, pick a folder (like Documents), type a clear name, then click Save.'
    if (q.includes('download')) return 'Downloaded files usually go to the Downloads folder. Open File Explorer/Drive and click Downloads to find them.'
    if (q.includes('email') || q.includes('attach')) return 'For email: check the To address, write a clear subject, keep the message polite, and use Attach (paperclip) for files. This app only simulates email.'
    if (q.includes('folder')) return 'A folder organizes files. Create one with a clear name, then move related files into it.'
    if (q.includes('formula') || q.includes('sum')) return 'In spreadsheets, formulas start with =. Example: =SUM(A1:A3) adds numbers in A1 through A3.'
    return `You're on "${context.lesson.title}" (${context.stepTitle}). Try the hint button, read the instruction slowly, and take it one step at a time. You can't break the practice computer.`
  }
}

// Optional future API provider (disabled by default; configure URL/key in your own deployment)
export class ApiTutor implements TutorProvider {
  endpoint: string
  constructor(endpoint: string) { this.endpoint = endpoint }
  async reply(input: string, context: { lesson: Lesson; stepTitle: string }): Promise<string> {
    const res = await fetch(this.endpoint, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ input, context }) })
    if (!res.ok) throw new Error('Tutor API unavailable')
    const data = await res.json() as { reply?: string }
    return data.reply || 'Sorry, I could not get a response.'
  }
}

export function getTutor(): TutorProvider {
  const endpoint = (import.meta as any).env?.VITE_TUTOR_API as string | undefined
  return endpoint ? new ApiTutor(endpoint) : new RuleBasedTutor()
}
