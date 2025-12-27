// Vercel Serverless Function - Steam Price Proxy
// Endpoint: /api/steam?appid=1091500&cc=KZ

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { appid, cc = 'KZ' } = req.query;

  if (!appid) {
    return res.status(400).json({ error: 'Missing appid parameter' });
  }

  try {
    const steamUrl = `https://store.steampowered.com/api/appdetails?appids=${appid}&cc=${cc}&l=russian`;
    
    const response = await fetch(steamUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'application/json',
        'Accept-Language': 'ru-RU,ru;q=0.9,en;q=0.8'
      }
    });

    if (!response.ok) {
      throw new Error(`Steam API returned ${response.status}`);
    }

    const data = await response.json();
    
    // Cache for 5 minutes
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');
    
    return res.status(200).json(data);

  } catch (error) {
    console.error('Steam API Error:', error);
    return res.status(500).json({ error: 'Failed to fetch from Steam API' });
  }
}
