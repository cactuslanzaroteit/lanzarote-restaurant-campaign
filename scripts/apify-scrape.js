const https = require('https');

const APIFY_TOKEN = 'YOUR_APIFY_TOKEN';

// Google Maps Scraper input
const inputData = JSON.stringify({
  searchStringsArray: [
    "restaurants in Lanzarote",
    "best restaurants Lanzarote",
    "seafood restaurants Lanzarote",
    "fine dining Lanzarote",
    "tapas restaurants Lanzarote",
    "local food Lanzarote",
    "canarian restaurants Lanzarote"
  ],
  maxCrawledPlacesPerSearch: 50,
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
  path: `/v2/acts/canades~google-maps-scraper/runs?token=${APIFY_TOKEN}`,
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': inputData.length
  }
};

console.log('Starting Google Maps Scraper for restaurants in Lanzarote...');

const req = https.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    console.log(`Status: ${res.statusCode}`);
    const result = JSON.parse(body);
    console.log('Response:', JSON.stringify(result, null, 2));
  });
});

req.on('error', (e) => console.error('Error:', e.message));
req.write(inputData);
req.end();
