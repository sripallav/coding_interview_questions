const axios = require('axios');

async function findAgmarknetRoutes() {
  try {
    const res = await axios.get('https://agmarknet.gov.in/static/js/main.2dd03766.js', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      timeout: 15000
    });
    const js = res.data;
    const idx = js.indexOf('baseURL:"https://api.agmarknet.gov.in/v1/"');
    if (idx !== -1) {
      // Print the whole module 62472 (10000 chars)
      const chunk = js.slice(idx, idx + 8000);
      console.log('CHUNKS:');
      const gets = chunk.match(/\.get\([\"'][^\"']+[\"']/g) || [];
      const posts = chunk.match(/\.post\([\"'][^\"']+[\"']/g) || [];
      console.log('GET calls in this service:', gets);
      console.log('POST calls in this service:', posts);
    }
  } catch (err) {
    console.error('Error:', err.message);
  }
}

findAgmarknetRoutes();
