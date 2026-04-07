const https = require('https');

const APIFY_TOKEN = 'YOUR_APIFY_TOKEN';
const RUN_ID = 'yTk2EzchfNNooecv5';

// Check run status
const statusOptions = {
  hostname: 'api.apify.com',
  path: `/v2/actor-runs/${RUN_ID}?token=${APIFY_TOKEN}`,
  method: 'GET',
  headers: {
    'Content-Type': 'application/json'
  }
};

const statusReq = https.request(statusOptions, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    const result = JSON.parse(body);
    console.log(`Run Status: ${result.data?.status}`);
    console.log(`Finished at: ${result.data?.finishedAt}`);
    
    // Get dataset items
    const dataOptions = {
      hostname: 'api.apify.com',
      path: `/v2/actor-runs/${RUN_ID}/dataset/items?token=${APIFY_TOKEN}&limit=500`,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const dataReq = https.request(dataOptions, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        const results = JSON.parse(body);
        console.log(`\nFound ${results.length} restaurants:\n`);
        
        // Save results to file
        const fs = require('fs');
        fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/restaurants-raw.json', JSON.stringify(results, null, 2));
        console.log('Results saved to restaurants-raw.json');
        
        // Show all
        results.forEach((place, i) => {
          console.log(`${i+1}. ${place.title || place.name}`);
          console.log(`   Address: ${place.address}`);
          console.log(`   Phone: ${place.phone || place.phoneNumber}`);
          console.log(`   Website: ${place.website || place.url}`);
          console.log(`   Rating: ${place.totalScore} (${place.reviewsCount} reviews)`);
          console.log('');
        });
      });
    });

    dataReq.on('error', (e) => console.error('Error:', e.message));
    dataReq.end();
  });
});

statusReq.on('error', (e) => console.error('Error:', e.message));
statusReq.end();
