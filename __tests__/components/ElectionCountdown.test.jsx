import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ElectionCountdown from '../../src/components/ElectionCountdown'

describe('ElectionCountdown', () => {
  it('should render countdown', async () => {
    render(<ElectionCountdown />)
    expect(screen.getByText(/Days until voting/)).toBeInTheDocument()
  })
})
