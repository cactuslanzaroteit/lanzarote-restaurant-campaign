const https = require('https');
const fs = require('fs');

const NOTION_TOKEN = 'YOUR_NOTION_TOKEN';
const DATABASE_ID = '33aa0ece-bc23-8183-8f76-e4201a98c06e';

// Read rankings
const rankings = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/website-rankings.json', 'utf8'));

console.log(`Updating Notion with ${rankings.length} website scores...\n`);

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
function updatePage(pageId, score, issues, status) {
  return new Promise((resolve, reject) => {
    const updateData = JSON.stringify({
      properties: {
        'Web Rating': {
          number: score
        },
        'Notes': {
          rich_text: [
            {
              text: {
                content: issues.join('; ')
              }
            }
          ]
        },
        'Status': {
          select: {
            name: status
          }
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
  
  for (let i = 0; i < rankings.length; i++) {
    const site = rankings[i];
    console.log(`${i+1}. ${site.name} (Score: ${site.score})`);
    
    try {
      const pageId = await searchPage(site.name);
      
      if (pageId) {
        // Determine status based on score
        let status = 'Lead';
        if (site.score < 30) {
          status = 'Redesign Ready';
        } else if (site.score < 70) {
          status = 'Lead';
        } else {
          status = 'Contacted';
        }
        
        const success = await updatePage(pageId, site.score, site.issues || [], status);
        
        if (success) {
          console.log(`   ✅ Updated to ${status}`);
          updated++;
        } else {
          console.log(`   ❌ Failed to update`);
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
