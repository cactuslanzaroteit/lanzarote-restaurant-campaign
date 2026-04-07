const fs = require('fs');

// Read enriched contacts with social media
const enriched = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/enriched-contacts.json', 'utf8'));
const leads = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/qualified_leads.json', 'utf8'));

console.log('Checking social media profiles from enrichment data...\n');

// Extract social media links
const socialProfiles = [];

enriched.forEach(e => {
  // Instagram
  if (e.instagrams && e.instagrams.length > 0) {
    e.instagrams.forEach(ig => {
      socialProfiles.push({
        type: 'instagram',
        url: ig,
        domain: e.domain
      });
    });
  }
  
  // Facebook
  if (e.facebooks && e.facebooks.length > 0) {
    e.facebooks.forEach(fb => {
      socialProfiles.push({
        type: 'facebook',
        url: fb,
        domain: e.domain
      });
    });
  }
});

console.log(`Found ${socialProfiles.length} social media profiles:\n`);

socialProfiles.forEach((profile, i) => {
  console.log(`${i+1}. ${profile.type}: ${profile.url}`);
  console.log(`   Domain: ${profile.domain}`);
  console.log('');
});

// Save social profiles
fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/social-profiles.json', JSON.stringify(socialProfiles, null, 2));

// Match with leads
console.log('\nMatching social profiles with leads...\n');

const leadsWithSocial = leads.map(lead => {
  const leadDomain = new URL(lead.url).hostname.replace('www.', '');
  
  const matchingProfiles = socialProfiles.filter(p => {
    return p.domain === leadDomain || 
           p.url.toLowerCase().includes(leadDomain.replace(/\.[^.]+$/, ''));
  });
  
  return {
    name: lead.name,
    url: lead.url,
    rating: lead.rating,
    score: lead.score,
    socialProfiles: matchingProfiles
  };
});

const withSocial = leadsWithSocial.filter(l => l.socialProfiles.length > 0);

console.log(`✅ ${withSocial.length} leads with social media profiles:\n`);

withSocial.forEach((lead, i) => {
  console.log(`${i+1}. ${lead.name}`);
  lead.socialProfiles.forEach(p => {
    console.log(`   ${p.type}: ${p.url}`);
  });
  console.log('');
});

fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/leads-with-social.json', JSON.stringify(leadsWithSocial, null, 2));
