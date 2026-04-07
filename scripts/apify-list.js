const https = require('https');

const APIFY_TOKEN = 'YOUR_APIFY_TOKEN';

// List available actors
const options = {
  hostname: 'api.apify.com',
  path: `/v2/acts?token=${APIFY_TOKEN}&limit=100`,
  method: 'GET',
  headers: {
    'Content-Type': 'application/json'
  }
};

console.log('Listing available Apify actors...');

const req = https.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    console.log(`Status: ${res.statusCode}`);
    const result = JSON.parse(body);
    if (result.data && result.data.items) {
      console.log(`Found ${result.data.items.length} actors:\n`);
      result.data.items.forEach((actor, i) => {
        const name = actor.name || 'Unnamed';
        const id = actor.id || 'No ID';
        console.log(`${i+1}. ${name}`);
        console.log(`   ID: ${id}`);
        console.log(`   Username: ${actor.username || 'N/A'}`);
        console.log('');
      });
    } else {
      console.log('Response:', JSON.stringify(result, null, 2));
    }
  });
});

req.on('error', (e) => console.error('Error:', e.message));
req.end();
