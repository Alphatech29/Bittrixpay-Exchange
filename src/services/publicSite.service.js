// Public website data, no login needed
const PUBLIC_URL = `${import.meta.env.VITE_ADMIN_API_URL}/public-api/v1`

export async function getPublicSettings(signal) {
  const response = await fetch(`${PUBLIC_URL}/settings`, { signal })
  if (!response.ok) throw new Error('Could not load site settings')
  const body = await response.json()
  return body.data ?? body
}
