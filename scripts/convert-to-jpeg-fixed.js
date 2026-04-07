const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const mockupsDir = '/home/node/.openclaw/workspace/Restaurants/mockups';
const outputDir = '/home/node/.openclaw/workspace/Restaurants/mockups/images';

// Create output directory
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Get all HTML files
const htmlFiles = fs.readdirSync(mockupsDir).filter(f => f.endsWith('.html'));

console.log(`Converting ${htmlFiles.length} HTML mockups to JPEG...\n`);

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function convertToJPEG(htmlFile) {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  try {
    const page = await browser.newPage();
    
    // Set viewport for desktop screenshot
    await page.setViewport({ width: 1440, height: 900 });
    
    // Load HTML file
    const htmlPath = path.join(mockupsDir, htmlFile);
    await page.goto(`file://${htmlPath}`, { 
      waitUntil: 'networkidle0',
      timeout: 30000 
    });
    
    // Wait for Tailwind to load
    await delay(3000);
    
    // Take screenshot of hero section
    const outputFile = htmlFile.replace('.html', '.jpg');
    const outputPath = path.join(outputDir, outputFile);
    
    await page.screenshot({ 
      path: outputPath,
      type: 'jpeg',
      quality: 85,
      clip: { x: 0, y: 0, width: 1440, height: 900 }
    });
    
    console.log(`✅ ${htmlFile} → ${outputFile}`);
    return outputFile;
    
  } catch (error) {
    console.log(`❌ ${htmlFile}: ${error.message}`);
    return null;
  } finally {
    await browser.close();
  }
}

async function main() {
  const results = [];
  
  for (const htmlFile of htmlFiles) {
    const result = await convertToJPEG(htmlFile);
    if (result) results.push(result);
    await delay(1000);
  }
  
  console.log(`\n📊 Converted ${results.length}/${htmlFiles.length} mockups to JPEG`);
  console.log(`📁 Saved to: ${outputDir}`);
  
  // List files
  const files = fs.readdirSync(outputDir);
  console.log(`\n📁 Files created:`);
  files.forEach(f => console.log(`   - ${f}`));
}

main().catch(console.error);
