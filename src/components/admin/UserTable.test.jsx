import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import UserTable from './UserTable'

describe('UserTable', () => {
  const users = [
    { user_id: 1, name: 'John Doe', email: 'john@example.com', total_purchases: 10, achievements_count: 3, current_badge: 'Advanced' },
    { user_id: 2, name: 'Jane Smith', email: 'jane@example.com', total_purchases: 2, achievements_count: 1, current_badge: 'Beginner' },
  ]

  it('renders all users in the table', () => {
    render(
      <UserTable
        users={users}
        sortField="name"
        sortDirection="asc"
        onSort={() => {}}
        onRowClick={() => {}}
      />
    )
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('jane@example.com')).toBeInTheDocument()
    expect(screen.getByText('Advanced')).toBeInTheDocument()
    expect(screen.getByText('Beginner')).toBeInTheDocument()
  })

  it('calls onRowClick when a row is clicked', () => {
    const onRowClick = vi.fn()
    render(
      <UserTable
        users={users}
        sortField="name"
        sortDirection="asc"
        onSort={() => {}}
        onRowClick={onRowClick}
      />
    )
    fireEvent.click(screen.getByText('John Doe'))
    expect(onRowClick).toHaveBeenCalledWith(users[0])
  })

  it('calls onSort when a header is clicked', () => {
    const onSort = vi.fn()
    render(
      <UserTable
        users={users}
        sortField="name"
        sortDirection="asc"
        onSort={onSort}
        onRowClick={() => {}}
      />
    )
    fireEvent.click(screen.getByText('Email'))
    expect(onSort).toHaveBeenCalledWith('email')
  })

  it('shows None when user has no badge', () => {
    const noBadgeUsers = [{ user_id: 3, name: 'New User', email: 'new@example.com', total_purchases: 0, achievements_count: 0, current_badge: null }]
    render(
      <UserTable
        users={noBadgeUsers}
        sortField="name"
        sortDirection="asc"
        onSort={() => {}}
        onRowClick={() => {}}
      />
    )
    expect(screen.getByText('None')).toBeInTheDocument()
  })
})
