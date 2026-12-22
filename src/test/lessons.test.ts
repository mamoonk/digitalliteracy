import { describe, expect, it } from 'vitest'
import { lessons } from '../data/lessons'

describe('lessons curriculum', () => {
  it('has lessons across modules', () => {
    expect(lessons.length).toBeGreaterThanOrEqual(14)
    const modules = new Set(lessons.map(l => l.moduleId))
    expect(modules.size).toBeGreaterThanOrEqual(10)
  })

  it('every lesson has steps and objective', () => {
    for (const lesson of lessons) {
      expect(lesson.title.length).toBeGreaterThan(3)
      expect(lesson.objective.length).toBeGreaterThan(5)
      expect(lesson.steps.length).toBeGreaterThanOrEqual(3)
    }
  })

  it('includes key interactive exercises', () => {
    const ids = new Set(lessons.flatMap(l => l.steps.filter(s => s.type==='practice').map(s => (s as any).exerciseId)))
    const required = ['open-file-explorer','window-controls','create-folder','save-document','browser-download','move-file','email-compose','doc-format','spreadsheet-sum','calendar-event']
    const missing = required.filter(id => !ids.has(id))
    expect(missing).toEqual([])
  })
})

