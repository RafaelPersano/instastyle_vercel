/**
 * Frontend service that calls the Vercel serverless proxy at /api/gemini-proxy
 * The serverless function will attach the API_KEY from process.env and call Google Gemini.
 */

export async function generateImage(prompt: string) {
  const res = await fetch('/api/gemini-proxy', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      // shape the payload as your serverless expects; here we forward { prompt }
      prompt
    })
  })

  if (!res.ok) {
    const txt = await res.text()
    throw new Error(`Proxy error: ${res.status} ${txt}`)
  }

  return res.json()
}
