import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../App'

describe('App smoke', () => {
  it('renders app shell', () => {
    localStorage.clear()
    render(<App />)
    expect(screen.getAllByText(/Digital Foundations/i).length).toBeGreaterThan(0)
  })
})
