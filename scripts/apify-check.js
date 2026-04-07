const https = require('https');

const APIFY_TOKEN = 'YOUR_APIFY_TOKEN';
const RUN_ID = '2UIKc98e4tW2auNfa';

function checkStatus() {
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
      const status = result.data?.status;
      console.log(`Status: ${status}`);
      
      if (status === 'SUCCEEDED' || status === 'FAILED' || status === 'ABORTED') {
        console.log(`Finished at: ${result.data.finishedAt}`);
        console.log(`Usage: ${JSON.stringify(result.data.usage, null, 2)}`);
        
        if (status === 'SUCCEEDED') {
          // Get the dataset items
          getResults();
        }
      } else {
        // Still running, check again in 30 seconds
        console.log('Still running, checking again in 30 seconds...');
        setTimeout(checkStatus, 30000);
      }
    });
  });

  req.on('error', (e) => console.error('Error:', e.message));
  req.end();
}

function getResults() {
  const options = {
    hostname: 'api.apify.com',
    path: `/v2/actor-runs/${RUN_ID}/dataset/items?token=${APIFY_TOKEN}&limit=500`,
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
    }
  };

  const req = https.request(options, (res) => {
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => {
      const results = JSON.parse(body);
      console.log(`\nFound ${results.length} results:\n`);
      
      // Save results to file
      const fs = require('fs');
      fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/restaurants-raw.json', JSON.stringify(results, null, 2));
      console.log('Results saved to restaurants-raw.json');
      
      // Show first 10
      results.slice(0, 10).forEach((place, i) => {
        console.log(`${i+1}. ${place.title || place.name}`);
        console.log(`   Address: ${place.address}`);
        console.log(`   Phone: ${place.phone || place.phoneNumber}`);
        console.log(`   Website: ${place.website || place.url}`);
        console.log(`   Rating: ${place.totalScore} (${place.reviewsCount} reviews)`);
        console.log('');
      });
    });
  });

  req.on('error', (e) => console.error('Error:', e.message));
  req.end();
}

console.log('Checking scraper status...');
checkStatus();
