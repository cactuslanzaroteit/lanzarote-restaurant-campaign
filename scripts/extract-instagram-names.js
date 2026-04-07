const fs = require('fs');

// Read Instagram profiles
const profiles = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/instagram-profiles.json', 'utf8'));

console.log(`Processing ${profiles.length} Instagram profiles...\n`);

// Extract useful info
const extractedInfo = profiles.map(profile => {
  const username = profile.username || '';
  const fullName = profile.fullName || '';
  const biography = profile.biography || '';
  
  // Try to extract names from bio
  const names = [];
  
  // Look for owner/chef patterns in bio
  const namePatterns = [
    /(?:owner|chef|proprietor|fundador|fundadora|director|manager|created by|created por|by|por)[:\s]+([A-Z][a-z]+ [A-Z][a-z]+)/gi,
    /(?:meet|conoce a)[:\s]+([A-Z][a-z]+ [A-Z][a-z]+)/gi,
    /(?:👨‍🍳|👨‍🍳|🍳|👩‍🍳)\s*([A-Z][a-z]+ [A-Z][a-z]+)/gi
  ];
  
  namePatterns.forEach(pattern => {
    const matches = biography.match(pattern);
    if (matches) {
      matches.forEach(match => {
        const nameMatch = match.match(/([A-Z][a-z]+ [A-Z][a-z]+)/);
        if (nameMatch) {
          names.push(nameMatch[1]);
        }
      });
    }
  });
  
  // Also check if fullName looks like a person's name (not business name)
  const isPersonName = fullName && 
    !fullName.includes('Restaurant') && 
    !fullName.includes('Restaurante') && 
    !fullName.includes('Hotel') && 
    !fullName.includes('Bar') && 
    !fullName.includes('Café') && 
    !fullName.includes('Club') && 
    !fullName.includes('Group') &&
    fullName.includes(' ') && 
    fullName.split(' ').length === 2;
  
  if (isPersonName) {
    names.push(fullName);
  }
  
  return {
    username,
    fullName,
    biography: biography.substring(0, 200),
    extractedNames: [...new Set(names)],
    url: `https://www.instagram.com/${username}`
  };
});

// Save extracted info
fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/instagram-names.json', JSON.stringify(extractedInfo, null, 2));

// Show profiles with names
const withNames = extractedInfo.filter(p => p.extractedNames.length > 0);

console.log(`✅ Found ${withNames.length} profiles with potential names:\n`);

withNames.forEach((profile, i) => {
  console.log(`${i+1}. @${profile.username}`);
  console.log(`   Full Name: ${profile.fullName}`);
  console.log(`   Extracted Names: ${profile.extractedNames.join(', ')}`);
  console.log(`   Bio: ${profile.biography.substring(0, 100)}...`);
  console.log('');
});

// Show all profiles for manual review
console.log('\n📋 ALL PROFILES FOR REVIEW:');
console.log('============================\n');

extractedInfo.forEach((profile, i) => {
  console.log(`${i+1}. @${profile.username}`);
  console.log(`   Full Name: ${profile.fullName || 'N/A'}`);
  console.log(`   Bio: ${profile.biography.substring(0, 150)}...`);
  console.log('');
});
