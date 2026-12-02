// Small helper for calling the Laravel API.
// Set VITE_API_URL in the project's .env file, e.g. VITE_API_URL=http://localhost:8000/api
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

export async function api(path, { method = 'GET', body, token } = {}) {
  let res
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json', // makes Laravel return JSON errors
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: body ? JSON.stringify(body) : undefined
    })
  } catch {
    throw new Error('Could not reach the server. Please try again.')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(data.message || 'Something went wrong. Please try again.')
    err.errors = data.errors || {}
    err.status = res.status
    throw err
  }
  return data
}