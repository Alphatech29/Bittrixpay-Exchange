// "24 November 2026" from a timestamp the server sent
export function formatPostDate(value) {
  if (!value) return ''
  return new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
