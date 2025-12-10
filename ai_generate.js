// Serverless API for Vercel - api/ai_generate.js
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { provider, prompt } = req.body || {};
  if (!provider || !prompt) return res.status(400).json({ error: 'Missing provider or prompt' });

  try {
    let answer = '';

    if (provider === 'openai') {
      const r = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.OPENAI_KEY}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 800
        })
      });
      const data = await r.json();
      answer = data.choices?.[0]?.message?.content || JSON.stringify(data);
    } else if (provider === 'gemini') {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });
      const data = await r.json();
      answer = data?.candidates?.[0]?.content?.parts?.[0]?.text || JSON.stringify(data);
    } else if (provider === 'anthropic') {
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': process.env.ANTHROPIC_KEY,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-3.5-mini',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 800
        })
      });
      const data = await r.json();
      answer = data?.content?.[0]?.text || JSON.stringify(data);
    } else {
      return res.status(400).json({ error: 'Unknown provider' });
    }

    return res.status(200).json({ answer });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal error', detail: String(err) });
  }
}
