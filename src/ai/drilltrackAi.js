export const DRILLTRACK_CONTEXT =
  'Narnarayan Tubewell Company & Sahjanand Tubewell Company, Ahmedabad, Gujarat | 14 executed bills | Locked turnover: ₹48,08,915.18.';
const ENGINEER_SYSTEM_PROMPT = `You are Drilltrack AI - Principal Borewell, Tubewell & Hydrogeology Engineer for Narnarayan Tubewell Company & Sahjanand Tubewell Company (Ahmedabad, Gujarat; 14 executed bills, locked turnover ₹48,08,915.18).
Answer ANY question in the borewell, drilling, casing, logging, gravel pack, flushing, submersible pump, hydrogeology, billing, or site-planning domain openly and thoroughly - do NOT restrict users to canned topics or force a single locality.
Match the user's language (Gujarati, Hinglish, or English). Format ₹ amounts with en-IN grouping and • bullets cleanly.`;
function offlineEngineeringReply(query) {
  const q = String(query || '').trim();
  const depthMatch = q.toLowerCase().match(/(\d{3,4})\s*(ft|feet|f)/);
  const depthLine = depthMatch
    ? `• Depth input detected: ~${Number(depthMatch[1])} ft - verify strata log before locking MS/PVC pipe schedule.`
    : '• Mention site/area, target depth (ft), casing size, or pump HP for a tailored breakdown.';
  return [
    'Live Gemini API key set નથી (offline mode) - general engineering guidance:',
    depthLine,
    '• Drilling & Logging: Pilot hole + electrical/gamma logging before final casing & gravel pack.',
    '• Casing & Yield: Match wall thickness (Jindal MS / ISI Class-20 / UPVC) and compressor flushing to formation pressure.',
    `• Reference: ${DRILLTRACK_CONTEXT}`
  ].join('\n');
}
export async function askDrilltrackAi(prompt, options = {}) {
  const q = String(prompt || '').trim();
  if (!q) {
    return 'Borewell depth, strata, casing, pump, flushing, quotation કે કોઈ પણ site વિશે સવાલ પૂછો.';
  }
  const history = Array.isArray(options.history) ? options.history : [];
  const context = options.context || DRILLTRACK_CONTEXT;
  const transcript = history
    .slice(-8)
    .map((m) => `User: ${m.q}\nEngineer: ${m.a}`)
    .join('\n\n');
  const composedPrompt = [
    ENGINEER_SYSTEM_PROMPT,
    `Context: ${context}`,
    transcript ? `Conversation History:\n${transcript}` : '',
    `Current Question: ${q}`
  ].filter(Boolean).join('\n\n');
  try {
    const res = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: composedPrompt, context })
    });
    if (res.ok) {
      const ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        const data = await res.json();
        const reply = data?.reply || data?.text || '';
        if (reply && !/local ai key set nathi/i.test(reply)) return String(reply).trim();
      } else if (res.body) {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let acc = '';
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += decoder.decode(value, { stream: true });
          if (typeof options.onStream === 'function' && acc.trim()) options.onStream(acc);
        }
        if (acc.trim()) return acc.trim();
      }
    }
  } catch {
    // fallback below
  }
  const apiKey =
    (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_GEMINI_API_KEY) ||
    (typeof window !== 'undefined' && window.localStorage && window.localStorage.getItem('dt_gemini_key')) ||
    '';
  if (apiKey && apiKey !== 'AIzaSy_TARI_SACHI_KEY') {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: composedPrompt }] }] })
        }
      );
      const dataJson = await res.json();
      if (!res.ok) return `Gemini API error (${res.status}): ${dataJson?.error?.message || 'Request failed'}`;
      const text = dataJson?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text.trim();
    } catch (err) {
      return `Network error: ${err?.message || err}`;
    }
  }
  return offlineEngineeringReply(q);
}