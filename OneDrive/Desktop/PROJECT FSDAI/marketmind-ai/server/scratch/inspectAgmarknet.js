const axios = require('axios');
const fs = require('fs');

async function checkAgmarknet() {
  try {
    const res = await axios.get('https://agmarknet.gov.in', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      timeout: 10000
    });
    console.log('Homepage status:', res.status, 'Length:', res.data.length);
    fs.writeFileSync('./scratch/agmarknet_home.html', res.data.slice(0, 50000));
    console.log('Saved snippet to scratch/agmarknet_home.html');
  } catch (err) {
    console.error('Error fetching agmarknet:', err.message);
  }
}

checkAgmarknet();
