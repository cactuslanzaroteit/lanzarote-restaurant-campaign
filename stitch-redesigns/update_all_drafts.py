#!/usr/bin/env python3
"""
Update all restaurant email drafts with Stitch mockups
"""
import json
import os
import base64
import tempfile
import subprocess
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.mime.image import MIMEImage
from pathlib import Path

# Paths
MOCKUPS_DIR = "/home/node/.openclaw/workspace/Restaurants/stitch-redesigns/mockups"
TOKEN_FILE = "/home/node/.openclaw/workspace/Restaurants/gmail-token.json"
DRAFTS_FILE = "/home/node/.openclaw/workspace/Restaurants/drafts_created.json"

def get_access_token():
    """Get Gmail API access token from token file"""
    with open(TOKEN_FILE, 'r') as f:
        token_data = json.load(f)
    return token_data.get('access_token')

def load_restaurant_metadata(restaurant_name):
    """Load metadata for a restaurant"""
    safe_name = restaurant_name.replace(' ', '_')
    metadata_path = os.path.join(MOCKUPS_DIR, safe_name, 'metadata.json')
    
    if os.path.exists(metadata_path):
        with open(metadata_path, 'r') as f:
            return json.load(f)
    return None

def create_email_for_restaurant(restaurant_name, mockup_path, metadata):
    """Create email HTML with restaurant-specific details"""
    
    # Extract details from metadata or use defaults
    cuisine = metadata.get('cuisine', 'restaurante') if metadata else 'restaurante'
    design_system = metadata.get('design_system', 'diseño moderno') if metadata else 'diseño moderno'
    color_palette = metadata.get('color_palette', ['colores cálidos']) if metadata else ['colores cálidos']
    
    colors_str = ' y '.join(color_palette) if isinstance(color_palette, list) else color_palette
    
    html_body = f"""
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Rediseño Web - {restaurant_name}</title>
    <style>
        body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; }}
        .header {{ background: linear-gradient(135deg, #9b3f24 0%, #bb5739 100%); color: white; padding: 30px; border-radius: 10px 10px 0 0; }}
        .content {{ padding: 30px; background: #f9f9f9; border-radius: 0 0 10px 10px; }}
        .mockup {{ margin: 20px 0; border: 1px solid #ddd; border-radius: 8px; overflow: hidden; }}
        .cta {{ background: #9b3f24; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; display: inline-block; margin: 20px 0; }}
        .features {{ display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin: 30px 0; }}
        .feature {{ background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }}
        .signature {{ margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; }}
    </style>
</head>
<body>
    <div class="header">
        <h1>🎨 Rediseño Web Profesional</h1>
        <h2>{restaurant_name}</h2>
        <p>Diseño moderno para destacar en Lanzarote</p>
    </div>
    
    <div class="content">
        <p>Hola equipo de {restaurant_name},</p>
        
        <p>Me llamo [Tu Nombre] y soy diseñador web especializado en restaurantes de Lanzarote. He creado un mockup profesional para mostrar cómo podría verse una versión moderna de vuestra web:</p>
        
        <div class="mockup">
            <img src="cid:mockup_img" alt="Mockup de rediseño - {restaurant_name}" style="width: 100%; height: auto;">
            <p style="text-align: center; padding: 10px; background: #f5f5f5; margin: 0; font-style: italic;">Diseño "{design_system}" - {colors_str}</p>
        </div>
        
        <h3>✨ Características del diseño:</h3>
        <div class="features">
            <div class="feature">
                <strong>🏠 Hero Impactante</strong>
                <p>Nombre destacado con tagline atractivo y botón prominente "Reservar Mesa" para aumentar conversiones</p>
            </div>
            <div class="feature">
                <strong>🍽️ Sección de Platos</strong>
                <p>Destaca vuestras especialidades con fotos profesionales que hacen la boca agua</p>
            </div>
            <div class="feature">
                <strong>📱 Diseño Responsive</strong>
                <p>Se ve perfecto en móviles, tablets y ordenadores - esencial para captar reservas online</p>
            </div>
            <div class="feature">
                <strong>📍 Información Clara</strong>
                <p>Ubicación, teléfono y horarios bien visibles para que los clientes os encuentren fácilmente</p>
            </div>
        </div>
        
        <p>Este diseño está optimizado específicamente para {cuisine.lower()}, utilizando una paleta de colores que evoca la esencia canaria y tipografía moderna para un look sofisticado pero acogedor.</p>
        
        <p><strong>¿Qué incluye el rediseño completo?</strong></p>
        <ul>
            <li>Diseño web responsive personalizado para {restaurant_name}</li>
            <li>Sistema de reservas online integrado</li>
            <li>Menú digital con fotos profesionales</li>
            <li>Integración con Google Maps y redes sociales</li>
            <li>Optimización SEO para aparecer en búsquedas locales de Lanzarote</li>
            <li>Panel de administración fácil de usar</li>
            <li>Soporte técnico y mantenimiento</li>
        </ul>
        
        <p>El precio para un proyecto completo como este suele estar entre €3.000-€5.000, dependiendo de las funcionalidades específicas. Estaría encantado de hacerles una propuesta personalizada sin compromiso.</p>
        
        <a href="mailto:cactuslanzaroteit@gmail.com?subject=Rediseño%20{restaurant_name.replace(' ', '%20')}" class="cta">💬 Solicitar propuesta detallada</a>
        
        <div class="signature">
            <p>Saludos,<br>
            <strong>[Tu Nombre]</strong><br>
            Diseñador Web & Consultor Digital<br>
            Especializado en Restaurantes de Lanzarote<br>
            📧 cactuslanzaroteit@gmail.com<br>
            📱 +34 [Tu Teléfono]</p>
        </div>
    </div>
</body>
</html>
"""
    
    return html_body

