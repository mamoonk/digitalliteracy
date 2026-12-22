import { describe, expect, it } from 'vitest'
import { defaultState, getLessonProgress, setLessonStatus, updateCompetency } from '../lib/storage'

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
})
