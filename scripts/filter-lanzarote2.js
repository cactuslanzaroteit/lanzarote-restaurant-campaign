const fs = require('fs');

// Read the raw results
const results = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/restaurants-raw.json', 'utf8'));

// Filter for Lanzarote - more specific
const lanzaroteRestaurants = results.filter(place => {
  const addr = (place.address || '').toLowerCase();
  const title = (place.title || place.name || '').toLowerCase();
  const website = (place.website || '').toLowerCase();
  
  // Check for Lanzarote-specific locations
  const lanzaroteLocations = [
    'lanzarote', 'arrecife', 'playa blanca', 'costa teguise', 
    'puerto del carmen', 'haría', 'tinajo', 'yaiza', 'teguise',
    'san bartolomé', 'tías', 'tias', 'puerto calero', 'famara',
    'caleta de famosa', 'playa honda', 'playa de los pocillos'
  ];
  
  // Exclude Gran Canaria locations
  const excludeLocations = [
    'maspalomas', 'tirajana', 'gran canaria', 'palma', 'mallorca',
    'alicante', 'calp', 'tenerife', 'las palmas'
  ];
  
  const isInLanzarote = lanzaroteLocations.some(loc => addr.includes(loc));
  const isExcluded = excludeLocations.some(loc => addr.includes(loc));
  
  return isInLanzarote && !isExcluded;
});

console.log(`Found ${lanzaroteRestaurants.length} restaurants in Lanzarote:\n`);

lanzaroteRestaurants.forEach((place, i) => {
  console.log(`${i+1}. ${place.title || place.name}`);
  console.log(`   Address: ${place.address}`);
  console.log(`   Phone: ${place.phone || place.phoneNumber}`);
  console.log(`   Website: ${place.website || place.url}`);
  console.log(`   Rating: ${place.totalScore} (${place.reviewsCount} reviews)`);
  console.log('');
});

// Save filtered results
fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/lanzarote-only.json', JSON.stringify(lanzaroteRestaurants, null, 2));
console.log('Filtered results saved to lanzarote-only.json');
