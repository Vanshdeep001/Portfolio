/**
 * Contact form API — React (fetch) → AWS API Gateway (POST /contact) →
 * Lambda → DynamoDB. Same endpoint as the original portfolio.
 *
 * Defaults to the full API Gateway invoke URL. For local dev, set
 * VITE_CONTACT_API_URL=/api/contact (see .env.development) so the browser hits
 * the same-origin Vite proxy and avoids CORS.
 */

const API_URL =
  import.meta.env.VITE_CONTACT_API_URL ||
  'https://2hz8re8g28.execute-api.ap-south-1.amazonaws.com/prod/contact'

export interface ContactPayload {
  name: string
  email: string
  message: string
}

export async function submitContact(
  payload: ContactPayload,
): Promise<{ success?: boolean }> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: (payload.name || '').trim(),
      email: (payload.email || '').trim(),
      message: (payload.message || '').trim(),
    }),
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data?.error || `Request failed (${response.status})`)
  }

  return data
}
