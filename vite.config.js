import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local')
  if (!fs.existsSync(envPath)) return {}
  const out = {}
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
    if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, '')
  }
  return out
}
function drilltrackLocalApi() {
  return {
    name: 'drilltrack-local-api',
    configureServer(server) {
      server.middlewares.use('/api/ai', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Method not allowed' }))
          return
        }
        let raw = ''
        for await (const chunk of req) raw += chunk
        let body = {}
        try { body = JSON.parse(raw || '{}') } catch {}
        const prompt = String(body?.prompt || body?.query || '').trim()
        const envLocal = loadEnvLocal()
        const apiKey =
          process.env.GEMINI_API_KEY ||
          process.env.VITE_GEMINI_API_KEY ||
          envLocal.GEMINI_API_KEY ||
          envLocal.VITE_GEMINI_API_KEY ||
          ''
        res.setHeader('Content-Type', 'application/json')
        if (!apiKey) {
          res.statusCode = 200
          res.end(JSON.stringify({
            ok: true,
            mode: 'local-fallback',
            reply:
              'Local AI key set nathi (.env.local ma GEMINI_API_KEY mukvo). Context: Narnarayan & Sahjanand Tubewell Company | 14 executed bills | Locked turnover: ₹48,08,915.18.'
          }))
          return
        }
        try {
          const r = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents: [{
                  parts: [{
                    text: `You are Drilltrack AI for Narnarayan Tubewell Company & Sahjanand Tubewell Company, Ahmedabad (14 executed bills, turnover ₹48,08,915.18). Reply concisely in the user's language: ${prompt || 'Status check'}`
                  }]
                }]
              })
            }
          )
          const data = await r.json()
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text
          res.statusCode = r.ok ? 200 : r.status
          res.end(JSON.stringify({
            ok: r.ok,
            reply: text || data?.error?.message || 'Empty Gemini response'
          }))
        } catch (err) {
          res.statusCode = 502
          res.end(JSON.stringify({ ok: false, error: err?.message || 'Upstream error' }))
        }
      })
    }
  }
}
export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [react(), drilltrackLocalApi()],
})