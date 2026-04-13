#!/usr/bin/env python3
"""
Update Berrugo Tapas Bar Gmail draft with Stitch-generated mockup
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
MOCKUP_PATH = "/home/node/.openclaw/workspace/Restaurants/stitch-redesigns/Berrugo_Tapas_Bar_mockup_hq.png"
TOKEN_FILE = "/home/node/.openclaw/workspace/Restaurants/gmail-token.json"
DRAFTS_FILE = "/home/node/.openclaw/workspace/Restaurants/drafts_created.json"

def get_access_token():
    """Get Gmail API access token from token file"""
    with open(TOKEN_FILE, 'r') as f:
        token_data = json.load(f)
    return token_data.get('access_token')

def create_email_with_mockup():
    """Create MIME email with inline mockup image"""
    # Email content
    subject = "Mockup profesional de rediseño web para Berrugo Tapas Bar"
    to_email = "info@berrugotapasbar.com"
    
    html_body = f"""
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Rediseño Web - Berrugo Tapas Bar</title>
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
        <h2>Berrugo Tapas Bar - Marina Rubicón</h2>
        <p>Diseño moderno que refleja la esencia canaria</p>
    </div>
    
    <div class="content">
        <p>Hola equipo de Berrugo Tapas Bar,</p>
        
        <p>Me llamo [Tu Nombre] y soy diseñador web especializado en restaurantes de Lanzarote. He creado un mockup profesional para mostrar cómo podría verse una versión moderna de vuestra web:</p>
        
        <div class="mockup">
            <img src="cid:mockup_img" alt="Mockup de rediseño - Berrugo Tapas Bar" style="width: 100%; height: auto;">
            <p style="text-align: center; padding: 10px; background: #f5f5f5; margin: 0; font-style: italic;">Diseño "Volcanic Artisan" - Terracota y verde oliva</p>
        </div>
        
        <h3>✨ Características del diseño:</h3>
        <div class="features">
            <div class="feature">
                <strong>🏠 Hero Impactante</strong>
                <p>Nombre "Berrugo" con tagline "Sabores Tradicionales en el Corazón de Lanzarote" y botón prominente "Reservar Mesa"</p>
            </div>
            <div class="feature">
                <strong>🍽️ Sección de Tapas</strong>
                <p>Destaca vuestras especialidades: Pulpo a la Gallega, Jamón Ibérico, Croquetas Caseras con fotos profesionales</p>
            </div>
            <div class="feature">
                <strong>📱 Diseño Responsive</strong>
                <p>Se ve perfecto en móviles, tablets y ordenadores - esencial para captar reservas online</p>
            </div>
            <div class="feature">
                <strong>📍 Información Clara</strong>
                <p>Ubicación en Marina Rubicón, teléfono +34 928 34 92 34 y horarios bien visibles</p>
            </div>
        </div>
        
        <p>Este diseño utiliza una paleta de colores terracota y verde oliva que evoca los paisajes volcánicos de Lanzarote, combinado con tipografía moderna (Newsreader + Manrope) para un look sofisticado pero acogedor.</p>
        
        <p><strong>¿Qué incluye el rediseño completo?</strong></p>
        <ul>
            <li>Diseño web responsive personalizado</li>
            <li>Sistema de reservas online integrado</li>
            <li>Menú digital con fotos profesionales</li>
            <li>Integración con Google Maps y redes sociales</li>
            <li>Optimización SEO para aparecer en búsquedas locales</li>
            <li>Panel de administración fácil de usar</li>
        </ul>
        
        <p>El precio para un proyecto completo como este suele estar entre €3.000-€5.000, pero estaría encantado de hacerles una propuesta personalizada.</p>
        
        <a href="mailto:cactuslanzaroteit@gmail.com?subject=Rediseño Berrugo Tapas Bar" class="cta">💬 Solicitar propuesta detallada</a>
        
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
    
    # Create MIME message
    msg = MIMEMultipart('related')
    msg['Subject'] = subject
    msg['From'] = 'cactuslanzaroteit@gmail.com'
    msg['To'] = to_email
    
    # Alternative: plain text + HTML
    alt = MIMEMultipart('alternative')
    alt.attach(MIMEText(
        "Hola equipo de Berrugo Tapas Bar,\n\n"
        "Te envío un mockup profesional de rediseño web para vuestro restaurante. "
        "Es un diseño moderno con paleta terracota/verde oliva que refleja la esencia canaria.\n\n"
        "Incluye: Hero impactante, sección de tapas destacadas, diseño responsive, "
        "información clara de ubicación y contacto.\n\n"
        "Precio estimado: €3.000-€5.000 para proyecto completo.\n\n"
        "Ver diseño en HTML o responder a este email para más detalles.\n\n"
        "Saludos,\n[Tu Nombre]\nDiseñador Web - Especializado en Restaurantes Lanzarote",
        'plain'
    ))
    alt.attach(MIMEText(html_body, 'html'))
    msg.attach(alt)
    
    # Attach mockup image with Content-ID
    with open(MOCKUP_PATH, 'rb') as f:
        img = MIMEImage(f.read())
        img.add_header('Content-ID', '<mockup_img>')
        img.add_header('Content-Disposition', 'inline', filename='berrugo_redesign_mockup.png')
        msg.attach(img)
    
    # Encode as base64
    raw_message = base64.urlsafe_b64encode(msg.as_bytes()).decode()
    return raw_message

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
            print(f"✅ Draft {draft_id} updated successfully")
            return True
        else:
            print(f"❌ Failed to update draft: {result.stderr}")
            return False
            
    finally:
        os.unlink(temp_file)

def main():
    print("🔄 Updating Berrugo Tapas Bar draft with Stitch mockup...")
    
    # Load draft info
    with open(DRAFTS_FILE, 'r') as f:
        drafts = json.load(f)
    
    berrugo_draft = None
    for draft in drafts:
        if 'Berrugo' in draft.get('restaurant', ''):
            berrugo_draft = draft
            break
    
    if not berrugo_draft:
        print("❌ No Berrugo draft found")
        return
    
    draft_id = berrugo_draft.get('draft_id')
    if not draft_id:
        print("❌ No draft ID found")
        return
    
    print(f"📧 Found draft: {draft_id}")
    print(f"   To: {berrugo_draft.get('to')}")
    print(f"   Subject: {berrugo_draft.get('subject')}")
    
    # Create updated email
    print("✍️ Creating email with professional mockup...")
    raw_message = create_email_with_mockup()
    
    # Update draft
    print(f"📤 Updating draft in Gmail...")
    success = update_gmail_draft(draft_id, raw_message)
    
    if success:
        print("\n✅ Berrugo draft updated with professional Stitch mockup!")
        print("   Check Gmail Drafts folder to review and send.")
    else:
        print("\n❌ Failed to update draft")

if __name__ == "__main__":
    main()