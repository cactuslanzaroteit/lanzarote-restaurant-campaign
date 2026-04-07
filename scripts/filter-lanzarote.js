const fs = require('fs');

// Read the raw results
const results = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/restaurants-raw.json', 'utf8'));

// Filter for Lanzarote
const lanzaroteRestaurants = results.filter(place => {
  const addr = (place.address || '').toLowerCase();
  const title = (place.title || place.name || '').toLowerCase();
  return addr.includes('lanzarote') || 
         addr.includes('35500') || 
         addr.includes('arrecife') ||
         addr.includes('playa blanca') ||
         addr.includes('costa teguise') ||
         addr.includes('puerto del carmen') ||
         addr.includes('haría') ||
         addr.includes('tinajo') ||
         addr.includes('yaiza') ||
         addr.includes('teguise') ||
         addr.includes('san bartolomé') ||
         addr.includes('tías') ||
         addr.includes('tias');
});

console.log(`Found ${lanzaroteRestaurants.length} restaurants in Lanzarote out of ${results.length} total:\n`);

lanzaroteRestaurants.forEach((place, i) => {
  console.log(`${i+1}. ${place.title || place.name}`);
  console.log(`   Address: ${place.address}`);
  console.log(`   Phone: ${place.phone || place.phoneNumber}`);
  console.log(`   Website: ${place.website || place.url}`);
  console.log(`   Rating: ${place.totalScore} (${place.reviewsCount} reviews)`);
  console.log('');
});

// Save filtered results
fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/lanzarote-restaurants.json', JSON.stringify(lanzaroteRestaurants, null, 2));
console.log('Filtered results saved to lanzarote-restaurants.json');
