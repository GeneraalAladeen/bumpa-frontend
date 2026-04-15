import client from './client'

export const loginUser = (email, password) =>
  client.post('/login', { email, password })

export const registerUser = (name, email, password, password_confirmation) =>
  client.post('/register', { name, email, password, password_confirmation })
