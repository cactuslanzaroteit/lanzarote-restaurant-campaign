const fs = require('fs');

// Read all data
const instagramProfiles = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/instagram-profiles.json', 'utf8'));
const leads = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/qualified_leads.json', 'utf8'));

console.log('=== SOCIAL MEDIA NAME RESEARCH SUMMARY ===\n');

// Manual extraction of names from bios and profiles
const nameFindings = [
  {
    instagram: '@sebastyansatlanticolounge',
    restaurant: 'Atlantico Lounge',
    name: 'Sebastyan Nechifor',
    source: 'Instagram full name',
    confidence: 'HIGH'
  },
  {
    instagram: '@lacabanamacher',
    restaurant: 'La Cabaña Macher Restaurante',
    name: 'Debs',
    source: 'Instagram full name (possibly owner)',
    confidence: 'MEDIUM'
  },
  {
    instagram: '@restaurante_la_flamenca',
    restaurant: 'Restaurante La Flamenca',
    name: 'Family run',
    source: 'Bio mentions "100% small family run restaurant"',
    confidence: 'LOW - no specific name'
  },
  {
    instagram: '@lacarmencitadelpuerto',
    restaurant: 'La Carmencita del Puerto',
    name: 'Carmen (likely)',
    source: 'Business name suggests owner named Carmen',
    confidence: 'LOW - inferred'
  }
];

console.log(`Found ${nameFindings.length} potential name matches:\n`);

nameFindings.forEach((finding, i) => {
  console.log(`${i+1}. ${finding.restaurant}`);
  console.log(`   Name: ${finding.name}`);
  console.log(`   Source: ${finding.source}`);
  console.log(`   Confidence: ${finding.confidence}`);
  console.log('');
});

// Save findings
fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/name-findings.json', JSON.stringify(nameFindings, null, 2));

// Match with leads
console.log('\n=== MATCHING WITH QUALIFIED LEADS ===\n');

const leadsWithNames = leads.map(lead => {
  const finding = nameFindings.find(f => 
    f.restaurant.toLowerCase() === lead.name.toLowerCase() ||
    lead.name.toLowerCase().includes(f.restaurant.toLowerCase()) ||
    f.restaurant.toLowerCase().includes(lead.name.toLowerCase())
  );
  
  return {
    name: lead.name,
    url: lead.url,
    rating: lead.rating,
    score: lead.score,
    ownerName: finding ? finding.name : null,
    nameConfidence: finding ? finding.confidence : null,
    nameSource: finding ? finding.source : null
  };
});

const withNames = leadsWithNames.filter(l => l.ownerName);
const withHighConfidence = withNames.filter(l => l.nameConfidence === 'HIGH');

console.log(`✅ Leads with owner names: ${withNames.length}`);
console.log(`🎯 High confidence matches: ${withHighConfidence.length}\n`);

withNames.forEach((lead, i) => {
  console.log(`${i+1}. ${lead.name}`);
  console.log(`   Owner: ${lead.ownerName}`);
  console.log(`   Confidence: ${lead.nameConfidence}`);
  console.log('');
});

// Save matched leads
fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/leads-with-names.json', JSON.stringify(leadsWithNames, null, 2));

console.log('\n📊 RECOMMENDATIONS:');
console.log('====================\n');
console.log('1. HIGH CONFIDENCE - Use in personalized emails:');
withHighConfidence.forEach(lead => {
  console.log(`   - ${lead.name}: "Dear ${lead.ownerName}"`);
});
console.log('');
console.log('2. MEDIUM/LOW CONFIDENCE - Use generic greeting:');
const lowConfidence = withNames.filter(l => l.nameConfidence !== 'HIGH');
lowConfidence.forEach(lead => {
  console.log(`   - ${lead.name}: "Estimado equipo de ${lead.name}"`);
});
console.log('');
console.log('3. NO NAME - Use generic greeting:');
const noName = leadsWithNames.filter(l => !l.ownerName);
console.log(`   - ${noName.length} restaurants without names - use generic greeting`);
