const fs = require('fs');

// Read raw scraped data
const restaurants = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/lanzarote-restaurants-final.json', 'utf8'));

console.log('Checking enrichment and additional data...\n');

// Check first few for enrichment data
restaurants.slice(0, 5).forEach((r, i) => {
  console.log(`${i+1}. ${r.title || r.name}`);
  
  // Check leadsEnrichment
  if (r.leadsEnrichment) {
    console.log(`   leadsEnrichment:`, JSON.stringify(r.leadsEnrichment, null, 2));
  }
  
  // Check additionalInfo
  if (r.additionalInfo) {
    console.log(`   additionalInfo keys:`, Object.keys(r.additionalInfo));
    if (r.additionalInfo.owner) {
      console.log(`   Owner: ${r.additionalInfo.owner}`);
    }
    if (r.additionalInfo.contact) {
      console.log(`   Contact: ${r.additionalInfo.contact}`);
    }
  }
  
  // Check restaurantData
  if (r.restaurantData) {
    console.log(`   restaurantData keys:`, Object.keys(r.restaurantData));
  }
  
  console.log('');
});

// Check if any have owner info
const withOwner = restaurants.filter(r => 
  r.owner || 
  (r.additionalInfo && r.additionalInfo.owner) ||
  (r.leadsEnrichment && r.leadsEnrichment.owner)
);

console.log(`\n📊 Restaurants with owner info: ${withOwner.length}`);

// Check for emails in any field
const withEmail = restaurants.filter(r => {
  const str = JSON.stringify(r);
  return str.includes('@') && str.includes('.com');
});

console.log(`📊 Restaurants with potential email: ${withEmail.length}`);
