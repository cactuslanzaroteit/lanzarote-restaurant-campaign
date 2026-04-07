const fs = require('fs');
const https = require('https');
const http = require('http');

// Read websites
const websites = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/websites-to-screenshot.json', 'utf8'));

console.log(`Analyzing ${websites.length} restaurant websites...\n`);

// Function to fetch website content
function fetchWebsite(url) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const timeout = 15000;
    
    const req = protocol.get(url, { timeout }, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          content: data,
          contentLength: data.length
        });
      });
    });
    
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });
    
    req.on('error', (err) => {
      reject(err);
    });
  });
}

// Analyze website content
function analyzeWebsite(content, url) {
  const analysis = {
    hasMetaViewport: false,
    hasMetaDescription: false,
    hasTitle: false,
    titleLength: 0,
    hasH1: false,
    h1Count: 0,
    hasImages: false,
    imageCount: 0,
    hasNav: false,
    hasFooter: false,
    hasForm: false,
    hasCTA: false,
    hasResponsiveCSS: false,
    hasBootstrap: false,
    hasTailwind: false,
    hasJQuery: false,
    hasModernFramework: false,
    wordCount: 0,
    linkCount: 0,
    scriptCount: 0,
    styleCount: 0,
    issues: []
  };
  
  const contentLower = content.toLowerCase();
  
  // Meta viewport (mobile responsive)
  if (contentLower.includes('viewport') && contentLower.includes('width=device-width')) {
    analysis.hasMetaViewport = true;
  } else {
    analysis.issues.push('No mobile viewport meta tag');
  }
  
  // Meta description
  if (contentLower.includes('meta') && contentLower.includes('description')) {
    analysis.hasMetaDescription = true;
  } else {
    analysis.issues.push('No meta description');
  }
  
  // Title tag
  const titleMatch = content.match(/<title[^>]*>([^<]*)<\/title>/i);
  if (titleMatch) {
    analysis.hasTitle = true;
    analysis.titleLength = titleMatch[1].length;
    if (analysis.titleLength < 30 || analysis.titleLength > 60) {
      analysis.issues.push(`Title length ${analysis.titleLength} (optimal: 30-60)`);
    }
  } else {
    analysis.issues.push('No title tag');
  }
  
  // H1 tag
  const h1Matches = content.match(/<h1[^>]*>/gi);
  if (h1Matches) {
    analysis.hasH1 = true;
    analysis.h1Count = h1Matches.length;
    if (analysis.h1Count > 1) {
      analysis.issues.push(`Multiple H1 tags (${analysis.h1Count})`);
    }
  } else {
    analysis.issues.push('No H1 tag');
  }
  
  // Images
  const imgMatches = content.match(/<img[^>]*>/gi);
  if (imgMatches) {
    analysis.hasImages = true;
    analysis.imageCount = imgMatches.length;
    // Check for alt tags
    const imgsWithoutAlt = imgMatches.filter(img => !img.includes('alt=')).length;
    if (imgsWithoutAlt > 0) {
      analysis.issues.push(`${imgsWithoutAlt} images without alt tags`);
    }
  }
  
  // Navigation
  if (contentLower.includes('<nav') || contentLower.includes('class="nav') || contentLower.includes('class="menu')) {
    analysis.hasNav = true;
  }
  
  // Footer
  if (contentLower.includes('<footer') || contentLower.includes('class="footer')) {
    analysis.hasFooter = true;
  }
  
  // Forms (contact, booking)
  if (contentLower.includes('<form')) {
    analysis.hasForm = true;
  }
  
  // CTA buttons
  if (contentLower.includes('btn') || contentLower.includes('button') || 
      contentLower.includes('cta') || contentLower.includes('reserv') ||
      contentLower.includes('book') || contentLower.includes('contact')) {
    analysis.hasCTA = true;
  } else {
    analysis.issues.push('No clear CTA detected');
  }
  
  // Responsive CSS
  if (contentLower.includes('@media') || contentLower.includes('responsive')) {
    analysis.hasResponsiveCSS = true;
  }
  
  // Frameworks
  if (contentLower.includes('bootstrap')) {
    analysis.hasBootstrap = true;
  }
  if (contentLower.includes('tailwind')) {
    analysis.hasTailwind = true;
  }
  if (contentLower.includes('jquery')) {
    analysis.hasJQuery = true;
  }
  if (contentLower.includes('react') || contentLower.includes('vue') || 
      contentLower.includes('angular') || contentLower.includes('next')) {
    analysis.hasModernFramework = true;
  }
  
  // Word count (rough estimate)
  const textContent = content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
  analysis.wordCount = textContent.split(' ').filter(w => w.length > 0).length;
  
  // Links
  const linkMatches = content.match(/<a[^>]*>/gi);
  analysis.linkCount = linkMatches ? linkMatches.length : 0;
  
  // Scripts
  const scriptMatches = content.match(/<script[^>]*>/gi);
  analysis.scriptCount = scriptMatches ? scriptMatches.length : 0;
  
  // Styles
  const styleMatches = content.match(/<style[^>]*>/gi);
  analysis.styleCount = styleMatches ? styleMatches.length : 0;
  
  return analysis;
}

