// Vercel Serverless Function: /api/tts
// Proxies clear native pronunciation MP3 audio for Spanish, French, Japanese, Hindi, Tamil, Telugu, and English.
const ALLOWED_LANGS = new Set(['es', 'fr', 'ja', 'hi', 'ta', 'te', 'en']);

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  const rawText = String((req.query && req.query.text) || '').trim();
  const rawLang = String((req.query && req.query.lang) || 'en').toLowerCase();
  const slow = req.query && (req.query.slow === '1' || req.query.slow === 'true');

  if (!rawText) {
    res.status(400).json({ error: 'Missing text parameter' });
    return;
  }

  const cleanText = rawText
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/[¿¡]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 180);

  if (!cleanText) {
    res.status(400).json({ error: 'No speakable text provided' });
    return;
  }

  const langPrefix = rawLang.split(/[-_]/)[0];
  const lang = ALLOWED_LANGS.has(langPrefix) ? langPrefix : 'en';
  const speed = slow ? '0.24' : '1';
  const encoded = encodeURIComponent(cleanText);

  const upstreams = [
    `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${lang}&ttsspeed=${speed}&q=${encoded}`,
    `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=${lang}&ttsspeed=${speed}&q=${encoded}`
  ];

  const headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    'Referer': 'https://translate.google.com/'
  };

  for (const url of upstreams) {
    try {
      const upstream = await fetch(url, { headers });
      if (!upstream.ok) continue;
      const contentType = upstream.headers.get('content-type') || 'audio/mpeg';
      const arrayBuf = await upstream.arrayBuffer();
      if (!arrayBuf || arrayBuf.byteLength < 100) continue;

      res.setHeader('Content-Type', contentType.includes('audio') ? contentType : 'audio/mpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400');
      res.status(200).send(Buffer.from(arrayBuf));
      return;
    } catch (err) {
      // Try next upstream
    }
  }

  res.status(502).json({ error: 'TTS upstream unavailable' });
};
