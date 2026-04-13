# Stitch MCP Restaurant Redesign Workflow

## Overview
Automated workflow to generate professional restaurant website redesign mockups using Google's Stitch AI via MCP (Model Context Protocol), then embed them in email pitches.

## Prerequisites
1. **Google Account**: cactuslanzaroteit@gmail.com (or any Google account with Stitch access)
2. **Stitch MCP Package**: `@_davideast/stitch-mcp` v0.5.3+
3. **API Key**: Google API key with Stitch access (auto-detected from Google auth)
4. **Free Tier**: 15 designs per day per account
5. **System Requirements**: Node.js, Chromium browser (for HQ screenshots)

## Installation
```bash
# Install Stitch MCP globally or use npx
npm install -g @_davideast/stitch-mcp

# Or use npx directly (recommended)
npx @_davideast/stitch-mcp --help

# Install Puppeteer for HQ screenshots
npm install puppeteer-core playwright-core
```

## Authentication
Stitch MCP automatically uses Google authentication from the environment. Ensure:
- Google Cloud Project with Stitch API enabled
- API credentials available in environment or default auth chain
- Test with: `npx @_davideast/stitch-mcp tool list_tools`

## Workflow Steps

### 1. Generate Design with Stitch
```bash
# Create project and generate design in one step
npx @_davideast/stitch-mcp tool generate_screen_from_text -d '{
  "projectId": "NEW",
  "prompt": "A modern restaurant homepage for [RESTAURANT_NAME] in [LOCATION]. Hero section with restaurant name, tagline [TAGLINE], and Reservar Mesa CTA button. Featured dishes section. [COLOR_PALETTE] color scheme, elegant design, professional food photography. Spanish language interface with contact info [PHONE]. [SPECIFIC_DETAILS]",
  "deviceType": "DESKTOP"
}'
```

### 2. Extract Project & Screen IDs
From the JSON response:
- `projectId`: The generated project ID (e.g., "15018478727760075693")
- `design.screens[0].id`: Screen ID (e.g., "4cdb140affed43b9bcee4c96c28ea7c6")
- `design.screens[0].htmlCode.downloadUrl`: URL to download HTML
- `design.screens[0].screenshot.downloadUrl`: URL to download thumbnail screenshot

### 3. Download HTML Design
```bash
curl -sL "[HTML_DOWNLOAD_URL]" -o "[RESTAURANT_NAME]_redesign.html"
```

### 4. Render HQ Screenshot with Puppeteer
```javascript
// screenshot_html.js
const puppeteer = require('puppeteer-core');

async function screenshotHTML(htmlPath, outputPNG, width = 1440) {
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/chromium',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  await page.setViewport({ width, height: 900, deviceScaleFactor: 2 });
  await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });
  await page.evaluateHandle('document.fonts.ready');
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: outputPNG, fullPage: true, type: 'png' });
  await browser.close();
}
```

### 5. Create Email Draft with Mockup
```python
# Python script to create MIME email with inline image
import email
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.mime.image import MIMEImage
import base64

def create_email_with_mockup(to_email, subject, html_body, mockup_path):
    msg = MIMEMultipart('related')
    msg['Subject'] = subject
    msg['From'] = 'cactuslanzaroteit@gmail.com'
    msg['To'] = to_email
    
    # Alternative: plain text + HTML
    alt = MIMEMultipart('alternative')
    alt.attach(MIMEText('View in HTML', 'plain'))
    alt.attach(MIMEText(html_body, 'html'))
    msg.attach(alt)
    
    # Attach mockup image with Content-ID
    with open(mockup_path, 'rb') as f:
        img = MIMEImage(f.read())
        img.add_header('Content-ID', '<mockup_img>')
        img.add_header('Content-Disposition', 'inline')
        msg.attach(img)
    
    return base64.urlsafe_b64encode(msg.as_bytes()).decode()
```

### 6. Send to Gmail API
```bash
# Create draft in Gmail
curl -X POST \
  -H "Authorization: Bearer $(cat gmail-token.json | jq -r .access_token)" \
  -H "Content-Type: application/json" \
  -d '{
    "message": {
      "raw": "'$(echo -n "$BASE64_EMAIL" | tr -d '\n')'"
    }
  }' \
  "https://gmail.googleapis.com/gmail/v1/users/me/drafts"
```

## Restaurant Prompt Templates

### Traditional Canarian Restaurant
```
A rustic, authentic Canarian restaurant homepage for [NAME] in the volcanic landscape of [LOCATION]. Hero section with restaurant name on white-washed building, tagline "Tradiciones desde [YEAR]", and CTAs "Llamar para Reservar" and "Ver Menú". Grilled meats and traditional stews featured. Warm terracotta, stone gray, and sun-bleached white color palette. Photos of wood-fired grill, jamon serrano curing room, traditional Canarian architecture. Clean modern typography. Spanish language interface. Phone: [PHONE]. [SPECIFIC_SETTING].
```

