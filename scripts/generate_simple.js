#!/usr/bin/env node
/**
 * Simple sequential Stitch mockup generator
 * Generates one design at a time with robust error handling
 */
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Simple restaurant list - focus on top 4 for now
const restaurants = [
  {
    name: "Casa Carlos",
    prompt: "A rustic Canarian restaurant homepage for Casa Carlos in Los Valles. Hero with white-washed building, tagline Tradiciones desde 1975, CTAs Llamar para Reservar and Ver Menu. Grilled meats, traditional stews. Warm terracotta, stone gray, white palette. Wood-fired grill photos. Clean typography. Spanish interface."
  },
  {
    name: "Restaurante El Faro", 
    prompt: "A waterfront seafood restaurant homepage for El Faro in Playa Blanca. Hero with ocean views, name meaning The Lighthouse, tagline Pesca Fresca del Atlantico, CTA Reservar Mesa junto al Mar. Fresh fish, paella, pulpo. Blue, white, sand palette. Modern maritime design. Spanish."
  },
  {
    name: "Taberna del Pintxo",
    prompt: "A Basque pintxos bar homepage for Taberna del Pintxo in Teguise. Hero with colorful pintxos display, tagline Autentico Sabor Vasco en Lanzarote, CTAs Ver Carta and Llamar. Pintxos: gilda, tortilla, jamon. Warm wood, red, cream palette. Basque tile accents. Cozy tavern atmosphere."
  },
  {
    name: "La Carmencita del Puerto",
    prompt: "A family-run restaurant homepage for La Carmencita del Puerto in Puerto del Carmen. Hero with welcoming storefront, tagline Cocina Casera Canaria desde 1980, CTA Llamar y Reservar. Traditional dishes: papas arrugadas, rabbit, gofio. Warm yellow, terracotta, blue palette. Cozy family aesthetic."
  }
];

const outputDir = '/home/node/.openclaw/workspace/Restaurants/stitch-redesigns';

function runCommand(cmd, timeout = 30000) {
  try {
    return execSync(cmd, { 
      cwd: '/home/node/.openclaw/workspace',
      timeout,
      encoding: 'utf8',
      maxBuffer: 50 * 1024 * 1024,
      stdio: ['pipe', 'pipe', 'pipe'] // Capture stderr too
    });
  } catch (err) {
    throw new Error(`Command failed: ${err.message}\n${err.stderr?.toString()?.substring(0, 500) || ''}`);
  }
}

async function generateOneDesign(restaurant, index) {
  console.log(`\n=== [${index + 1}/${restaurants.length}] ${restaurant.name} ===`);
  
  // Step 1: Create project
  console.log('1. Creating project...');
  const createResult = JSON.parse(runCommand(
    `npx @_davideast/stitch-mcp tool create_project -d '{"title":"${restaurant.name}"}'`
  ));
  
  const projectId = createResult.name?.replace('projects/', '');
  if (!projectId) {
    throw new Error('No project ID in response');
  }
  console.log(`   Project ID: ${projectId}`);
  
  // Step 2: Generate design (long timeout)
  console.log('2. Generating design (2-3 minutes)...');
  const genPayload = JSON.stringify({
    projectId,
    prompt: restaurant.prompt,
    deviceType: "DESKTOP"
  });
  
  const genResult = JSON.parse(runCommand(
    `npx @_davideast/stitch-mcp tool generate_screen_from_text -d '${genPayload}'`,
    180000 // 3 minute timeout for generation
  ));
  
  const screen = genResult.design?.screens?.[0];
  if (!screen) {
    throw new Error('No screen in generation response');
  }
  console.log(`   Screen ID: ${screen.id}`);
  
  // Step 3: Download HTML
  if (!screen.htmlCode?.downloadUrl) {
    throw new Error('No HTML download URL');
  }
  
  console.log('3. Downloading HTML...');
  const htmlPath = path.join(outputDir, `${restaurant.name.replace(/\s+/g, '_')}_redesign.html`);
  runCommand(`curl -sL "${screen.htmlCode.downloadUrl}" -o "${htmlPath}"`);
  
  const htmlSize = fs.statSync(htmlPath).size;
  console.log(`   HTML: ${(htmlSize / 1024).toFixed(1)} KB`);
  
  // Step 4: Render HQ screenshot
  console.log('4. Rendering HQ mockup...');
  const hqPath = path.join(outputDir, `${restaurant.name.replace(/\s+/g, '_')}_mockup_hq.png`);
  const screenshotScript = path.join(__dirname, 'screenshot_html.js');
  
  runCommand(`node ${screenshotScript} "${htmlPath}" "${hqPath}" 1440`, 60000);
  
  const hqSize = fs.statSync(hqPath).size;
  console.log(`   Mockup: ${(hqSize / 1024 / 1024).toFixed(1)} MB`);
  
  return {
    name: restaurant.name,
    projectId,
    screenId: screen.id,
    htmlPath,
    hqPath,
    htmlSize,
    hqSize
  };
}

async function main() {
  console.log('🎨 Stitch Sequential Mockup Generator');
  console.log(`Generating ${restaurants.length} designs`);
  console.log(`Output: ${outputDir}\n`);
  
  const results = [];
  
  for (let i = 0; i < restaurants.length; i++) {
    try {
      const result = await generateOneDesign(restaurants[i], i);
      results.push({ ...result, status: 'success' });
      
      // Save progress after each success
      fs.writeFileSync(
        path.join(outputDir, 'progress.json'),
        JSON.stringify(results, null, 2)
      );
      
      // Delay between generations (except last one)
      if (i < restaurants.length - 1) {
        console.log(`\n⏳ Waiting 10 seconds before next...`);
        await new Promise(r => setTimeout(r, 10000));
      }
      
    } catch (err) {
      console.error(`❌ Failed: ${err.message}`);
      results.push({ 
        name: restaurants[i].name, 
        status: 'failed',
        error: err.message.substring(0, 200)
      });
      
      // Save error progress
      fs.writeFileSync(
        path.join(outputDir, 'progress.json'),
        JSON.stringify(results, null, 2)
      );
      
      // Continue with next restaurant despite error
      console.log(`⚠️ Continuing with next restaurant...`);
      if (i < restaurants.length - 1) {
        await new Promise(r => setTimeout(r, 5000));
      }
    }
  }
  
  // Summary
  console.log('\n=== SUMMARY ===');
  const success = results.filter(r => r.status === 'success').length;
  const failed = results.filter(r => r.status === 'failed').length;
  
  console.log(`✅ Success: ${success}/${restaurants.length}`);
  console.log(`❌ Failed: ${failed}/${restaurants.length}`);
  
  if (success > 0) {
    console.log('\n📁 Generated files:');
    const files = fs.readdirSync(outputDir).filter(f => f.endsWith('_mockup_hq.png'));
    files.forEach(f => {
      const size = (fs.statSync(path.join(outputDir, f)).size / 1024 / 1024).toFixed(1);
      console.log(`  ${f}: ${size} MB`);
    });
  }
  
  // Save final results
  fs.writeFileSync(
    path.join(outputDir, 'final_results.json'),
    JSON.stringify(results, null, 2)
  );
  
  console.log(`\n📊 Results saved to: ${path.join(outputDir, 'final_results.json')}`);
}

// Run with error handling
main().catch(err => {
  console.error('FATAL ERROR:', err.message);
  process.exit(1);
});