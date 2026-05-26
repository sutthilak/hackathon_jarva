import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import Round from '../../src/components/Round'
import { QUESTIONS } from '../../src/data/questions'

describe('Round', () => {
  let mockOnComplete, mockOnSkip, question

  beforeEach(() => {
    mockOnComplete = vi.fn()
    mockOnSkip = vi.fn()
    question = QUESTIONS[0] // Use first question from the bank
  })

  describe('Beat 1: Guess the gap', () => {
    it('should render the guess prompt', () => {
      render(<Round question={question} onComplete={mockOnComplete} onSkip={mockOnSkip} />)
      expect(screen.getByText(question.guessPrompt)).toBeInTheDocument()
    })

    it('should show reveal button initially', () => {
      render(<Round question={question} onComplete={mockOnComplete} onSkip={mockOnSkip} />)
      expect(screen.getByRole('button', { name: /Reveal Answer/i })).toBeInTheDocument()
    })

    it('should display real answer after reveal', async () => {
      render(<Round question={question} onComplete={mockOnComplete} onSkip={mockOnSkip} />)
      const revealButton = screen.getByRole('button', { name: /Reveal Answer/i })

      fireEvent.click(revealButton)

      await waitFor(() => {
        expect(screen.getByText(/The answer:/)).toBeInTheDocument()
        expect(screen.getByText(question.realAnswer)).toBeInTheDocument()
      })
    })

    it('should show Stockholm comparison when available', async () => {
      const numericQuestion = QUESTIONS.find(q => q.stockholmComparison)
      render(<Round question={numericQuestion} onComplete={mockOnComplete} onSkip={mockOnSkip} />)

      const revealButton = screen.getByRole('button', { name: /Reveal Answer/i })
      fireEvent.click(revealButton)

      await waitFor(() => {
        expect(screen.getByText('Järva')).toBeInTheDocument()
        expect(screen.getByText('Stockholm')).toBeInTheDocument()
      })
    })
  })

  describe('Beat 2: Comprehension check', () => {
    it('should show civics buttons after Beat 1', async () => {
      render(<Round question={question} onComplete={mockOnComplete} onSkip={mockOnSkip} />)

      const revealButton = screen.getByRole('button', { name: /Reveal Answer/i })
      fireEvent.click(revealButton)

      const continueButton = await screen.findByRole('button', { name: /Next/ })
      fireEvent.click(continueButton)

      await waitFor(() => {
        expect(screen.getByText(/So which of your three votes decides this/)).toBeInTheDocument()
      })
    })

    it('should allow selecting a voting level', async () => {
      render(<Round question={question} onComplete={mockOnComplete} onSkip={mockOnSkip} />)

      const revealButton = screen.getByRole('button', { name: /Reveal Answer/i })
      fireEvent.click(revealButton)

      const continueButton = await screen.findByRole('button', { name: /Next/ })
      fireEvent.click(continueButton)

      const kommunButton = await screen.findByRole('button', { name: /KOMMUN/ })
      fireEvent.click(kommunButton)

      expect(kommunButton).toHaveClass('selected')
    })

    it('should call onComplete with correct answer', async () => {
      render(<Round question={question} onComplete={mockOnComplete} onSkip={mockOnSkip} />)

      const revealButton = screen.getByRole('button', { name: /Reveal Answer/i })
      fireEvent.click(revealButton)

      const continueButton = await screen.findByRole('button', { name: /Next/ })
      fireEvent.click(continueButton)

      const correctLevel = question.whoDecides[0]
      const buttons = await screen.findAllByRole('button')
      const correctButton = buttons.find(btn => btn.textContent.includes(correctLevel.toUpperCase()))

      fireEvent.click(correctButton)

      const submitButton = screen.getByRole('button', { name: /Submit Answer/ })
      fireEvent.click(submitButton)

      await waitFor(() => {
        expect(mockOnComplete).toHaveBeenCalledWith(question.id, true, 10)
      }, { timeout: 1500 })
    })

    it('should call onComplete with false for incorrect answer', async () => {
      render(<Round question={question} onComplete={mockOnComplete} onSkip={mockOnSkip} />)

      const revealButton = screen.getByRole('button', { name: /Reveal Answer/i })
      fireEvent.click(revealButton)

      const continueButton = await screen.findByRole('button', { name: /Next/ })
      fireEvent.click(continueButton)

      // Select a level that's NOT correct
      const wrongLevel = ['kommun', 'region', 'riksdag'].find(l => !question.whoDecides.includes(l))
      if (wrongLevel) {
        const buttons = await screen.findAllByRole('button')
        const wrongButton = buttons.find(btn => btn.textContent.includes(wrongLevel.toUpperCase()))
        fireEvent.click(wrongButton)

        const submitButton = screen.getByRole('button', { name: /Submit Answer/ })
        fireEvent.click(submitButton)

        await waitFor(() => {
          expect(mockOnComplete).toHaveBeenCalledWith(question.id, false)
        }, { timeout: 1500 })
      }
    })
  })
})
