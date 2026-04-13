import { Stitch } from '/home/node/.npm/_npx/829c6278c197c365/node_modules/@google/stitch-sdk/dist/src/index.js';
import { StitchProxy } from '/home/node/.npm/_npx/829c6278c197c365/node_modules/@google/stitch-sdk/dist/src/index.js';
import http from 'node:http';
import https from 'node:https';

// Read API key
const apiKey = process.env.STITCH_API_KEY;
if (!apiKey) {
  console.error('ERROR: STITCH_API_KEY not set');
  process.exit(1);
}

async function createProjectWithAPI(title) {
  const postData = JSON.stringify({
    title: title,
    projectType: 'TEXT_TO_UI',
    visibility: 'PRIVATE'
  });
  
  return new Promise((resolve, reject) => {
    const req = https.request({
      hostname: 'stitch.googleapis.com',
      path: '/v1beta/projects',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'X-Goog-Api-Key': apiKey,
        'Content-Length': Buffer.byteLength(postData)
      }
    }, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(body));
        } catch (e) {
          reject(new Error(`Failed to parse: ${body}`));
        }
      });
    });
    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

async function generateDesign(projectId, prompt, deviceType = 'DESKTOP') {
  const proxy = new StitchProxy({
    apiKey: apiKey,
    name: 'design-generator',
    version: '1.0.0',
  });
  
  try {
    console.log(`Generating design for project ${projectId}...`);
    console.log(`Prompt: ${prompt}\n`);
    
    // Get the tools
    const tools = await callMCPTool(proxy.ctx, 'tools/list');
    
    // Call generate_screen_from_text
    const result = await callMCPTool(proxy.ctx, 'tools/call', {
      name: 'generate_screen_from_text',
      arguments: {
        projectId: projectId,
        prompt: prompt,
        deviceType: deviceType
      }
    });
    
    return result;
  } finally {
    await proxy.close();
  }
}

// For now, try a simple approach with project ID directly
async function generate(projectId, prompt) {
  const postData = JSON.stringify({
    contents: [{
      role: 'user',
      parts: [{
        text: prompt
      }]
    }],
    projectId: projectId
  });
  
  // Try calling via the MCP endpoint directly
  return new Promise((resolve, reject) => {
    const postData2 = JSON.stringify({
      jsonrpc: '2.0',
      method: 'tools/call',
      params: {
        name: 'generate_screen_from_text',
        arguments: {
          projectId: projectId,
          prompt: prompt,
          deviceType: 'DESKTOP'
        }
      },
      id: 1
    });
    
    const req = https.request({
      hostname: 'stitch.googleapis.com',
      path: '/mcp',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'X-Goog-Api-Key': apiKey,
        'Content-Length': Buffer.byteLength(postData2)
      }
    }, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          console.log('Response:', body);
          resolve(JSON.parse(body));
        } catch (e) {
          reject(new Error(`Failed to parse: ${body} | Status: ${res.statusCode}`));
        }
      });
    });
    req.on('error', reject);
    req.write(postData2);
    req.end();
  });
}

// Generate design for Berrugo Tapas Bar
const projectId = process.argv[2] || '17486103090023864281';
const restaurantName = process.argv[3] || 'Berrugo Tapas Bar';

const prompt = `Design a modern, elegant restaurant homepage for ${restaurantName}. 

Create a single-page restaurant website landing with:

1. Hero section with restaurant name "${restaurantName}", tagline "Sabores Tradicionales en el Corazón de Lanzarote", dark overlay on food imagery, and a prominent gold "Reservar Mesa" button

2. About section: "Bienvenidos" - describing the restaurant as a cozy tapas bar with authentic Spanish cuisine, fresh local ingredients, and Mediterranean ambiance

3. Featured dishes section with beautiful food cards for: Pulpo a la Gallega, Jamón Ibérico de Bellota, Croquetas Caseras, Patatas Bravas - each with elegant food imagery placeholders

4. Customer testimonials section showing 5-star ratings and recent reviews

5. Location section showing Marina Rubicón, Puerto del Carmen, Lanzarote with opening hours

6. Footer with phone +34 928 34 92 34, social media icons, and navigation links

Design style: Warm Mediterranean aesthetic, terracotta (#D4763C) and olive green (#6B7F3B) color scheme, elegant serif + modern sans-serif typography, rounded corners, professional food photography, inviting and upscale feel. Use ⚓ anchor emoji icon as accent.

Language: Spanish text where appropriate for authenticity.`;

console.log(`Restaurant: ${restaurantName}`);
console.log(`Project ID: ${projectId}\n`);

generate(projectId, prompt).then(result => {
  console.log('\n✅ Done!');
  console.log(JSON.stringify(result, null, 2));
}).catch(err => {
  console.error(`\n❌ Error:`, err.message);
  process.exit(1);
});
