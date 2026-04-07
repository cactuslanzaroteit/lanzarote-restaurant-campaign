const https = require('https');
const fs = require('fs');

const APIFY_TOKEN = 'YOUR_APIFY_TOKEN';

// Read social profiles
const socialProfiles = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/social-profiles.json', 'utf8'));

// Filter for Instagram profiles (easier to scrape)
const instagramProfiles = socialProfiles.filter(p => p.type === 'instagram');

console.log(`Scraping ${instagramProfiles.length} Instagram profiles for names...\n`);

// Prepare URLs for scraping
const urls = instagramProfiles.map(p => p.url).slice(0, 20); // Limit to 20

// Use Apify's Instagram scraper
const inputData = JSON.stringify({
  directUrls: urls,
  resultsType: "details",
  resultsLimit: 1,
  addParentData: false
});

const options = {
  hostname: 'api.apify.com',
  path: `/v2/acts/apify~instagram-scraper/runs?token=${APIFY_TOKEN}`,
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': inputData.length
  }
};

console.log('Starting Instagram scraper...');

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
