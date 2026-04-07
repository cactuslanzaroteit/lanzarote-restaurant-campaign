const fs = require('fs');

// Read enriched contacts
const enriched = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/enriched-contacts.json', 'utf8'));

console.log(`Enriched contacts: ${enriched.length}\n`);

// Show first 10 with their URLs and emails
enriched.slice(0, 20).forEach((e, i) => {
  console.log(`${i+1}. URL: ${e.url || 'N/A'}`);
  console.log(`   Emails: ${e.emails ? e.emails.join(', ') : 'None'}`);
  console.log(`   Phones: ${e.phones ? e.phones.join(', ') : 'None'}`);
  console.log('');
});
