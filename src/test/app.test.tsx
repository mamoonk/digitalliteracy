import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from '../App'
import { Dashboard } from '../components/Dashboard'
import { defaultState } from '../lib/storage'
import { lessons } from '../data/lessons'

afterEach(cleanup)

describe('App smoke', () => {
  it('renders app shell', () => {
    localStorage.clear()
    render(<App />)
    expect(screen.getAllByText(/Digital Foundations/i).length).toBeGreaterThan(0)
  })
})

describe('Dashboard reset', () => {
  it('offers a visible Reset everything button on the main screen', () => {
    const onReset = vi.fn()
    const state = defaultState()
    state.settings.onboardingComplete = true
    const { container } = render(
      <Dashboard
        state={state}
        nextLessonId={lessons[0].id}
        onOpenLesson={vi.fn()}
        onUpdateSettings={vi.fn()}
        onReset={onReset}
        onOpenCertificate={vi.fn()}
        onOpenGlossary={vi.fn()}
        onOpenAssessment={vi.fn()}
      />
    )
    const buttons = within(container).getAllByRole('button', { name: 'Reset everything' })
    expect(buttons.length).toBeGreaterThanOrEqual(1)
    fireEvent.click(buttons[0])
    expect(onReset).toHaveBeenCalled()
  })
})
