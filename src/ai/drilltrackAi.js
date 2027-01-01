export const DRILLTRACK_CONTEXT = [
  'Drilltrack Engineering Desk (Narnarayan Tubewell Company - NTC, Sahjanand Tubewell Company - STC, Gopinath Tubewell Company - GTC).',
  'Location: Ghatlodiya, Ahmedabad, Gujarat - 380061. Contact: +91 81416 18229.',
  'Capabilities: Rotary & DTH deep-aquifer borewell drilling up to 1,500 FT, Jindal MS / ISI Class-20 casing, gravel packing, high-pressure air flushing, KSB/CRI submersible pump setups.'
].join(' ');
export async function askDrilltrackAi(prompt, options = {}) {
  const { history = [], context = DRILLTRACK_CONTEXT, onStream } = options;
  const apiKey = (import.meta.env.VITE_GEMINI_API_KEY || '').trim();
  const model = (import.meta.env.VITE_GEMINI_MODEL || 'gemini-2.5-flash').trim();
  if (!apiKey) {
    const fallback = 'Gemini API key (.env માં VITE_GEMINI_API_KEY) set નથી. ' + context;
    if (typeof onStream === 'function') onStream(fallback);
    return fallback;
  }
  const contents = [
    ...history.flatMap((m) => [
      { role: 'user', parts: [{ text: String(m.q || '') }] },
      ...(m.a && m.a !== 'Thinking...' ? [{ role: 'model', parts: [{ text: String(m.a) }] }] : []),
    ]),
    { role: 'user', parts: [{ text: String(prompt) }] },
  ];
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: context + ' Format responses clearly with short headings, bullet points, and concise practical guidance in the user language (Gujarati or English).' }] },
      contents,
      generationConfig: { temperature: 0.4, maxOutputTokens: 1024 },
    }),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    const msg = `Gemini API error (${res.status}): ${errText.slice(0, 200)}`;
    if (typeof onStream === 'function') onStream(msg);
    return msg;
  }
  const data = await res.json();
  const text =
    data?.candidates?.[0]?.content?.parts
      ?.map((part) => part?.text || '')
      .join('')
      .trim() || 'No response from Gemini.';
  if (typeof onStream === 'function') onStream(text);
  return text;
}
