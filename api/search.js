// Vercel Serverless Function - Steam Search Proxy
// Endpoint: /api/search?q=cyberpunk

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { q } = req.query;

  if (!q || q.length < 2) {
    return res.status(400).json({ error: 'Query must be at least 2 characters' });
  }

  try {
    const searchUrl = `https://steamcommunity.com/actions/SearchApps/${encodeURIComponent(q)}`;
    
    const response = await fetch(searchUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`Steam Search returned ${response.status}`);
    }

    const data = await response.json();
    
    // Cache for 10 minutes
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate');
    
    return res.status(200).json(data);

  } catch (error) {
    console.error('Steam Search Error:', error);
    return res.status(500).json({ error: 'Failed to search Steam' });
  }
}
