export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY is not configured in Vercel env' });
  }
  try {
    const { prompt, question, phone = '', context = '' } = req.body || {};
    const finalPrompt = (prompt || question || '').toString().trim();
    if (!finalPrompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }
    const headerContext = [context, phone ? `Client Phone: ${phone}` : ''].filter(Boolean).join(' | ');
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [{ text: headerContext ? `${headerContext}\n\n${finalPrompt}` : finalPrompt }],
          },
        ],
      }),
    });
    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data?.error?.message || 'Gemini request failed' });
    }
    const text =
      data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
    return res.status(200).json({ reply: text, text });
  } catch (err) {
    return res.status(500).json({ error: err?.message || 'Internal server error' });
  }
}