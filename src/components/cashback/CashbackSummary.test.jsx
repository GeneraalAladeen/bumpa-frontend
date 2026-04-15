import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import CashbackSummary from './CashbackSummary'

describe('CashbackSummary', () => {
  it('displays current percentage and total earned', () => {
    render(
      <CashbackSummary
        cashback={{ current_percentage: 3, total_earned: 500 }}
      />
    )
    expect(screen.getByText('3%')).toBeInTheDocument()
    expect(screen.getByText('cashback on purchases')).toBeInTheDocument()
    expect(screen.getByText('lifetime cashback')).toBeInTheDocument()
  })

  it('displays zero values correctly', () => {
    render(
      <CashbackSummary
        cashback={{ current_percentage: 0, total_earned: 0 }}
      />
    )
    expect(screen.getByText('0%')).toBeInTheDocument()
  })
})
