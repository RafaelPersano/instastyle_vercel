import React, { useState } from 'react'
import { generateImage } from './services/geminiService'

export default function App() {
  const [prompt, setPrompt] = useState('')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await generateImage(prompt)
      setResult(res)
    } catch (err: any) {
      setError(err?.message || 'Erro')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{padding:20, fontFamily: 'Inter, system-ui, sans-serif'}}>
      <h1>InstaStyle (Vercel — Option B)</h1>
      <p>Chave mantida em serverless. Não é necessário banco.</p>

      <div style={{marginTop:12}}>
        <textarea
          rows={4}
          cols={60}
          placeholder="Digite o prompt para o Gemini"
          value={prompt}
          onChange={(e)=>setPrompt(e.target.value)}
        />
      </div>

      <div style={{marginTop:12}}>
        <button onClick={handleGenerate} disabled={loading || !prompt}>
          {loading ? 'Gerando...' : 'Gerar imagem (proxy)'}
        </button>
      </div>

      {error && <div style={{color:'red', marginTop:12}}>{error}</div>}

      {result && (
        <div style={{marginTop:12}}>
          <h3>Resposta</h3>
          <pre style={{whiteSpace:'pre-wrap', maxWidth:800}}>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}
