const https = require('https');
const fs = require('fs');

const NOTION_TOKEN = 'YOUR_NOTION_TOKEN';
const DATABASE_ID = '33aa0ece-bc23-8183-8f76-e4201a98c06e';

// Read name findings
const findings = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/name-findings.json', 'utf8'));

console.log(`Updating Notion with ${findings.length} owner names...\n`);

// Function to search for a page by name
function searchPage(name) {
  return new Promise((resolve, reject) => {
    const searchData = JSON.stringify({
      filter: {
        property: 'Name',
        title: {
          contains: name
        }
      }
    });
    
    const options = {
      hostname: 'api.notion.com',
      path: `/v1/databases/${DATABASE_ID}/query`,
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${NOTION_TOKEN}`,
        'Notion-Version': '2022-06-28',
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(searchData)
      }
    };
    
    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        const result = JSON.parse(body);
        if (result.results && result.results.length > 0) {
          resolve(result.results[0].id);
        } else {
          resolve(null);
        }
      });
    });
    
    req.on('error', (e) => reject(e));
    req.write(searchData);
    req.end();
  });
}

// Function to update a page
function updatePage(pageId, finding) {
  return new Promise((resolve, reject) => {
    // Only update if we have a high confidence name
    if (finding.confidence !== 'HIGH') {
      resolve(false);
      return;
    }
    
    const updateData = JSON.stringify({
      properties: {
        'Notes': {
          rich_text: [
            {
              text: {
                content: `Owner: ${finding.name} (${finding.source})`
              }
            }
          ]
        }
      }
    });
    
    const options = {
      hostname: 'api.notion.com',
      path: `/v1/pages/${pageId}`,
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${NOTION_TOKEN}`,
        'Notion-Version': '2022-06-28',
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(updateData)
      }
    };
    
    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        if (res.statusCode === 200) {
          resolve(true);
        } else {
          resolve(false);
        }
      });
    });
    
    req.on('error', (e) => reject(e));
    req.write(updateData);
    req.end();
  });
}

// Main function
async function main() {
  let updated = 0;
  let notFound = 0;
  
  for (let i = 0; i < findings.length; i++) {
    const finding = findings[i];
    console.log(`${i+1}. ${finding.restaurant}`);
    
    try {
      const pageId = await searchPage(finding.restaurant);
      
      if (pageId) {
        const success = await updatePage(pageId, finding);
        
        if (success) {
          console.log(`   ✅ Updated with owner: ${finding.name}`);
          updated++;
        } else {
          console.log(`   ⚠️  Skipped (confidence: ${finding.confidence})`);
        }
      } else {
        console.log(`   ⚠️  Not found in Notion`);
        notFound++;
      }
      
      // Wait 100ms between requests
      await new Promise(resolve => setTimeout(resolve, 100));
      
    } catch (error) {
      console.log(`   ❌ Error: ${error.message}`);
    }
  }
  
  console.log(`\n📊 Update Complete:`);
  console.log(`✅ Updated: ${updated}`);
  console.log(`⚠️  Not found: ${notFound}`);
}

main().catch(console.error);
