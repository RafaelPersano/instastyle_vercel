import type { VercelRequest, VercelResponse } from '@vercel/node'

// Simple Vercel serverless proxy.
// It expects POST requests with JSON body. It reads API_KEY from process.env.API_KEY
// and forwards a request to Google Gemini (example endpoint). Adjust the endpoint/payload
// to match the Gemini API that you use.

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const API_KEY = process.env.API_KEY
  if (!API_KEY) {
    res.status(500).json({ error: 'API_KEY not configured in Vercel environment variables' })
    return
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  try {
    const body = req.body || {}
    // Example: call Google Generative API REST endpoint.
    // NOTE: Replace URL and body with the exact Gemini endpoint and params you plan to use.
    const endpoint = `https://generativeai.googleapis.com/v1beta2/models/text-bison:generate?key=${API_KEY}`

    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt: {
          text: body.prompt || ''
        }
      })
    })

    const data = await resp.text()
    try {
      const json = JSON.parse(data)
      res.status(resp.status).json(json)
    } catch {
      res.status(resp.status).send(data)
    }
  } catch (err: any) {
    console.error('Proxy error', err)
    res.status(500).json({ error: err.message || String(err) })
  }
}
