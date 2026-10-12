const axios = require('axios');
const fs = require('fs');

async function inspectJs() {
  try {
    const res = await axios.get('https://agmarknet.gov.in/static/js/main.2dd03766.js', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      timeout: 15000
    });
    console.log('JS length:', res.data.length);
    const urls = res.data.match(/https?:\/\/[a-zA-Z0-9\.\-:\/_\?=&]+/g) || [];
    console.log('Unique URLs found:', [...new Set(urls)].filter(u => !u.includes('w3.org') && !u.includes('reactjs') && !u.includes('google')));
    
    const apiPaths = res.data.match(/\/api\/[a-zA-Z0-9_\/]+/g) || [];
    console.log('API paths found:', [...new Set(apiPaths)]);
  } catch (err) {
    console.error('Error fetching JS:', err.message);
  }
}

inspectJs();
