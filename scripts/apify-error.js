const https = require('https');

const APIFY_TOKEN = 'YOUR_APIFY_TOKEN';
const RUN_ID = '2UIKc98e4tW2auNfa';

const options = {
  hostname: 'api.apify.com',
  path: `/v2/actor-runs/${RUN_ID}?token=${APIFY_TOKEN}`,
  method: 'GET',
  headers: {
    'Content-Type': 'application/json'
  }
};

const req = https.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    const result = JSON.parse(body);
    console.log('Full run details:');
    console.log(JSON.stringify(result.data, null, 2));
  });
});

req.on('error', (e) => console.error('Error:', e.message));
req.end();
