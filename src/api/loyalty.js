import client from './client'

export const getUserAchievements = (userId) =>
  client.get(`/users/${userId}/achievements`)

export const simulatePurchase = (totalAmount) =>
  client.post('/purchases', { total_amount: totalAmount })

export const getAdminUsers = (params = {}) =>
  client.get('/admin/users/achievements', { params })
