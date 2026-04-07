const fs = require('fs');

// Read enriched contacts
const enriched = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/enriched-contacts.json', 'utf8'));

console.log(`Enriched contacts: ${enriched.length}\n`);

// Show structure of first contact
console.log('First contact structure:');
console.log(JSON.stringify(enriched[0], null, 2));

// Check all fields
console.log('\n\nAll fields in enriched contacts:');
const allFields = new Set();
enriched.forEach(e => {
  Object.keys(e).forEach(key => allFields.add(key));
});
console.log([...allFields].join(', '));

// Try to match by email domain
const leads = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/qualified_leads.json', 'utf8'));

console.log('\n\nMatching by email domain...\n');

const matchedLeads = [];

leads.forEach(lead => {
  const leadDomain = new URL(lead.url).hostname.replace('www.', '');
  
  // Find enriched contact with matching email domain
  const match = enriched.find(e => {
    if (!e.emails || e.emails.length === 0) return false;
    return e.emails.some(email => {
      const emailDomain = email.split('@')[1];
      return emailDomain === leadDomain;
    });
  });
  
  if (match) {
    matchedLeads.push({
      ...lead,
      enrichedEmails: match.emails,
      enrichedPhones: match.phones || []
    });
  }
});

console.log(`Matched ${matchedLeads.length} leads by email domain:\n`);

matchedLeads.forEach((lead, i) => {
  console.log(`${i+1}. ${lead.name}`);
  console.log(`   Emails: ${lead.enrichedEmails.join(', ')}`);
  console.log('');
});

// Save matched results
fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/leads-with-emails-matched.json', JSON.stringify(matchedLeads, null, 2));
