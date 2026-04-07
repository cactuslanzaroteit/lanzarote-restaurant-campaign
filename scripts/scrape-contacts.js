const fs = require('fs');
const https = require('https');
const http = require('http');

// Read qualified leads
const leads = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/qualified_leads.json', 'utf8'));

console.log(`Scraping ${leads.length} restaurant websites for contact info...\n`);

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
          content: data,
          finalUrl: res.headers.location || url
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

// Extract emails from content
function extractEmails(content) {
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const emails = content.match(emailRegex) || [];
  
  // Filter out common non-personal emails
  const filtered = emails.filter(email => {
    const lower = email.toLowerCase();
    return !lower.includes('example@') &&
           !lower.includes('test@') &&
           !lower.includes('noreply@') &&
           !lower.includes('no-reply@') &&
           !lower.includes('mailer@') &&
           !lower.includes('wordpress@') &&
           !lower.includes('admin@localhost') &&
           !lower.includes('email@email');
  });
  
  return [...new Set(filtered)]; // Remove duplicates
}

// Extract names from content (look for owner/manager patterns)
function extractNames(content) {
  const names = [];
  
  // Common patterns for owner/chef names
  const patterns = [
    /(?:owner|chef|proprietor|fundador|fundadora|director|manager)[:\s]+([A-Z][a-z]+ [A-Z][a-z]+)/gi,
    /(?:by|por|created by|created por)[:\s]+([A-Z][a-z]+ [A-Z][a-z]+)/gi,
    /(?:meet|conoce a)[:\s]+([A-Z][a-z]+ [A-Z][a-z]+)/gi
  ];
  
  patterns.forEach(pattern => {
    const matches = content.match(pattern);
    if (matches) {
      matches.forEach(match => {
        const nameMatch = match.match(/([A-Z][a-z]+ [A-Z][a-z]+)/);
        if (nameMatch) {
          names.push(nameMatch[1]);
        }
      });
    }
  });
  
  return [...new Set(names)];
}

// Get domain from URL
function getDomain(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.replace('www.', '');
  } catch {
    return null;
  }
}

// Generate common email patterns
function generateEmailPatterns(domain) {
  if (!domain) return [];
  return [
    `info@${domain}`,
    `contact@${domain}`,
    `reservas@${domain}`,
    `reservations@${domain}`,
    `hola@${domain}`,
    `hello@${domain}`,
    `restaurante@${domain}`,
    `booking@${domain}`
  ];
}

// Main function
async function main() {
  const results = [];
  
  for (let i = 0; i < leads.length; i++) {
    const lead = leads[i];
    console.log(`\n${i+1}. ${lead.name}`);
    console.log(`   URL: ${lead.url}`);
    
    const result = {
      name: lead.name,
      url: lead.url,
      rating: lead.rating,
      score: lead.score,
      emails: [],
      suggestedEmails: [],
      names: [],
      phone: null,
      hasContactPage: false,
      contactPageUrl: null
    };
    
    try {
      // Fetch main page
      const websiteData = await fetchWebsite(lead.url);
      
      // Extract emails
      const emails = extractEmails(websiteData.content);
      result.emails = emails;
      
      // Extract names
      const names = extractNames(websiteData.content);
      result.names = names;
      
      // Check for contact page
      const contentLower = websiteData.content.toLowerCase();
      if (contentLower.includes('contacto') || contentLower.includes('contact') || 
          contentLower.includes('contacto') || contentLower.includes('reservas')) {
        result.hasContactPage = true;
        
        // Try to find contact page URL
        const contactMatch = websiteData.content.match(/href=["']([^"']*(?:contact|contacto|reservas)[^"']*?)["']/i);
        if (contactMatch) {
          result.contactPageUrl = contactMatch[1];
        }
      }
      
      // If no emails found, try common patterns
      if (emails.length === 0) {
        const domain = getDomain(lead.url);
        result.suggestedEmails = generateEmailPatterns(domain);
      }
      
      // Try to get phone from website if not already available
      const phoneMatch = websiteData.content.match(/(?:\+34|0034|34)?[\s-]?[6-9]\d{2}[\s-]?\d{3}[\s-]?\d{3}/);
      if (phoneMatch) {
        result.phone = phoneMatch[0].replace(/\s/g, '');
      }
      
      // Print results
      if (emails.length > 0) {
        console.log(`   ✅ Found emails: ${emails.join(', ')}`);
      } else {
        console.log(`   ⚠️  No emails found`);
        if (result.suggestedEmails.length > 0) {
          console.log(`   💡 Suggested emails: ${result.suggestedEmails.slice(0, 3).join(', ')}`);
        }
      }
      
      if (names.length > 0) {
        console.log(`   👤 Found names: ${names.join(', ')}`);
      }
      
      if (result.hasContactPage) {
        console.log(`   📄 Has contact page`);
      }
      
    } catch (error) {
      console.log(`   ❌ Error: ${error.message}`);
    }
    
    results.push(result);
    
    // Wait 1 second between requests
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  // Save results
  fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/contact-info.json', JSON.stringify(results, null, 2));
  
  // Summary
  console.log('\n\n📊 CONTACT INFO SUMMARY');
  console.log('========================\n');
  
  const withEmails = results.filter(r => r.emails.length > 0);
  const withNames = results.filter(r => r.names.length > 0);
  const withContactPage = results.filter(r => r.hasContactPage);
  
  console.log(`Total leads: ${results.length}`);
  console.log(`With emails: ${withEmails.length}`);
  console.log(`With names: ${withNames.length}`);
  console.log(`With contact page: ${withContactPage.length}`);
  
  console.log('\n🔥 LEADS WITH EMAILS:');
  console.log('=====================\n');
  
  withEmails.forEach((lead, i) => {
    console.log(`${i+1}. ${lead.name}`);
    console.log(`   Emails: ${lead.emails.join(', ')}`);
    if (lead.names.length > 0) {
      console.log(`   Names: ${lead.names.join(', ')}`);
    }
    console.log('');
  });
  
  console.log('\n💡 LEADS WITH SUGGESTED EMAIL PATTERNS:');
  console.log('========================================\n');
  
  const withSuggested = results.filter(r => r.emails.length === 0 && r.suggestedEmails.length > 0);
  withSuggested.slice(0, 10).forEach((lead, i) => {
    console.log(`${i+1}. ${lead.name}`);
    console.log(`   Try: ${lead.suggestedEmails.slice(0, 2).join(', ')}`);
    console.log('');
  });
}

main().catch(console.error);
