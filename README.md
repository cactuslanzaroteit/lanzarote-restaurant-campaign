# 🍽️ Lanzarote Restaurant Campaign - Web Redesign Sales Pipeline

A comprehensive lead generation and web redesign sales pipeline for restaurants in Lanzarote, Canary Islands.

## 📊 Project Overview

- **107 restaurants** scraped from Google Maps
- **52 websites** analyzed and scored
- **35 qualified leads** identified for redesign
- **10 mockup redesigns** created
- **13 real emails** + **20 suggested emails** collected

## 🗂️ Project Structure

```
├── data/
│   ├── lanzarote-restaurants-final.json   # 107 Lanzarote restaurants
│   ├── qualified_leads.json               # 35 qualified leads (score < 70)
│   ├── website-rankings.json              # Website analysis scores
│   ├── combined-contacts.json             # All contact info
│   └── ...
├── stitch-redesigns/
│   ├── mockups/Berrugo_Tapas_Bar/         # Professional Stitch designs
│   │   ├── mockup_hq.png                  # 7.8MB HQ mockup
│   │   ├── redesign.html                  # Full HTML design
│   │   └── metadata.json                  # Design specs + Notion info
│   ├── *.js                               # Generation scripts
│   ├── *.py                               # Email/draft scripts
│   └── batch_results.json                 # Generation tracking
├── email-templates/
│   ├── Berrugo_Tapas_Bar_email.txt        # Spanish sales template (plain)
│   ├── Berrugo_Tapas_Bar_email.html       # Spanish sales template (HTML)
│   ├── template_metadata.json             # Template configuration
│   └── ...
├── gmail-drafts/
│   └── drafts_created.json                # Gmail draft tracking
├── screenshots/                           # Original website screenshots
├── scripts/                               # Utility scripts
└── memory/                                # Project logs
```

## 🚀 Pipeline Steps

### Step 1: Scrape Leads ✅
- Used Apify Google Maps Scraper
- Found 107 restaurants in Lanzarote
- Extracted: name, address, phone, website, rating, reviews

### Step 2: Rank Websites ✅
- Analyzed 52 restaurant websites
- Scored based on: mobile responsiveness, SEO, design quality
- Identified 35 qualified leads needing redesign

### Step 3: Create Professional Redesigns with Stitch AI ✅
- **Stitch MCP Integration**: Using Google's Stitch AI for professional designs
- **Professional Mockups**: 7.8MB high-quality PNG mockups (2880×6908px)
- **Design Systems**: "Volcanic Artisan" (terracotta + olive), custom color palettes
- **Workflow**: Project creation → AI generation → HTML download → HQ screenshot
- **Daily Limit**: 15 free designs per day per Google account

### Step 4: Spanish Sales Email Campaign ✅
- **Professional Template**: Spanish sales pitch with psychology (compliment → problem → solution)
- **Personalization**: Restaurant name, Google rating, location, specialties
- **Gmail Integration**: Drafts created via Gmail API with inline mockup images
- **Signature**: Sandra Alias - Cactus Publicidad (info@cactuspublicidad.com)
- **Price Range**: €3.000-€5.000 for complete redesign project

### Step 5: Notion Tracking ✅
- **Database**: Lanzarote Restaurant Campaign (ID: `33aa0ecebc2381838f76e4201a98c06e`)
- **Status Tracking**: Lead → Redesign Ready → Mockup Generated → Pitched → Closed
- **Mockup Metadata**: Stitch project IDs, design specs, file locations
- **Gmail Integration**: Draft IDs linked to Notion pages

## 📧 Contact Info

| Status | Count | Description |
|--------|-------|-------------|
| Real emails | 13 | Direct contact addresses |
| Suggested emails | 20 | info@, contact@, reservas@ |
| Owner names | 1 | Sebastyan Nechifor (Atlantico Lounge) |
| Phone numbers | 101 | Available for calling |

## 🎯 Top 10 Qualified Leads

