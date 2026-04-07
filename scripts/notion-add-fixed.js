const https = require('https');
const fs = require('fs');

const NOTION_TOKEN = 'YOUR_NOTION_TOKEN';
const DATABASE_ID = '33aa0ece-bc23-8183-8f76-e4201a98c06e';

// Read the filtered restaurant data
const restaurants = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/lanzarote-restaurants-final.json', 'utf8'));

console.log(`Found ${restaurants.length} restaurants to add to Notion\n`);

// Function to add a restaurant to Notion
function addRestaurantToNotion(restaurant, index) {
  return new Promise((resolve, reject) => {
    const name = restaurant.title || restaurant.name || 'Unknown';
    const address = restaurant.address || '';
    const phone = restaurant.phone || restaurant.phoneNumber || '';
    const website = restaurant.website || '';
    const rating = restaurant.totalScore || 0;
    const reviews = restaurant.reviewsCount || 0;
    
    // Extract location from address
    const locationMatch = address.match(/\d{5}\s+(.+?),\s+Las Palmas/);
    const location = locationMatch ? locationMatch[1] : '';
    
    // Determine category based on name/description
    let category = 'Restaurant';
    const nameLower = name.toLowerCase();
    if (nameLower.includes('tapas') || nameLower.includes('bar')) category = 'Tapas Bar';
    else if (nameLower.includes('seafood') || nameLower.includes('marisc')) category = 'Seafood';
    else if (nameLower.includes('fine dining') || nameLower.includes('gourmet')) category = 'Fine Dining';
    else if (nameLower.includes('italian') || nameLower.includes('pizza')) category = 'Italian';
    else if (nameLower.includes('indian') || nameLower.includes('curry')) category = 'Indian';
    else if (nameLower.includes('sushi') || nameLower.includes('japanese')) category = 'Japanese';
    else if (nameLower.includes('mexican') || nameLower.includes('taco')) category = 'Mexican';
    else if (nameLower.includes('chinese') || nameLower.includes('asian')) category = 'Asian';
    else if (nameLower.includes('canarian') || nameLower.includes('local')) category = 'Canarian';
    
    // Notion API payload - using rich_text for all fields
    const payload = JSON.stringify({
      parent: { database_id: DATABASE_ID },
      properties: {
        'Name': {
          title: [
            {
              text: {
                content: name
              }
            }
          ]
        },
        'Address': {
          rich_text: [
            {
              text: {
                content: address
              }
            }
          ]
        },
        'Phone': {
          rich_text: [
            {
              text: {
                content: phone
              }
            }
          ]
        },
        'Website': {
          url: website.startsWith('http') ? website : null
        },
        'Location': {
          rich_text: [
            {
              text: {
                content: location
              }
            }
          ]
        },
        'Category': {
          rich_text: [
            {
              text: {
                content: category
              }
            }
          ]
        },
        'Web Rating': {
          number: rating
        },
        'Status': {
          rich_text: [
            {
              text: {
                content: 'Scraped'
              }
            }
          ]
        },
        'Notes': {
          rich_text: [
            {
              text: {
                content: `${reviews} Google reviews`
              }
            }
          ]
        }
      }
    });
    
    const options = {
      hostname: 'api.notion.com',
      path: '/v1/pages',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${NOTION_TOKEN}`,
        'Notion-Version': '2022-06-28',
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      }
    };
    
    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        if (res.statusCode === 200) {
          console.log(`✅ ${index+1}. ${name} added successfully`);
          resolve();
        } else {
          console.log(`❌ ${index+1}. ${name} failed: ${res.statusCode}`);
          console.log(`   Error: ${body}`);
          reject(new Error(`Failed to add ${name}`));
        }
      });
    });
    
    req.on('error', (e) => {
      console.error(`❌ ${index+1}. ${name} error: ${e.message}`);
      reject(e);
    });
    
    req.write(payload);
    req.end();
  });
}

// Add restaurants one by one with delay
async function addAllRestaurants() {
  for (let i = 0; i < restaurants.length; i++) {
    try {
      await addRestaurantToNotion(restaurants[i], i);
      // Wait 100ms between requests to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 100));
    } catch (error) {
      console.error(`Error adding restaurant ${i+1}:`, error.message);
    }
  }
  console.log('\n✅ Finished adding restaurants to Notion');
}

addAllRestaurants();
