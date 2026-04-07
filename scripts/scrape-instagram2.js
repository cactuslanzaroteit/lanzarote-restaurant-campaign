const https = require('https');
const fs = require('fs');

const APIFY_TOKEN = 'YOUR_APIFY_TOKEN';

// Read social profiles
const socialProfiles = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/social-profiles.json', 'utf8'));

// Filter for valid Instagram URLs
const instagramProfiles = socialProfiles.filter(p => {
  if (p.type !== 'instagram') return false;
  const url = p.url;
  return url.includes('instagram.com/') && !url.includes('instagram.com/1896641480634370'); // Exclude numeric IDs
});

console.log(`Scraping ${instagramProfiles.length} Instagram profiles for names...\n`);

// Prepare URLs for scraping
const urls = instagramProfiles.map(p => p.url);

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
console.log('URLs to scrape:');
urls.forEach((url, i) => console.log(`   ${i+1}. ${url}`));

const req = https.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    console.log(`\nStatus: ${res.statusCode}`);
    const result = JSON.parse(body);
    
    if (result.data && result.data.id) {
      console.log(`Run ID: ${result.data.id}`);
      console.log(`Status: ${result.data.status}`);
      console.log(`Started at: ${result.data.startedAt}`);
    } else {
      console.log('Response:', JSON.stringify(result, null, 2));
    }
  });
});

req.on('error', (e) => console.error('Error:', e.message));
req.write(inputData);
req.end();
