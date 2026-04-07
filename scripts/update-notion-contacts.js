const https = require('https');
const fs = require('fs');

const NOTION_TOKEN = 'YOUR_NOTION_TOKEN';
const DATABASE_ID = '33aa0ece-bc23-8183-8f76-e4201a98c06e';

// Read combined contacts
const contacts = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/combined-contacts.json', 'utf8'));

console.log(`Updating Notion with contact info for ${contacts.length} leads...\n`);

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
function updatePage(pageId, contact) {
  return new Promise((resolve, reject) => {
    // Prepare email string
    const emailStr = contact.emails.length > 0 
      ? contact.emails.join(', ')
      : contact.suggestedEmails.length > 0
        ? `Suggested: ${contact.suggestedEmails.slice(0, 2).join(', ')}`
        : '';
    
    // Prepare phone string
    const phoneStr = contact.phones.length > 0 
      ? contact.phones.join(', ')
      : '';
    
    // Prepare notes
    const notes = [];
    if (contact.hasRealEmail) {
      notes.push(`✅ Real email: ${contact.emails[0]}`);
    } else if (contact.suggestedEmails.length > 0) {
      notes.push(`💡 Try: ${contact.suggestedEmails[0]}`);
    }
    if (contact.phones.length > 0) {
      notes.push(`📞 ${contact.phones[0]}`);
    }
    if (contact.socials.instagram.length > 0) {
      notes.push(`📸 Instagram: ${contact.socials.instagram[0]}`);
    }
    
    const updateData = JSON.stringify({
      properties: {
        'Email': {
          rich_text: [
            {
              text: {
                content: emailStr
              }
            }
          ]
        },
        'Phone': {
          rich_text: [
            {
              text: {
                content: phoneStr
              }
            }
          ]
        },
        'Notes': {
          rich_text: [
            {
              text: {
                content: notes.join(' | ')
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
  
  for (let i = 0; i < contacts.length; i++) {
    const contact = contacts[i];
    console.log(`${i+1}. ${contact.name}`);
    
    try {
      const pageId = await searchPage(contact.name);
      
      if (pageId) {
        const success = await updatePage(pageId, contact);
        
        if (success) {
          console.log(`   ✅ Updated with ${contact.emails.length} emails`);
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
