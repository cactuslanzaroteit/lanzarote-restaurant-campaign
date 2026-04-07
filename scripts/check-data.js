const fs = require('fs');

// Read the raw results
const results = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/restaurants-raw.json', 'utf8'));

// Show unique addresses to understand what we have
const addresses = [...new Set(results.map(p => p.address))].sort();

console.log(`Found ${addresses.length} unique addresses out of ${results.length} results:\n`);

addresses.forEach((addr, i) => {
  console.log(`${i+1}. ${addr}`);
});

// Also check first few results
console.log('\n\nFirst 5 results:');
results.slice(0, 5).forEach((place, i) => {
  console.log(`${i+1}. ${place.title || place.name}`);
  console.log(`   Address: ${place.address}`);
  console.log('');
});
