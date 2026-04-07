const https = require('https');

const APIFY_TOKEN = 'YOUR_APIFY_TOKEN';

// crawler-google-places input
const inputData = JSON.stringify({
  searchQueries: [
    "restaurants in Lanzarote",
    "best restaurants Lanzarote",
    "seafood restaurants Lanzarote",
    "fine dining Lanzarote",
    "tapas restaurants Lanzarote",
    "local food Lanzarote",
    "canarian restaurants Lanzarote"
  ],
  maxCrawledPlacesPerSearch: 30,
  language: "en",
  country: "ES",
  exportPlaceUrls: true,
  includeReviews: false,
  includeImages: false,
  includeOpeningHours: true,
  includePeopleAlsoSearch: false,
  maxReviews: 0
});

// Run the actor
const options = {
  hostname: 'api.apify.com',
  path: `/v2/acts/compass~crawler-google-places/runs?token=${APIFY_TOKEN}`,
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': inputData.length
  }
};

console.log('Starting crawler-google-places for restaurants in Lanzarote...');

const req = https.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    console.log(`Status: ${res.statusCode}`);
    const result = JSON.parse(body);
    console.log('Response:', JSON.stringify(result, null, 2));
    
    if (result.data && result.data.id) {
      console.log(`\nRun ID: ${result.data.id}`);
      console.log(`Status: ${result.data.status}`);
      console.log(`Started at: ${result.data.startedAt}`);
    }
  });
});

req.on('error', (e) => console.error('Error:', e.message));
req.write(inputData);
req.end();
