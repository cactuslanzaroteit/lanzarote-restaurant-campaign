const fs = require('fs');
const https = require('https');

// Read the filtered restaurant data
const restaurants = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/lanzarote-restaurants-final.json', 'utf8'));

// Filter restaurants with valid websites
const restaurantsWithWebsites = restaurants.filter(r => {
  const website = r.website || '';
  return website.startsWith('http') && !website.includes('google.com/maps');
});

console.log(`Found ${restaurantsWithWebsites.length} restaurants with valid websites\n`);

// Create a summary file
const summary = {
  totalRestaurants: restaurants.length,
  withWebsites: restaurantsWithWebsites.length,
  withoutWebsites: restaurants.length - restaurantsWithWebsites.length,
  topRated: restaurants.slice(0, 20).map(r => ({
    name: r.title || r.name,
    rating: r.totalScore,
    reviews: r.reviewsCount,
    website: r.website
  })),
  websitesToScreenshot: restaurantsWithWebsites.map(r => ({
    name: r.title || r.name,
    website: r.website,
    rating: r.totalScore
  }))
};

fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/summary.json', JSON.stringify(summary, null, 2));

console.log('Summary saved to summary.json\n');
console.log('Top 20 restaurants by rating:');
console.log('=============================\n');

restaurants.slice(0, 20).forEach((r, i) => {
  console.log(`${i+1}. ${r.title || r.name} (⭐ ${r.totalScore}, ${r.reviewsCount} reviews)`);
  console.log(`   Website: ${r.website || 'N/A'}`);
  console.log('');
});
