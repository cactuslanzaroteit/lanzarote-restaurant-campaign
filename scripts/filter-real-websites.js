const fs = require('fs');

// Read summary
const summary = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/summary.json', 'utf8'));

// Filter out social media links
const realWebsites = summary.websitesToScreenshot.filter(r => {
  const url = r.website.toLowerCase();
  return !url.includes('facebook.com') && 
         !url.includes('instagram.com') && 
         !url.includes('google.com/maps') &&
         !url.includes('twitter.com') &&
         !url.includes('linkedin.com');
});

console.log(`Found ${realWebsites.length} real websites to screenshot\n`);

// Save filtered list
fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/websites-to-screenshot.json', JSON.stringify(realWebsites, null, 2));

// Show first 20
console.log('First 20 websites to screenshot:');
console.log('=================================\n');

realWebsites.slice(0, 20).forEach((r, i) => {
  console.log(`${i+1}. ${r.name} (⭐ ${r.rating})`);
  console.log(`   ${r.website}`);
  console.log('');
});
