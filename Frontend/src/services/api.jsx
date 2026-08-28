export async function apiRequest(url, options = {}) {

  const response = await fetch(url, {
    ...options,

    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  const data = await response.text()

  if (!response.ok) {
    throw new Error(data || 'An error occurred')
  }

  return data
}