// Score website based on analysis
function scoreWebsite(analysis, url) {
  let score = 100;
  
  // Deduct points for issues
  score -= analysis.issues.length * 5;
  
  // Mobile responsiveness
  if (!analysis.hasMetaViewport) score -= 20;
  if (!analysis.hasResponsiveCSS) score -= 10;
  
  // SEO
  if (!analysis.hasMetaDescription) score -= 10;
  if (!analysis.hasTitle) score -= 10;
  if (!analysis.hasH1) score -= 10;
  
  // Design quality indicators
  if (!analysis.hasNav) score -= 5;
  if (!analysis.hasFooter) score -= 5;
  if (!analysis.hasCTA) score -= 15;
  
  // Modern vs outdated
  if (analysis.hasJQuery && !analysis.hasModernFramework) score -= 10;
  if (analysis.hasBootstrap && !analysis.hasModernFramework) score -= 5;
  if (analysis.hasTailwind) score += 10;
  if (analysis.hasModernFramework) score += 10;
  
  // Content quality
  if (analysis.wordCount < 100) score -= 10;
  if (analysis.wordCount > 2000) score -= 5;
  
  // Images without alt tags
  if (analysis.imageCount > 0) {
    const imgsWithoutAlt = analysis.imageCount - (analysis.hasImages ? 0 : 0);
    // Rough estimate
  }
  
  // Ensure score is between 0-100
  return Math.max(0, Math.min(100, score));
}

// Main function
async function main() {
  const results = [];
  
  for (let i = 0; i < websites.length; i++) {
    const site = websites[i];
    console.log(`\n${i+1}. ${site.name}`);
    console.log(`   URL: ${site.website}`);
    
    try {
      const websiteData = await fetchWebsite(site.website);
      const analysis = analyzeWebsite(websiteData.content, site.website);
      const score = scoreWebsite(analysis, site.website);
      
      results.push({
        name: site.name,
        url: site.website,
        rating: site.rating,
        score: score,
        analysis: analysis,
        issues: analysis.issues
      });
      
      console.log(`   Score: ${score}/100`);
      console.log(`   Issues: ${analysis.issues.length}`);
      if (analysis.issues.length > 0) {
        analysis.issues.slice(0, 3).forEach(issue => {
          console.log(`     - ${issue}`);
        });
      }
      
    } catch (error) {
      console.log(`   Error: ${error.message}`);
      results.push({
        name: site.name,
        url: site.website,
        rating: site.rating,
        score: 0,
        analysis: null,
        issues: [`Failed to fetch: ${error.message}`]
      });
    }
    
    // Wait 1 second between requests
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  // Sort by score (lowest first - most need redesign)
  results.sort((a, b) => a.score - b.score);
  
  // Save results
  fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/website-rankings.json', JSON.stringify(results, null, 2));
  
  // Filter qualified leads (score < 70)
  const qualifiedLeads = results.filter(r => r.score < 70);
  
  console.log('\n\n📊 ANALYSIS COMPLETE');
  console.log('===================\n');
  console.log(`Total websites analyzed: ${results.length}`);
  console.log(`Qualified leads (score < 70): ${qualifiedLeads.length}`);
  console.log(`\n🔥 TOP 20 WEBSITES NEEDING REDESIGN:`);
  console.log('=====================================\n');
  
  qualifiedLeads.slice(0, 20).forEach((site, i) => {
    console.log(`${i+1}. ${site.name} (Score: ${site.score}/100)`);
    console.log(`   Rating: ⭐ ${site.rating}`);
    console.log(`   URL: ${site.url}`);
    if (site.issues.length > 0) {
      console.log(`   Issues: ${site.issues.slice(0, 3).join(', ')}`);
    }
    console.log('');
  });
  
  // Save qualified leads
  fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/qualified_leads.json', JSON.stringify(qualifiedLeads, null, 2));
  console.log(`\n✅ Saved ${qualifiedLeads.length} qualified leads to qualified_leads.json`);
}

main().catch(console.error);
