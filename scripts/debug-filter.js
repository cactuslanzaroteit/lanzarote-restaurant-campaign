const fs = require('fs');

// Read the raw results
const results = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/restaurants-raw.json', 'utf8'));

// Check each address for Lanzarote clues
console.log('Checking addresses for Lanzarote clues...\n');

let count = 0;
results.forEach((place, i) => {
  const addr = (place.address || '').toLowerCase();
  
  // Check for Lanzarote postal codes (355xx)
  if (addr.match(/\b355\d{2}\b/)) {
    console.log(`Found postal code in: ${place.title || place.name}`);
    console.log(`   Address: ${place.address}`);
    console.log('');
    count++;
  }
});

console.log(`\nTotal with 355xx postal codes: ${count}`);

// Also check for specific Lanzarote towns
console.log('\nChecking for specific towns:');
const towns = ['el golfo', 'teguise', 'arrecife', 'playa blanca', 'costa teguise', 'puerto del carmen', 'haría', 'tinajo', 'yaiza', 'san bartolomé', 'tías', 'tias', 'puerto calero', 'matagorda', 'lanzarote'];

towns.forEach(town => {
  const matches = results.filter(p => {
    const addr = (p.address || '').toLowerCase();
    return addr.includes(town);
  });
  if (matches.length > 0) {
    console.log(`\n${town}: ${matches.length} matches`);
    matches.slice(0, 3).forEach(p => {
      console.log(`   - ${p.title || p.name}: ${p.address}`);
    });
  }
});
