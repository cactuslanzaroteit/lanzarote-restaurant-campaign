#!/usr/bin/env node
// Batch generate Stitch mockups using proper project creation flow
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const restaurants = [
  { name: "Casa Carlos", cuisine: "Traditional Canarian", prompt: "A rustic, authentic Canarian restaurant homepage for Casa Carlos in the volcanic landscape of Los Valles. Hero section with restaurant name on white-washed mountain building, tagline Tradiciones desde 1975, CTAs Llamar para Reservar and Ver Menu. Grilled meats, traditional stews. Warm terracotta, stone gray, sun-bleached white palette. Wood-fired grill, jamon serrano curing room. Clean modern typography. Spanish interface. Remote mountain village setting." },
  { name: "Restaurante El Faro", cuisine: "Seafood", prompt: "An elegant waterfront seafood restaurant homepage for Restaurante El Faro in Playa Blanca. Hero with panoramic ocean views, restaurant name El Faro meaning The Lighthouse, tagline Pesca Fresca del Atlantico, CTA Reservar Mesa junto al Mar. Fresh grilled fish, paella marina, pulpo a la gallega. Fresh blue, white, sand palette. Modern maritime aesthetic. Professional seafood photography. Spanish. Sunset ocean atmosphere." },
  { name: "Taberna del Pintxo", cuisine: "Basque Pintxos", prompt: "A vibrant Basque-style pintxos bar homepage for Taberna del Pintxo in historic Teguise. Hero with colorful pintxos display on wooden bar, tagline Autentico Sabor Vasco en Lanzarote, CTAs Ver Carta and Llamar. Featured pintxos: gilda, tortilla, jamon. Warm wood tones, deep red, cream palette. Traditional Basque tiles accents. Rustic-modern design. Spanish. Cozy tavern with stone walls." },
  { name: "La Carmencita del Puerto", cuisine: "Canarian Home Cooking", prompt: "A warm, family-run restaurant homepage for La Carmencita del Puerto in Puerto del Carmen. Hero with welcoming storefront, tagline Cocina Casera Canaria desde 1980, CTA Llamar y Reservar. Traditional dishes: papas arrugadas with mojo, rabbit in salmorejo, gofio escaldado. Warm yellow, terracotta, ocean blue palette. Family-friendly cozy aesthetic. Hand-drawn food illustrations. Spanish. Authentic neighborhood feel." },
  { name: "Restaurante La Santa", cuisine: "Creative Mediterranean", prompt: "A sophisticated creative Mediterranean restaurant homepage for Restaurante La Santa in La Santa village. Hero with chef at plating station, tagline Cocina Creativa Canaria, CTAs Reservar Experiencia and Ver Menu Degustacion. Seasonal tasting menus, creative plating. Minimalist white, charcoal, fresh green palette. Fine dining aesthetic, elegant serif typography. Professional culinary photography. Spanish. Modern artistic presentation." },
  { name: "Restaurante Tenesor Semidan", cuisine: "Canarian Fine Dining", prompt: "An upscale traditional Canarian restaurant homepage for Tenesor Semidan. Hero with elegant dining room, tagline Alta Cocina Canaria, CTAs Reservar Mesa and Carta de Vinos. Refined Canarian classics, extensive wine list. Deep purple, gold, cream palette. Regal, heritage-driven design with Guanarteme kingdom references. Spanish. Museum-quality heritage aesthetic." },
  { name: "La Cabana Macher", cuisine: "Canarian & International", prompt: "A charming countryside restaurant homepage for La Cabana Macher in rural Macher. Hero with rustic stone building exterior, tagline Sabores de la Tierra Canaria, CTA Reservar Mesa. Traditional stews, grilled meats, Canarian cheese. Warm stone, wood, sun-terracotta palette. Countryside rustic aesthetic with exposed beams. Spanish. Peaceful rural dining atmosphere." },
  { name: "Restaurante El Rincon de Juan Carlos", cuisine: "Mediterranean", prompt: "A sophisticated Mediterranean restaurant homepage for El Rincon de Juan Carlos in Playa Blanca. Hero with candlelit terrace dining, tagline Cocina Mediterranea con Alma, CTAs Reservar and Carta. Fresh Mediterranean cuisine, terrace dining. Elegant navy, white, gold palette. Premium dining aesthetic, classic typography. Spanish and English friendly. Romantic evening atmosphere with string lights." }
];

const outputDir = '/home/node/.openclaw/workspace/Restaurants/stitch-redesigns';

