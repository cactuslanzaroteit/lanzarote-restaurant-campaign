const fs = require('fs');

// Read the raw results
const results = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/restaurants-raw.json', 'utf8'));

// Filter for Lanzarote - based on postal codes and specific locations
const lanzaroteRestaurants = results.filter(place => {
  const addr = (place.address || '').toLowerCase();
  
  // Lanzarote postal codes (35500-35580 range, but excluding some Gran Canaria ones)
  const lanzarotePostalCodes = [
    '35500', '35501', '35502', '35503', '35504', '35505', '35506', '35507', '35508', '35509',
    '35510', '35511', '35512', '35513', '35514', '35515', '35516', '35517', '35518', '35519',
    '35520', '35521', '35522', '35523', '35524', '35525', '35526', '35527', '35528', '35529',
    '35530', '35531', '35532', '35533', '35534', '35535', '35536', '35537', '35538', '35539',
    '35540', '35541', '35542', '35543', '35544', '35545', '35546', '35547', '35548', '35549',
    '35550', '35551', '35552', '35553', '35554', '35555', '35556', '35557', '35558', '35559',
    '35560', '35561', '35562', '35563', '35564', '35565', '35566', '35567', '35568', '35569',
    '35570', '35571', '35572', '35573', '35574', '35575', '35576', '35577', '35578', '35579',
    '35580'
  ];
  
  // Check if address contains a Lanzarote postal code
  const hasLanzarotePostalCode = lanzarotePostalCodes.some(code => addr.includes(code));
  
  // Check for specific Lanzarote locations
  const lanzaroteLocations = [
    'arrecife', 'playa blanca', 'costa teguise', 'puerto del carmen', 
    'haría', 'tinajo', 'yaiza', 'teguise', 'san bartolomé', 'tías', 'tias',
    'el golfo', 'puerto calero', 'matagorda', 'lanzarote'
  ];
  
  const hasLanzaroteLocation = lanzaroteLocations.some(loc => addr.includes(loc));
  
  // Exclude Gran Canaria locations (35100 range and specific places)
  const excludeLocations = [
    '35100', 'maspalomas', 'tirajana', 'gran canaria', 'palma', 'mallorca',
    'alicante', 'calp', 'tenerife', 'las palmas de gran canaria'
  ];
  
  const isExcluded = excludeLocations.some(loc => addr.includes(loc));
  
  return (hasLanzarotePostalCode || hasLanzaroteLocation) && !isExcluded;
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
fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/lanzarote-final.json', JSON.stringify(lanzaroteRestaurants, null, 2));
console.log('Filtered results saved to lanzarote-final.json');