def create_mime_email(to_email, subject, html_body, mockup_path):
    """Create MIME email with inline mockup"""
    msg = MIMEMultipart('related')
    msg['Subject'] = subject
    msg['From'] = 'cactuslanzaroteit@gmail.com'
    msg['To'] = to_email
    
    # Alternative: plain text + HTML
    alt = MIMEMultipart('alternative')
    alt.attach(MIMEText(
        f"Hola equipo,\n\n"
        f"Te envío un mockup profesional de rediseño web para {to_email.split('@')[0]}.\n\n"
        f"Es un diseño moderno optimizado para restaurantes de Lanzarote.\n\n"
        f"Incluye: Hero impactante, sección de platos destacados, diseño responsive, "
        f"información clara de ubicación y contacto, optimización SEO local.\n\n"
        f"Precio estimado: €3.000-€5.000 para proyecto completo.\n\n"
        f"Ver diseño en HTML o responder a este email para más detalles.\n\n"
        f"Saludos,\n[Tu Nombre]\nDiseñador Web - Especializado en Restaurantes Lanzarote",
        'plain'
    ))
    alt.attach(MIMEText(html_body, 'html'))
    msg.attach(alt)
    
    # Attach mockup image
    if os.path.exists(mockup_path):
        with open(mockup_path, 'rb') as f:
            img = MIMEImage(f.read())
            img.add_header('Content-ID', '<mockup_img>')
            img.add_header('Content-Disposition', 'inline', filename=f'{to_email.split("@")[0]}_redesign.png')
            msg.attach(img)
    
    return base64.urlsafe_b64encode(msg.as_bytes()).decode()

