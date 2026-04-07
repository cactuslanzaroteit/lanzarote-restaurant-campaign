const https = require('https');

const NOTION_TOKEN = 'YOUR_NOTION_TOKEN';
const DATABASE_ID = '33aa0ece-bc23-8183-8f76-e4201a98c06e';

const options = {
  hostname: 'api.notion.com',
  path: `/v1/databases/${DATABASE_ID}`,
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${NOTION_TOKEN}`,
    'Notion-Version': '2022-06-28'
  }
};

const req = https.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    const db = JSON.parse(body);
    console.log('Database Properties:');
    console.log('===================\n');
    
    for (const [key, prop] of Object.entries(db.properties)) {
      console.log(`• ${key} (${prop.type})`);
      if (prop.type === 'select' && prop.select?.options) {
        console.log(`  Options: ${prop.select.options.map(o => o.name).join(', ')}`);
      }
      if (prop.type === 'multi_select' && prop.multi_select?.options) {
        console.log(`  Options: ${prop.multi_select.options.map(o => o.name).join(', ')}`);
      }
    }
  });
});

req.on('error', (e) => console.error('Error:', e.message));
req.end();
