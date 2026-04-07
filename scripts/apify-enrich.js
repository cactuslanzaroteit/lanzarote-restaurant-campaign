const https = require('https');
const fs = require('fs');

const APIFY_TOKEN = 'YOUR_APIFY_TOKEN';

// Read qualified leads
const leads = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/qualified_leads.json', 'utf8'));

console.log(`Enriching ${leads.length} leads with Apify contact-info-scraper...\n`);

// Prepare URLs for enrichment
const urls = leads.map(lead => lead.url).filter(url => url && !url.includes('google.com/maps'));

// contact-info-scraper input
const inputData = JSON.stringify({
  startUrls: urls.map(url => ({ url })),
  maxRequestsPerCrawl: 50,
  maxConcurrency: 5,
  requestTimeoutSecs: 30
});

// Run the actor
const options = {
  hostname: 'api.apify.com',
  path: `/v2/acts/vdrmota~contact-info-scraper/runs?token=${APIFY_TOKEN}`,
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': inputData.length
  }
};

console.log('Starting contact-info-scraper...');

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
