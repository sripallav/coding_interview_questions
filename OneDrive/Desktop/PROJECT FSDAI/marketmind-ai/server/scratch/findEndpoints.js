const axios = require('axios');

async function findAgmarknetEndpoints() {
  try {
    const res = await axios.get('https://agmarknet.gov.in/static/js/main.2dd03766.js', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      timeout: 15000
    });
    const js = res.data;
    const regex = /api\.agmarknet\.gov\.in\/v1\/([a-zA-Z0-9_\-\/]+)/g;
    let match;
    const endpoints = new Set();
    while ((match = regex.exec(js)) !== null) {
      endpoints.add(match[1]);
    }
    console.log('Endpoints under api.agmarknet.gov.in/v1/:', [...endpoints]);

    // Also look around "api.agmarknet.gov.in"
    const idx = js.indexOf('api.agmarknet.gov.in/v1/');
    if (idx !== -1) {
      console.log('Context around api.agmarknet.gov.in:');
      console.log(js.slice(Math.max(0, idx - 150), idx + 250));
    }
  } catch (err) {
    console.error('Error:', err.message);
  }
}

findAgmarknetEndpoints();