def update_gmail_draft(draft_id, raw_message):
    """Update existing Gmail draft"""
    access_token = get_access_token()
    
    # Create temp file with payload
    with tempfile.NamedTemporaryFile(mode='w', suffix='.json', delete=False) as f:
        payload = {
            "message": {
                "raw": raw_message
            }
        }
        json.dump(payload, f)
        temp_file = f.name
    
    try:
        # Update draft via Gmail API
        cmd = [
            'curl', '-s', '-X', 'PUT',
            f'https://gmail.googleapis.com/gmail/v1/users/me/drafts/{draft_id}',
            '-H', f'Authorization: Bearer {access_token}',
            '-H', 'Content-Type: application/json',
            '-d', f'@{temp_file}'
        ]
        
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=30)
        
        if result.returncode == 0:
            return True, None
        else:
            return False, result.stderr
            
    finally:
        os.unlink(temp_file)

def main():
    print("📧 Updating all restaurant drafts with Stitch mockups")
    
    # Load existing drafts
    with open(DRAFTS_FILE, 'r') as f:
        drafts = json.load(f)
    
    print(f"Found {len(drafts)} existing drafts")
    
    updated = 0
    skipped = 0
    failed = 0
    
    for draft in drafts:
        restaurant_name = draft.get('restaurant', '')
        draft_id = draft.get('draft_id')
        to_email = draft.get('to', '')
        
        if not restaurant_name or not draft_id:
            print(f"⚠️ Skipping invalid draft: {draft}")
            skipped += 1
            continue
        
        # Check if we have a mockup for this restaurant
        safe_name = restaurant_name.replace(' ', '_')
        mockup_dir = os.path.join(MOCKUPS_DIR, safe_name)
        mockup_path = os.path.join(mockup_dir, 'mockup_hq.png')
        
        if not os.path.exists(mockup_path):
            print(f"⏭️ Skipping {restaurant_name} - no mockup found")
            skipped += 1
            continue
        
        print(f"\n🔄 Processing {restaurant_name}...")
        print(f"   Draft: {draft_id}")
        print(f"   Email: {to_email}")
        
        # Load metadata
        metadata = load_restaurant_metadata(restaurant_name)
        
        # Create email
        try:
            html_body = create_email_for_restaurant(restaurant_name, mockup_path, metadata)
            subject = f"Mockup profesional de rediseño web para {restaurant_name}"
            raw_message = create_mime_email(to_email, subject, html_body, mockup_path)
            
            # Update draft
            success, error = update_gmail_draft(draft_id, raw_message)
            
            if success:
                print(f"   ✅ Draft updated successfully")
                updated += 1
                
                # Update metadata with draft info
                if metadata:
                    metadata['gmail_draft_id'] = draft_id
                    metadata['status'] = 'draft_updated'
                    metadata['updated_date'] = '2026-04-13T13:40:00Z'
                    
                    metadata_path = os.path.join(mockup_dir, 'metadata.json')
                    with open(metadata_path, 'w') as f:
                        json.dump(metadata, f, indent=2)
            else:
                print(f"   ❌ Failed to update draft: {error[:100]}")
                failed += 1
                
        except Exception as e:
            print(f"   ❌ Error: {str(e)[:100]}")
            failed += 1
    
    # Summary
    print(f"\n{'='*50}")
    print("📊 UPDATE SUMMARY")
    print(f"{'='*50}")
    print(f"✅ Updated: {updated}")
    print(f"⏭️ Skipped (no mockup): {skipped}")
    print(f"❌ Failed: {failed}")
    print(f"📁 Total drafts: {len(drafts)}")
    
    if updated > 0:
        print(f"\n🎉 {updated} drafts updated with professional Stitch mockups!")
        print("Check Gmail Drafts folder to review and send.")
    
    # Save update report
    report = {
        "update_date": "2026-04-13T13:40:00Z",
        "updated_count": updated,
        "skipped_count": skipped,
        "failed_count": failed,
        "total_drafts": len(drafts)
    }
    
    report_path = os.path.join(MOCKUPS_DIR, 'update_report.json')
    with open(report_path, 'w') as f:
        json.dump(report, f, indent=2)
    
    print(f"\n📄 Report saved to: {report_path}")

if __name__ == "__main__":
    main()