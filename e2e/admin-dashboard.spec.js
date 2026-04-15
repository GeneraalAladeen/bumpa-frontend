import { test, expect } from '@playwright/test'

test.describe('Admin Dashboard Flow', () => {
  test('redirects to login when not authenticated', async ({ page }) => {
    await page.goto('/admin/dashboard')
    await expect(page).toHaveURL(/\/login/)
  })

  test('login page has link to register', async ({ page }) => {
    await page.goto('/login')
    const signUpLink = page.getByRole('link', { name: 'Sign up' })
    await expect(signUpLink).toBeVisible()
    await expect(signUpLink).toHaveAttribute('href', '/register')
  })

  test('register page has link to login', async ({ page }) => {
    await page.goto('/register')
    const signInLink = page.getByRole('link', { name: 'Sign in' })
    await expect(signInLink).toBeVisible()
    await expect(signInLink).toHaveAttribute('href', '/login')
  })
})
