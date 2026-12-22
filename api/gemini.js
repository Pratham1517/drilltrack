const RATE_WINDOW_MS = 60 * 1000;
const MAX_PER_MINUTE = 6;
const DAY_WINDOW_MS = 24 * 60 * 60 * 1000;
const MAX_PER_DAY = 25;
const MAX_CHARS = 1200;
const MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash',
];
const ipBuckets = globalThis.__dtGeminiBuckets || new Map();
globalThis.__dtGeminiBuckets = ipBuckets;
function getClientIp(req) {
  const xf = req.headers['x-forwarded-for'];
  if (typeof xf === 'string' && xf.length > 0) {
    return xf.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}
function checkRateLimit(ip) {
  const now = Date.now();
  const entry = ipBuckets.get(ip) || { minute: [], day: [] };
  entry.minute = entry.minute.filter((t) => now - t < RATE_WINDOW_MS);
  entry.day = entry.day.filter((t) => now - t < DAY_WINDOW_MS);
  if (entry.minute.length >= MAX_PER_MINUTE) {
    return { allowed: false, status: 429, error: 'Too many requests. Please wait a minute.' };
  }
  if (entry.day.length >= MAX_PER_DAY) {
    return { allowed: false, status: 429, error: 'Daily AI Engineer limit reached.' };
  }
  entry.minute.push(now);
  entry.day.push(now);
  ipBuckets.set(ip, entry);
  return { allowed: true };
}
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const ip = getClientIp(req);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return res.status(limit.status).json({ error: limit.error });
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
    if (finalPrompt.length > MAX_CHARS) {
      return res.status(400).json({ error: `Prompt too long (max ${MAX_CHARS} characters).` });
    }
    const systemInstruction =
      'You are DrillTrack AI Engineer for borewell, tubewell, deep-aquifer drilling, casing, submersible pumps, compressor flushing, geology, and estimation in Ahmedabad & Gujarat. Answer ANY open-ended question in this field accurately and practically—never restrict replies to preset buttons or sample questions. Reply in the same language as the user (Gujarati or English).';
    const meta = [context, phone ? `Client Phone: ${phone}` : ''].filter(Boolean).join(' | ');
    const payload = JSON.stringify({
      systemInstruction: { parts: [{ text: systemInstruction }] },
      contents: [
        {
          role: 'user',
          parts: [{ text: meta ? `${meta}\n\n${finalPrompt}` : finalPrompt }],
        },
      ],
      generationConfig: {
        temperature: 0.5,
        maxOutputTokens: 1200,
      },
    });
    let lastStatus = 500;
    let lastError = 'Gemini request failed';
    for (const model of MODELS) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: payload,
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        const text =
          data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
        return res.status(200).json({ reply: text, text, model });
      }
      lastStatus = response.status;
      lastError = data?.error?.message || lastError;
      // 503 (busy) or 404 (unavailable) hoy to next model try karo
      if (response.status !== 503 && response.status !== 404) {
        break;
      }
    }
    return res.status(lastStatus).json({ error: lastError });
  } catch (err) {
    return res.status(500).json({ error: err?.message || 'Internal server error' });
  }
}