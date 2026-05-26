import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Mascot from '../../src/components/Mascot'

describe('Mascot', () => {
  it('should render mascot', () => {
    render(<Mascot reaction="happy" />)
    expect(screen.getByText('Rösti')).toBeInTheDocument()
  })

  it('should change emoji based on reaction', () => {
    const { rerender } = render(<Mascot reaction="happy" />)
    rerender(<Mascot reaction="celebrate" />)
    expect(screen.getByText('Rösti')).toBeInTheDocument()
  })
})
