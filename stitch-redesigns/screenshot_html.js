const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

async function screenshotHTML(htmlPath, outputPNG, width = 1440) {
  console.log(`Rendering: ${htmlPath}`);
  console.log(`Output: ${outputPNG}`);

  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/chromium',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu', '--disable-dev-shm-usage']
  });

  const page = await browser.newPage();
  await page.setViewport({ width, height: 900, deviceScaleFactor: 2 });

  const filePath = path.resolve(htmlPath);
  await page.goto(`file://${filePath}`, { waitUntil: 'networkidle0', timeout: 30000 });

  // Wait for fonts to load
  await page.evaluateHandle('document.fonts.ready');

  // Short delay to ensure everything is rendered
  await new Promise(r => setTimeout(r, 2000));

  await page.screenshot({ path: outputPNG, fullPage: true, type: 'png' });

  const stats = fs.statSync(outputPNG);
  console.log(`Screenshot saved: ${(stats.size / 1024).toFixed(1)} KB`);

  await browser.close();
  return outputPNG;
}

const args = process.argv.slice(2);
if (args.length < 2) {
  console.log('Usage: node screenshot_html.js <input.html> <output.png> [width]');
  process.exit(1);
}

screenshotHTML(args[0], args[1], parseInt(args[2]) || 1440).catch(err => {
  console.error('Failed:', err.message);
  process.exit(1);
});