### Seafood Restaurant
```
An elegant waterfront seafood restaurant homepage for [NAME] in [LOCATION]. Hero with panoramic ocean views, restaurant name meaning "The Lighthouse", tagline "Pesca Fresca del Atlantico", CTA "Reservar Mesa junto al Mar". Featured dishes: fresh grilled fish, paella marina, pulpo a la gallega. Fresh blue, white, and sand color palette. Modern maritime aesthetic. Professional seafood photography. Spanish language. Phone: [PHONE]. Sunset ocean atmosphere.
```

### Tapas Bar
```
A vibrant Basque-style pintxos bar homepage for [NAME] in historic [LOCATION]. Hero with colorful pintxos display on wooden bar, tagline "Autentico Sabor Vasco en Lanzarote", CTAs "Ver Carta" and "Llamar". Featured pintxos: gilda, tortilla, jamon. Warm wood tones, deep red, and cream palette. Traditional Basque tiles pattern accents. Rustic-modern design. Spanish language. Phone: [PHONE]. Cozy tavern atmosphere with stone walls.
```

## Batch Generation Script
See: `/home/node/.openclaw/workspace/Restaurants/stitch-redesigns/generate_all_mockups.js`

Key features:
- Creates unique project for each restaurant
- Handles Stitch API rate limits (3s delays between requests)
- Downloads HTML and renders HQ screenshots
- Saves results to JSON for tracking

## Error Handling

### Common Issues & Solutions:
1. **"Requested entity was not found"**: Project ID format wrong — use "NEW" or valid numeric ID
2. **JSON escaping errors**: Use `JSON.stringify()` for payloads, not manual string building
3. **Small thumbnails**: Stitch screenshots are 183×512 — always render HTML with Puppeteer for HQ
4. **Rate limits**: 15 designs/day free tier — space requests with 3-5s delays
5. **Token expiration**: Gmail OAuth tokens expire — use refresh_token flow

## Integration with Notion Database

### Database Schema:
```
Restaurant Redesigns Database (ID: 33aa0ecebc2381838f76e4201a98c06e)
- Name: Restaurant Name
- Website URL: Original website
- Email: Contact email
- Stitch Project ID: Generated project ID
- Screen ID: Generated screen ID
- Mockup Image: File property with uploaded PNG
- Status: "Generated", "Pending", "Sent"
- Generated Date: Date mockup created
- Email Draft ID: Gmail draft ID
```

### Upload to Notion:
```bash
# Use Notion API to update page with mockup
curl -X PATCH \
  -H "Authorization: Bearer $NOTION_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Notion-Version: 2022-06-28" \
  -d '{
    "properties": {
      "Mockup Image": {
        "files": [{
          "name": "[RESTAURANT]_mockup_hq.png",
          "external": {
            "url": "[PUBLIC_URL_TO_IMAGE]"
          }
        }]
      },
      "Status": { "select": { "name": "Generated" } },
      "Stitch Project ID": { "rich_text": [{ "text": { "content": "[PROJECT_ID]" } }] }
    }
  }' \
  "https://api.notion.com/v1/pages/[PAGE_ID]"
```

## Campaign Management

### Tracking Spreadsheet:
| Restaurant | Stitch Project ID | Mockup Generated | Email Draft ID | Sent Date | Response |
|------------|-------------------|------------------|----------------|-----------|----------|
| Berrugo Tapas Bar | 15018478727760075693 | ✅ 2026-04-13 | r-87517488002672093 | | |
| Casa Carlos | | | | | |
| ... | | | | | |

### Sending Schedule:
- Space emails 30-60 minutes apart
- Send during Spanish business hours (9:00-18:00 UTC+1)
- Track opens/clicks via email tracking
- Follow up after 3-5 days if no response

## Optimization Tips

1. **Prompt Engineering**: Include specific details (location, phone, tagline) for more accurate designs
2. **Color Palettes**: Match restaurant type (seafood → blues, tapas → warm earth tones)
3. **Device Type**: Use "DESKTOP" for full-width designs, "MOBILE" for mobile-first
4. **Quality vs Speed**: Stitch takes 2-3 minutes per design — batch overnight
5. **Backup Strategy**: Save HTML files locally for future edits/regeneration

## Files to Archive
- `/home/node/.openclaw/workspace/Restaurants/stitch-redesigns/` — All generated designs
- `generate_all_mockups.js` — Batch generation script
- `screenshot_html.js` — Puppeteer rendering script
- `batch_results.json` — Generation tracking
- Restaurant prompt templates

## Future Improvements
1. **Parallel Processing**: Generate multiple designs simultaneously (within rate limits)
2. **A/B Testing**: Create multiple design variations per restaurant
3. **Automated Follow-ups**: Schedule follow-up emails based on open/click tracking
4. **Performance Analytics**: Track which designs get best response rates
5. **Template Library**: Build library of proven restaurant design prompts

---

**Last Updated**: 2026-04-13  
**Created By**: OpenClaw Assistant  
**For**: Lanzarote Restaurant Redesign Campaign  
**Status**: ✅ Proven workflow — 1/9 designs complete