| Restaurant | Rating | Score | Issues |
|-----------|--------|-------|--------|
| Sabores Tapas | ⭐ 4.9 | 0/100 | No mobile, no meta |
| Antonio Restaurante | ⭐ 4.9 | 0/100 | No mobile, no meta |
| La Cabaña Macher | ⭐ 4.8 | 0/100 | No mobile, no meta |
| Montmartre Bistro | ⭐ 4.8 | 0/100 | No mobile, no meta |
| Casa Cabana | ⭐ 4.8 | 0/100 | No mobile, no meta |
| Citurna Casual Food | ⭐ 4.8 | 0/100 | No mobile, no meta |
| La Despensa De Maria | ⭐ 4.7 | 0/100 | No mobile, no meta |
| Pride of India | ⭐ 4.7 | 0/100 | No mobile, no meta |
| Restaurante La Chalana | ⭐ 4.6 | 0/100 | No mobile, no meta |
| Restaurant Casa Carlos | ⭐ 4.6 | 0/100 | No mobile, no meta |

## 🔧 Tech Stack

- **Node.js** - Scripts and automation
- **Puppeteer** - Website screenshots
- **Apify** - Google Maps scraping
- **Notion API** - Database management
- **Tailwind CSS** - Redesign mockups

## 📝 Notion Database

- **Database ID**: `33aa0ece-bc23-8183-8f76-e4201a98c06e`
- **Properties**: Name, Address, Phone, Website, Location, Category, Web Rating, Status, Notes, Email
- **Status options**: Lead, Contacted, Redesign Ready, Pitched

## 📅 Timeline

- **2026-04-06**: Project started
- **2026-04-06**: Scraping completed (107 restaurants)
- **2026-04-06**: Website analysis completed (35 qualified leads)
- **2026-04-06**: Redesign mockups created (10 restaurants)
- **2026-04-13**: **STITCH AI BREAKTHROUGH** - Professional designs generated
- **2026-04-13**: **SPANISH SALES TEMPLATE** - Complete email system created
- **2026-04-13**: **BERRUGO PILOT** - First professional mockup + draft ready

## 🎯 Current Status (2026-04-13)

### ✅ Completed:
1. **Berrugo Tapas Bar** - Professional Stitch mockup generated (7.8MB)
2. **Spanish Sales Template** - Complete email system with psychology
3. **Gmail Integration** - Drafts created via API with inline images
4. **Notion Tracking** - Database updated with mockup status
5. **Workflow Documentation** - Complete Stitch MCP process documented

### 🚀 Ready for Launch:
- **Berrugo Draft**: Ready in Gmail (ID: `r-93682901202180135`)
- **Subject**: "Mejore la imagen de su restaurante y genere más Reservas - rediseño web"
- **To**: info@berrugotapasbar.com
- **Mockup**: 7.8MB professional Stitch design embedded
- **Signature**: Sandra Alias - Cactus Publicidad

### 📋 Next Actions:
1. **Send Berrugo email** - Pilot campaign launch
2. **Generate 4 more designs** - Casa Carlos, El Faro, Taberna del Pintxo, La Carmencita
3. **Create email drafts** for each restaurant
4. **Launch staggered campaign** - 1 email every 30-60 minutes
5. **Track responses** in Notion + follow-up system

### 🔧 Technical Workflow:
```
1. Stitch MCP: npx @_davideast/stitch-mcp tool generate_screen_from_text
2. Download HTML: curl -sL [downloadUrl] -o redesign.html
3. Render HQ screenshot: Puppeteer (2880×6908px)
4. Create email: Spanish template + mockup
5. Gmail API: Create draft with inline image
6. Notion API: Update status to "Mockup Generated"
```

### 📊 Expected Results:
- **Response Rate**: 20-30% (based on personalized mockups)
- **Conversion Rate**: 5-10% to paid projects
- **Revenue Potential**: €3.000-€5.000 per project
- **Pipeline Value**: €90.000-€150.000 (30 projects)

---

*Campaign ready for launch - Berrugo pilot email awaiting send confirmation*

---

*Built with ❤️ for the Lanzarote restaurant community*
