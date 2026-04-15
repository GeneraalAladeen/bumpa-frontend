import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import BadgeProgressBar from './BadgeProgressBar'

describe('BadgeProgressBar', () => {
  it('shows progress toward next badge', () => {
    render(
      <BadgeProgressBar
        nextBadge={{ name: 'Intermediate', achievements_remaining: 1 }}
        unlockedAchievementCount={1}
        totalAchievements={5}
      />
    )
    expect(screen.getByText(/Intermediate/)).toBeInTheDocument()
    expect(screen.getByText('1/2 achievements')).toBeInTheDocument()
    expect(screen.getByText('1 more achievement needed')).toBeInTheDocument()
  })

  it('shows all badges unlocked when no next badge', () => {
    render(
      <BadgeProgressBar
        nextBadge={null}
        unlockedAchievementCount={5}
        totalAchievements={5}
      />
    )
    expect(screen.getByText('All badges unlocked!')).toBeInTheDocument()
  })

  it('pluralizes correctly for multiple achievements remaining', () => {
    render(
      <BadgeProgressBar
        nextBadge={{ name: 'Master', achievements_remaining: 3 }}
        unlockedAchievementCount={2}
        totalAchievements={5}
      />
    )
    expect(screen.getByText('3 more achievements needed')).toBeInTheDocument()
  })
})
