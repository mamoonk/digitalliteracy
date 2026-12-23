import { describe, expect, it } from 'vitest'
import { defaultState, getLessonProgress, resetAllLocalData, saveState, setLessonStatus, updateCompetency } from '../lib/storage'

describe('storage/progress', () => {
  it('creates default state', () => {
    const s = defaultState()
    expect(s.settings.onboardingComplete).toBe(false)
    expect(s.progress.lessons).toEqual({})
    expect(Object.keys(s.progress.competencies).length).toBeGreaterThan(0)
  })

  it('sets and gets lesson status', () => {
    let s = defaultState()
    s = setLessonStatus(s, 'l1', 'in_progress')
    expect(getLessonProgress(s, 'l1').status).toBe('in_progress')
    s = setLessonStatus(s, 'l1', 'completed')
    expect(getLessonProgress(s, 'l1').status).toBe('completed')
  })

  it('updates competency level without downgrading', () => {
    let s = defaultState()
    s = updateCompetency(s, 'c1', 'Computer basics', 'guided')
    expect(s.progress.competencies.c1.level).toBe('guided')
    s = updateCompetency(s, 'c1', 'Computer basics', 'introduced')
    expect(s.progress.competencies.c1.level).toBe('guided')
  })

  it('resets all app-owned local data', () => {
    let s = defaultState()
    s.settings.name = 'Ada'
    s.settings.onboardingComplete = true
    s = setLessonStatus(s, 'l1', 'completed')
    saveState(s)
    localStorage.setItem('df-analytics-v1', '[]')
    localStorage.setItem('unrelated-key', 'keep me')

    const fresh = resetAllLocalData()
    expect(fresh.settings.name).toBe('')
    expect(fresh.settings.onboardingComplete).toBe(false)
    expect(fresh.progress.lessons.l1).toBeUndefined()
    expect(localStorage.getItem('digital-foundations-v1')).toBeNull()
    expect(localStorage.getItem('df-analytics-v1')).toBeNull()
    expect(localStorage.getItem('unrelated-key')).toBe('keep me')
  })
})
