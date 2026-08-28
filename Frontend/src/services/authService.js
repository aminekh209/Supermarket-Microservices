import { apiRequest } from './api'


export async function register(username, email, password) {

  return apiRequest('/auth/register', {
    method: 'POST',

    body: JSON.stringify({
      username,
      email,
      password,
    }),
  })
}


export async function login(username, password) {

  const token = await apiRequest('/auth/login', {
    method: 'POST',

    body: JSON.stringify({
      username,
      password,
    }),
  })

  localStorage.setItem('token', token)

  return token
}


export function logout() {
  localStorage.removeItem('token')
}


export function getToken() {
  return localStorage.getItem('token')
}


export function isAuthenticated() {
  return getToken() !== null
}