const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

// Read websites to screenshot
const websites = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/websites-to-screenshot.json', 'utf8'));

// Create screenshots directory
const screenshotsDir = '/home/node/.openclaw/workspace/Restaurants/screenshots';
if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir);
}

// Function to take screenshot
async function takeScreenshot(url, filename) {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  try {
    const page = await browser.newPage();
    
    // Set viewport to 1920x1080 for desktop view
    await page.setViewport({ width: 1920, height: 1080 });
    
    // Navigate to URL
    await page.goto(url, { 
      waitUntil: 'networkidle2',
      timeout: 30000 
    });
    
    // Take screenshot
    await page.screenshot({ 
      path: filename,
      fullPage: true
    });
    
    console.log(`✅ Screenshot saved: ${filename}`);
    return true;
  } catch (error) {
    console.log(`❌ Failed to screenshot ${url}: ${error.message}`);
    return false;
  } finally {
    await browser.close();
  }
}

// Main function
async function main() {
  console.log(`Starting to screenshot ${websites.length} websites...\n`);
  
  const results = {
    success: 0,
    failed: 0,
    errors: []
  };
  
  // Take screenshots of first 10 websites (to test)
  const testWebsites = websites.slice(0, 10);
  
  for (let i = 0; i < testWebsites.length; i++) {
    const site = testWebsites[i];
    const filename = path.join(screenshotsDir, `${i+1}-${site.name.replace(/[^a-zA-Z0-9]/g, '_')}.png`);
    
    console.log(`📸 ${i+1}. ${site.name}`);
    console.log(`   URL: ${site.website}`);
    
    const success = await takeScreenshot(site.website, filename);
    
    if (success) {
      results.success++;
    } else {
      results.failed++;
      results.errors.push({
        name: site.name,
        url: site.website,
        error: 'Screenshot failed'
      });
    }
    
    // Wait 2 seconds between screenshots
    await new Promise(resolve => setTimeout(resolve, 2000));
  }
  
  console.log('\n📊 Results:');
  console.log(`✅ Successful: ${results.success}`);
  console.log(`❌ Failed: ${results.failed}`);
  
  // Save results
  fs.writeFileSync('/home/node/.openclaw/workspace/Restaurants/screenshot-results.json', JSON.stringify(results, null, 2));
}

main().catch(console.error);
