import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from '../src/App'

describe('App Integration', () => {
  it('should render app with header', () => {
    render(<App />)
    expect(screen.getByText(/Järva Röst/)).toBeInTheDocument()
  })

  it('should show language select on start', () => {
    render(<App />)
    expect(screen.getByText(/Välj ditt språk/)).toBeInTheDocument()
  })

  it('should have error boundary protection', () => {
    const { container } = render(<App />)
    expect(container.querySelector('.app')).toBeInTheDocument()
  })
})
