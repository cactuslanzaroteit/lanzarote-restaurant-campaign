const fs = require('fs');

// Read raw scraped data
const restaurants = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/lanzarote-restaurants-final.json', 'utf8'));

console.log('Checking what contact info we have from Google Maps scrape...\n');

// Check first few entries for contact details
restaurants.slice(0, 10).forEach((r, i) => {
  console.log(`${i+1}. ${r.title || r.name}`);
  console.log(`   Phone: ${r.phone || r.phoneNumber || 'N/A'}`);
  console.log(`   Website: ${r.website || 'N/A'}`);
  console.log(`   Email: ${r.email || 'N/A'}`);
  console.log(`   Owner: ${r.owner || 'N/A'}`);
  console.log(`   Contact: ${r.contactName || 'N/A'}`);
  console.log(`   Category: ${r.categoryName || 'N/A'}`);
  console.log(`   Total Score: ${r.totalScore}`);
  console.log('');
});

// Check all fields available
console.log('\nAvailable fields in scraped data:');
const sample = restaurants[0];
Object.keys(sample).forEach(key => {
  console.log(`   - ${key}: ${typeof sample[key]} ${sample[key] ? '(has value)' : '(empty)'}`);
});

// Count how many have emails
const withEmail = restaurants.filter(r => r.email).length;
console.log(`\n📊 Stats:`);
console.log(`   Total restaurants: ${restaurants.length}`);
console.log(`   With email: ${withEmail}`);
console.log(`   With phone: ${restaurants.filter(r => r.phone || r.phoneNumber).length}`);
console.log(`   With website: ${restaurants.filter(r => r.website).length}`);
