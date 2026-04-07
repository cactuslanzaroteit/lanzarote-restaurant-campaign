const fs = require('fs');

// Read enriched contacts
const enriched = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/enriched-contacts.json', 'utf8'));

// Read original leads
const leads = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/qualified_leads.json', 'utf8'));

console.log(`Matching ${enriched.length} enriched contacts to ${leads.length} leads...\n`);

// Match by URL domain
const matchedLeads = leads.map(lead => {
  const leadDomain = new URL(lead.url).hostname.replace('www.', '');
  
  // Find matching enriched contact
  const enrichedMatch = enriched.find(e => {
    if (!e.url) return false;
    try {
      const enrichedDomain = new URL(e.url).hostname.replace('www.', '');
      return enrichedDomain === leadDomain;
    } catch {
      return false;
    }
  });
  
  if (enrichedMatch && enrichedMatch.emails && enrichedMatch.emails.length > 0) {
    return {
      ...lead,
      enrichedEmails: enrichedMatch.emails,
      hasEmail: true
    };
  }
  
  return {
    ...lead,
    enrichedEmails: [],
    hasEmail: false
  };
});

// Save matched results
fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/leads-with-emails.json', JSON.stringify(matchedLeads, null, 2));

// Show results
const withEmails = matchedLeads.filter(l => l.hasEmail);
console.log(`✅ Found emails for ${withEmails.length} leads:\n`);

withEmails.forEach((lead, i) => {
  console.log(`${i+1}. ${lead.name}`);
  console.log(`   Rating: ⭐ ${lead.rating}`);
  console.log(`   Score: ${lead.score}/100`);
  console.log(`   Emails: ${lead.enrichedEmails.join(', ')}`);
  console.log('');
});

console.log(`\n📊 Summary:`);
console.log(`   Total leads: ${matchedLeads.length}`);
console.log(`   With emails: ${withEmails.length}`);
console.log(`   Without emails: ${matchedLeads.length - withEmails.length}`);
