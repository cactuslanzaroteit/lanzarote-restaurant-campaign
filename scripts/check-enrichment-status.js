const https = require('https');
const fs = require('fs');

const APIFY_TOKEN = 'YOUR_APIFY_TOKEN';
const RUN_ID = 'veJGmHVLKLrXcsBqV';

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
      console.log(`[${new Date().toISOString()}] Status: ${status}`);
      
      if (status === 'SUCCEEDED' || status === 'FAILED' || status === 'ABORTED') {
        console.log(`Finished at: ${result.data.finishedAt}`);
        
        if (status === 'SUCCEEDED') {
          // Get the dataset items
          getResults();
        } else {
          // Get logs to see error
          getLogs();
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
      fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/enriched-contacts.json', JSON.stringify(results, null, 2));
      console.log('Results saved to enriched-contacts.json');
      
      // Show results with emails
      const withEmails = results.filter(r => r.emails && r.emails.length > 0);
      console.log(`\n🔥 ${withEmails.length} results with emails:\n`);
      
      withEmails.forEach((result, i) => {
        console.log(`${i+1}. ${result.url}`);
        console.log(`   Emails: ${result.emails.join(', ')}`);
        console.log('');
      });
    });
  });

  req.on('error', (e) => console.error('Error:', e.message));
  req.end();
}

function getLogs() {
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
      console.log('\nRun logs:');
      console.log(body);
    });
  });

  req.on('error', (e) => console.error('Error:', e.message));
  req.end();
}

console.log('Checking enrichment scraper status...');
checkStatus();