async function generateMockup(restaurant, index) {
  console.log(`\n[${index + 1}/${restaurants.length}] ${restaurant.name}`);
  console.log(`Cuisine: ${restaurant.cuisine}`);
  console.log('---');

  // Step 1: Create project with restaurant name as title
  console.log('1/4 Creating project...');
  const createPayload = JSON.stringify({ title: restaurant.name });
  let projectId;
  try {
    const createOutput = execSync(`npx @_davideast/stitch-mcp tool create_project -d '${createPayload}'`, {
      cwd: '/home/node/.openclaw/workspace',
      timeout: 30000,
      encoding: 'utf8',
      maxBuffer: 10 * 1024 * 1024
    });
    const createResult = JSON.parse(createOutput);
    projectId = createResult.project?.name?.replace('projects/', '') || createResult.projectId || createResult.project?.id;
    if (!projectId) {
      // Try to find from full response
      const respStr = JSON.stringify(createResult);
      const match = respStr.match(/"name":\s*"projects\/(\d+)"/);
      if (match) projectId = match[1];
    }
    if (!projectId) {
      console.error('Could not extract project ID from create response');
      console.log('Response:', JSON.stringify(createResult).substring(0, 500));
      return null;
    }
    console.log(`   Project ID: ${projectId}`);
  } catch (e) {
    console.error('   Create failed:', e.message.split('\n')[0]);
    return null;
  }

  // Step 2: Generate screen
  console.log('2/4 Generating design (up to 2 min)...');
  const genPayload = JSON.stringify({
    projectId: projectId,
    prompt: restaurant.prompt,
    deviceType: "DESKTOP"
  });
  
  let genResult;
  try {
    const genOutput = execSync(`npx @_davideast/stitch-mcp tool generate_screen_from_text -d '${genPayload}'`, { 
      cwd: '/home/node/.openclaw/workspace', 
      timeout: 180000,
      encoding: 'utf8',
      maxBuffer: 50 * 1024 * 1024
    });
    genResult = JSON.parse(genOutput);
    console.log('   Design generated!');
  } catch (err) {
    console.error('   Generation failed:', err.message.split('\n')[0]);
    if (err.stderr) console.error(' ', err.stderr.toString().substring(0, 200));
    return null;
  }
  
  // Step 3: Extract screen
  const screen = genResult.design?.screens?.[0];
  if (!screen) {
    console.error('   No screen in response');
    return null;
  }
  console.log(`3/4 Screen: ${screen.id}`);

  // Step 4: Download HTML + render HQ mockup
  if (screen.htmlCode?.downloadUrl) {
    const baseName = restaurant.name.replace(/\s+/g, '_');
    const htmlPath = path.join(outputDir, `${baseName}_redesign.html`);
    
    try {
      execSync(`curl -sL "${screen.htmlCode.downloadUrl}" -o "${htmlPath}"`, { timeout: 30000 });
      const htmlSize = (fs.statSync(htmlPath).size / 1024).toFixed(1);
      console.log(`   HTML: ${htmlSize} KB`);
    } catch (e) {
      console.error('   HTML download failed');
      return { name: restaurant.name, projectId, screenId: screen.id, status: 'no-html' };
    }
    
    // Render HQ screenshot
    const hqPath = path.join(outputDir, `${baseName}_mockup_hq.png`);
    const screenshotScript = '/home/node/.openclaw/workspace/Restaurants/stitch-redesigns/screenshot_html.js';
    console.log('4/4 Rendering HQ mockup...');
    try {
      const ssOutput = execSync(`node ${screenshotScript} "${htmlPath}" "${hqPath}" 1440`, { 
        timeout: 60000,
        encoding: 'utf8'
      });
      const hqSize = (fs.statSync(hqPath).size / 1024 / 1024).toFixed(1);
      console.log(`   Mockup: ${hqSize} MB`);
    } catch (e) {
      console.error('   Screenshot failed:', e.message);
      return { name: restaurant.name, projectId, screenId: screen.id, status: 'html-only' };
    }
    
    return { name: restaurant.name, projectId, screenId: screen.id, status: 'complete' };
  }
  
  return { name: restaurant.name, projectId, screenId: screen.id, status: 'no-html' };
}

// Main
async function main() {
  console.log('=== Stitch Batch Mockup Generator ===');
  console.log(`Restaurants: ${restaurants.length}`);
  console.log(`Output: ${outputDir}\n`);
  
  const results = [];
  
  for (let i = 0; i < restaurants.length; i++) {
    const result = await generateMockup(restaurants[i], i);
    results.push(result);
    
    if (i < restaurants.length - 1) {
      console.log('\nWaiting 3s before next...');
      await new Promise(r => setTimeout(r, 3000));
    }
  }
  
  const complete = results.filter(r => r && r.status === 'complete').length;
  console.log(`\n=== Summary ===`);
  console.log(`Complete: ${complete}/${restaurants.length} HQ mockups`);
  console.log('');
  
  fs.writeFileSync(path.join(outputDir, 'batch_results.json'), JSON.stringify(results, null, 2));
  
  console.log('Generated files:');
  const files = fs.readdirSync(outputDir).filter(f => f.endsWith('_mockup_hq.png'));
  files.forEach(f => {
    const size = (fs.statSync(path.join(outputDir, f)).size / 1024 / 1024).toFixed(1);
    console.log(`  ${f}: ${size} MB`);
  });
}

main().catch(err => {
  console.error('Fatal:', err.message);
  process.exit(1);
});
