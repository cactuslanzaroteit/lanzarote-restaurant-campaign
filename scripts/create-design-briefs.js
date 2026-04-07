const fs = require('fs');

// Read qualified leads
const leads = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/qualified_leads.json', 'utf8'));

// Take top 10 worst (score 0)
const topLeads = leads.filter(l => l.score === 0).slice(0, 10);

console.log(`Creating redesign briefs for ${topLeads.length} restaurants...\n`);

// Design briefs
const designBriefs = topLeads.map(lead => {
  const domain = new URL(lead.url).hostname.replace('www.', '');
  
  // Determine cuisine type from name
  let cuisineType = 'Restaurant';
  const nameLower = lead.name.toLowerCase();
  if (nameLower.includes('tapas') || nameLower.includes('bar')) cuisineType = 'Tapas Bar';
  else if (nameLower.includes('seafood') || nameLower.includes('marisc')) cuisineType = 'Seafood Restaurant';
  else if (nameLower.includes('indian') || nameLower.includes('mumbai') || nameLower.includes('delhi') || nameLower.includes('pride of india')) cuisineType = 'Indian Restaurant';
  else if (nameLower.includes('bistro') || nameLower.includes('gourmet')) cuisineType = 'Bistro';
  else if (nameLower.includes('italian') || nameLower.includes('pizza')) cuisineType = 'Italian Restaurant';
  else if (nameLower.includes('sushi') || nameLower.includes('japanese')) cuisineType = 'Japanese Restaurant';
  else if (nameLower.includes('café') || nameLower.includes('cafe')) cuisineType = 'Café';
  
  // Create design brief
  return {
    name: lead.name,
    url: lead.url,
    domain: domain,
    cuisineType: cuisineType,
    rating: lead.rating,
    issues: lead.issues || [],
    brief: {
      // Current problems
      currentIssues: [
        'No mobile responsiveness',
        'No meta description (terrible for SEO)',
        'No clear call-to-action',
        'Outdated design (looks like 2005)'
      ],
      
      // Design goals
      designGoals: [
        'Modern, mobile-first responsive design',
        'Clear hero section with reservation CTA',
        'Beautiful food photography showcase',
        'Easy-to-find contact info & location',
        'Online reservation integration',
        'Social media integration',
        'SEO optimized structure'
      ],
      
      // Color palette suggestions
      colorPalette: {
        primary: '#1a1a1a', // Dark elegant
        secondary: '#c9a959', // Gold accent
        background: '#fafafa', // Clean white
        text: '#333333'
      },
      
      // Typography
      typography: {
        headings: 'Playfair Display',
        body: 'Inter'
      },
      
      // Key sections
      sections: [
        'Hero with full-width food image + reservation button',
        'About section with chef story',
        'Menu highlights with prices',
        'Photo gallery',
        'Customer reviews',
        'Location map + contact info',
        'Footer with social links'
      ],
      
      // Prompt for image generation
      imagePrompt: `Modern luxury restaurant website redesign for "${lead.name}" (${cuisineType}) in Lanzarote. Clean minimalist design with hero section featuring beautiful food photography, elegant typography (Playfair Display headings), gold accent colors on dark background, mobile-responsive layout, clear reservation CTA button, photo gallery section, customer reviews section, location map. Ultra modern web design, UI/UX best practices, high conversion layout. No text overlays.`
    }
  };
});

// Save briefs
fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/redesign-briefs.json', JSON.stringify(designBriefs, null, 2));

// Print briefs
designBriefs.forEach((brief, i) => {
  console.log(`${'='.repeat(60)}`);
  console.log(`${i+1}. ${brief.name}`);
  console.log(`${'='.repeat(60)}`);
  console.log(`URL: ${brief.url}`);
  console.log(`Type: ${brief.cuisineType}`);
  console.log(`Rating: ⭐ ${brief.rating}`);
  console.log('');
  console.log('CURRENT ISSUES:');
  brief.brief.currentIssues.forEach(issue => console.log(`  ❌ ${issue}`));
  console.log('');
  console.log('DESIGN GOALS:');
  brief.brief.designGoals.forEach(goal => console.log(`  ✅ ${goal}`));
  console.log('');
  console.log('SECTIONS:');
  brief.brief.sections.forEach((section, j) => console.log(`  ${j+1}. ${section}`));
  console.log('');
});

console.log(`\n✅ Design briefs saved to redesign-briefs.json`);
console.log(`\nReady to generate mockups!`);
