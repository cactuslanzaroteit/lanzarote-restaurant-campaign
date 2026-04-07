const https = require('https');

const NOTION_TOKEN = 'YOUR_NOTION_TOKEN';

const data = JSON.stringify({
  filter: { property: "object", value: "database" }
});

const options = {
  hostname: 'api.notion.com',
  path: '/v1/search',
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${NOTION_TOKEN}`,
    'Notion-Version': '2022-06-28',
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = https.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    const result = JSON.parse(body);
    if (result.results && result.results.length > 0) {
      console.log(`Found ${result.results.length} database(s):\n`);
      result.results.forEach((db, i) => {
        const title = db.title?.map(t => t.plain_text).join('') || 'Untitled';
        console.log(`${i+1}. "${title}"`);
        console.log(`   ID: ${db.id}`);
        console.log(`   URL: ${db.url}`);
        console.log(`   Properties: ${Object.keys(db.properties || {}).join(', ')}`);
        console.log('');
      });
    } else {
      console.log('No databases found. Response:', body);
    }
  });
});

req.on('error', (e) => console.error('Error:', e.message));
req.write(data);
req.end();
