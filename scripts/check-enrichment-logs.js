const https = require('https');

const APIFY_TOKEN = 'YOUR_APIFY_TOKEN';
const RUN_ID = 'veJGmHVLKLrXcsBqV';

const options = {
  hostname: 'api.apify.com',
  path: `/v2/actor-runs/${RUN_ID}/log?token=${APIFY_TOKEN}`,
  method: 'GET',
  headers: {
    'Content-Type': 'application/json'
  }
};

const req = https.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    console.log('Run logs:');
    console.log(body);
  });
});

req.on('error', (e) => console.error('Error:', e.message));
req.end();
