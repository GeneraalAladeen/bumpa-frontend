import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import AchievementCard from './AchievementCard'

describe('AchievementCard', () => {
  const unlockedAchievement = {
    id: 1,
    name: 'First Purchase',
    slug: 'first-purchase',
    required_purchase_count: 1,
    cashback_percentage: 1,
    unlocked: true,
  }

  const lockedAchievement = {
    id: 2,
    name: '5 Purchases',
    slug: '5-purchases',
    required_purchase_count: 5,
    cashback_percentage: 2,
    unlocked: false,
  }

  it('renders unlocked achievement with checkmark', () => {
    render(<AchievementCard achievement={unlockedAchievement} />)
    expect(screen.getByText('First Purchase')).toBeInTheDocument()
    expect(screen.getByText('1 purchase')).toBeInTheDocument()
    expect(screen.getByText('1% cashback')).toBeInTheDocument()
    expect(screen.getByText('✓')).toBeInTheDocument()
  })

  it('renders locked achievement with reduced opacity', () => {
    const { container } = render(<AchievementCard achievement={lockedAchievement} />)
    expect(screen.getByText('5 Purchases')).toBeInTheDocument()
    expect(screen.getByText('5 purchases')).toBeInTheDocument()
    expect(container.querySelector('.opacity-60')).toBeInTheDocument()
    expect(screen.queryByText('✓')).not.toBeInTheDocument()
  })

  it('shows bounce animation when isNew is true', () => {
    const { container } = render(<AchievementCard achievement={unlockedAchievement} isNew />)
    expect(container.querySelector('.animate-bounce-in')).toBeInTheDocument()
  })
})
