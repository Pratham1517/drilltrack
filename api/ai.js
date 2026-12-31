export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'GEMINI_API_KEY not configured on server' });
  }
  const { prompt = '', context = '' } = req.body || {};
  const q = String(prompt).trim();
  if (!q) {
    return res.status(400).json({ error: 'Prompt is required' });
  }
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('X-Accel-Buffering', 'no');
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse&key=${encodeURIComponent(apiKey)}`;
  const upstream = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        parts: [{
          text: `You are Drilltrack AI Borewell Engineer (Narnarayan Tubewell Company, GSTIN 24IDMPP4157E1ZA & Sahjanand Tubewell Company, Odhav, Ahmedabad). Reply concisely in the user's language (Gujarati/Hinglish/English).\nContext: ${context}\nQuery: ${q}`
        }]
      }]
    })
  });
  if (!upstream.ok || !upstream.body) {
    const errText = await upstream.text().catch(() => 'Upstream AI error');
    return res.status(upstream.status || 502).send(errText);
  }
  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value, { stream: true });
    for (const line of chunk.split('\n')) {
      if (!line.startsWith('data: ')) continue;
      const jsonStr = line.slice(6).trim();
      if (!jsonStr || jsonStr === '[DONE]') continue;
      try {
        const parsed = JSON.parse(jsonStr);
        const text = parsed?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        if (text) res.write(text);
      } catch {
        // ignore partial SSE frames
      }
    }
  }
  res.end();
}
