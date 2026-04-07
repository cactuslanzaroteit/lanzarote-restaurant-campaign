const fs = require('fs');

// Read the raw results
const results = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/restaurants-raw.json', 'utf8'));

// Filter for Lanzarote - based on postal codes
const lanzaroteRestaurants = results.filter(place => {
  const addr = (place.address || '');
  
  // Match Lanzarote postal codes (35500-35580)
  const postalCodeMatch = addr.match(/\b(355\d{2})\b/);
  
  if (postalCodeMatch) {
    const postalCode = parseInt(postalCodeMatch[1]);
    // Check if it's in Lanzarote range (35500-35580)
    if (postalCode >= 35500 && postalCode <= 35580) {
      // Exclude if it's from San Bartolomé de Tirajana (Gran Canaria)
      if (addr.includes('de Tirajana') || addr.includes('Maspalomas')) {
        return false;
      }
      return true;
    }
  }
  
  return false;
});

console.log(`Found ${lanzaroteRestaurants.length} restaurants in Lanzarote:\n`);

// Sort by rating (highest first)
lanzaroteRestaurants.sort((a, b) => (b.totalScore || 0) - (a.totalScore || 0));

lanzaroteRestaurants.forEach((place, i) => {
  console.log(`${i+1}. ${place.title || place.name}`);
  console.log(`   Address: ${place.address}`);
  console.log(`   Phone: ${place.phone || place.phoneNumber}`);
  console.log(`   Website: ${place.website || place.url}`);
  console.log(`   Rating: ${place.totalScore} (${place.reviewsCount} reviews)`);
  console.log('');
});

// Save filtered results
fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/lanzarote-restaurants-final.json', JSON.stringify(lanzaroteRestaurants, null, 2));
console.log('Filtered results saved to lanzarote-restaurants-final.json');
