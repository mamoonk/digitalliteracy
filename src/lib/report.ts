import type { AppState } from '../types'
import { lessons } from '../data/lessons'
import { getLessonProgress } from './storage'

export function buildProgressReport(state: AppState) {
  const rows = lessons.map(l => {
    const p = getLessonProgress(state, l.id)
    return {
      lessonId: l.id,
      module: l.moduleTitle,
      lesson: l.title,
      status: p.status,
      attempts: p.attempts,
      hintsUsed: p.hintsUsed,
      assessmentPassed: p.assessmentPassed ?? false,
      completedAt: p.completedAt ?? '',
    }
  })
  return {
    generatedAt: new Date().toISOString(),
    learnerName: state.settings.name || 'Learner',
    goal: state.settings.goal || '',
    lessons: rows,
    competencies: Object.values(state.progress.competencies),
  }
}

export function downloadText(filename: string, text: string, type = 'application/json') {
  const blob = new Blob([text], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function toCsv(report: ReturnType<typeof buildProgressReport>) {
  const header = ['lessonId','module','lesson','status','attempts','hintsUsed','assessmentPassed','completedAt']
  const lines = [header.join(',')]
  for (const r of report.lessons) {
    lines.push(header.map(k => JSON.stringify((r as any)[k] ?? '')).join(','))
  }
  return lines.join('\n')
}
