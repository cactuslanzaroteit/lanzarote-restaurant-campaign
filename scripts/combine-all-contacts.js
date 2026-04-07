const fs = require('fs');

// Read all sources
const websiteContacts = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/contact-info.json', 'utf8'));
const enrichedContacts = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/enriched-contacts.json', 'utf8'));
const leads = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/qualified_leads.json', 'utf8'));

console.log(`Combining all email sources...\n`);

// Create combined contact list
const combinedContacts = leads.map(lead => {
  const leadDomain = new URL(lead.url).hostname.replace('www.', '');
  
  // Get emails from website scraping
  const websiteContact = websiteContacts.find(w => w.url === lead.url);
  const websiteEmails = websiteContact ? websiteContact.emails : [];
  const websiteSuggested = websiteContact ? websiteContact.suggestedEmails : [];
  
  // Get emails from enrichment
  const enrichedContact = enrichedContacts.find(e => {
    if (!e.emails || e.emails.length === 0) return false;
    return e.emails.some(email => {
      const emailDomain = email.split('@')[1];
      return emailDomain === leadDomain;
    });
  });
  const enrichedEmails = enrichedContact ? enrichedContact.emails : [];
  
  // Also check for gmail/yahoo emails that might match restaurant name
  const enrichedByName = enrichedContacts.find(e => {
    if (!e.emails || e.emails.length === 0) return false;
    const leadNameLower = lead.name.toLowerCase().replace(/[^a-z]/g, '');
    return e.emails.some(email => {
      const emailLocal = email.split('@')[0].toLowerCase().replace(/[^a-z]/g, '');
      return emailLocal.includes(leadNameLower) || leadNameLower.includes(emailLocal);
    });
  });
  const nameMatchedEmails = enrichedByName ? enrichedByName.emails : [];
  
  // Combine all emails
  const allEmails = [...new Set([
    ...websiteEmails,
    ...enrichedEmails,
    ...nameMatchedEmails
  ])];
  
  // Get phones
  const enrichedPhones = enrichedContact ? enrichedContact.phones || [] : [];
  
  // Get social media
  const enrichedSocials = enrichedContact ? {
    instagram: enrichedContact.instagrams || [],
    facebook: enrichedContact.facebooks || [],
    linkedin: enrichedContact.linkedIns || []
  } : { instagram: [], facebook: [], linkedin: [] };
  
  return {
    name: lead.name,
    url: lead.url,
    rating: lead.rating,
    score: lead.score,
    emails: allEmails,
    suggestedEmails: websiteSuggested.slice(0, 3),
    phones: enrichedPhones,
    socials: enrichedSocials,
    hasRealEmail: allEmails.length > 0
  };
});

// Save combined contacts
fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/combined-contacts.json', JSON.stringify(combinedContacts, null, 2));

// Show results
const withRealEmails = combinedContacts.filter(c => c.hasRealEmail);
console.log(`✅ Combined contacts with real emails: ${withRealEmails.length}\n`);

withRealEmails.forEach((contact, i) => {
  console.log(`${i+1}. ${contact.name}`);
  console.log(`   Rating: ⭐ ${contact.rating}`);
  console.log(`   Score: ${contact.score}/100`);
  console.log(`   Emails: ${contact.emails.join(', ')}`);
  if (contact.phones.length > 0) {
    console.log(`   Phones: ${contact.phones.join(', ')}`);
  }
  if (contact.socials.instagram.length > 0) {
    console.log(`   Instagram: ${contact.socials.instagram.join(', ')}`);
  }
  console.log('');
});

// Show those with suggested emails only
const withSuggestedOnly = combinedContacts.filter(c => !c.hasRealEmail && c.suggestedEmails.length > 0);
console.log(`\n💡 Contacts with suggested emails only: ${withSuggestedOnly.length}\n`);

withSuggestedOnly.slice(0, 10).forEach((contact, i) => {
  console.log(`${i+1}. ${contact.name}`);
  console.log(`   Try: ${contact.suggestedEmails.join(', ')}`);
  console.log('');
});

console.log(`\n📊 FINAL SUMMARY:`);
console.log(`   Total leads: ${combinedContacts.length}`);
console.log(`   With real emails: ${withRealEmails.length}`);
console.log(`   With suggested emails: ${withSuggestedOnly.length}`);
console.log(`   No emails at all: ${combinedContacts.length - withRealEmails.length - withSuggestedOnly.length}`);
