#!/usr/bin/env python3
"""
Create Berrugo Tapas Bar draft in Gmail from scratch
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
MOCKUP_PATH = "/home/node/.openclaw/workspace/Restaurants/stitch-redesigns/mockups/Berrugo_Tapas_Bar/mockup_hq.png"
TOKEN_FILE = "/home/node/.openclaw/workspace/Restaurants/gmail-token.json"
CREDS_FILE = "/home/node/.openclaw/workspace/Restaurants/gmail-credentials.json"

def refresh_token_if_needed():
    """Refresh Gmail token if expired"""
    with open(TOKEN_FILE, 'r') as f:
        token_data = json.load(f)
    
    access_token = token_data.get('access_token')
    refresh_token = token_data.get('refresh_token')
    
    # Test token
    cmd = [
        'curl', '-s',
        'https://gmail.googleapis.com/gmail/v1/users/me/profile',
        '-H', f'Authorization: Bearer {access_token}'
    ]
    
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        print("🔄 Token expired, refreshing...")
        
        with open(CREDS_FILE, 'r') as f:
            creds = json.load(f)
        
        refresh_cmd = [
            'curl', '-s',
            'https://oauth2.googleapis.com/token',
            '-d', f'client_id={creds["installed"]["client_id"]}',
            '-d', f'client_secret={creds["installed"]["client_secret"]}',
            '-d', f'refresh_token={refresh_token}',
            '-d', 'grant_type=refresh_token'
        ]
        
        refresh_result = subprocess.run(refresh_cmd, capture_output=True, text=True)
        if refresh_result.returncode == 0:
            new_token = json.loads(refresh_result.stdout)
            token_data.update(new_token)
            token_data['refresh_token'] = refresh_token  # Keep original
            
            with open(TOKEN_FILE, 'w') as f:
                json.dump(token_data, f, indent=2)
            
            print("✅ Token refreshed")
            return token_data.get('access_token')
    
    return access_token

def create_email():
    """Create MIME email with inline mockup"""
    subject = "Mockup profesional de rediseño web para Berrugo Tapas Bar"
    to_email = "info@berrugotapasbar.com"
    
    html_body = """<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Rediseño Web - Berrugo Tapas Bar</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #9b3f24 0%, #bb5739 100%); color: white; padding: 30px; border-radius: 10px 10px 0 0; }
        .content { padding: 30px; background: #f9f9f9; border-radius: 0 0 10px 10px; }
        .mockup { margin: 20px 0; border: 1px solid #ddd; border-radius: 8px; overflow: hidden; }
        .cta { background: #9b3f24; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; display: inline-block; margin: 20px 0; }
        .features { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin: 30px 0; }
        .feature { background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
        .signature { margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; }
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
</html>"""
    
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
    
    # Attach mockup image
    if os.path.exists(MOCKUP_PATH):
        with open(MOCKUP_PATH, 'rb') as f:
            img = MIMEImage(f.read())
            img.add_header('Content-ID', '<mockup_img>')
            img.add_header('Content-Disposition', 'inline', filename='berrugo_redesign_mockup.png')
            msg.attach(img)
    else:
        print(f"⚠️ Mockup file not found: {MOCKUP_PATH}")
    
    # Encode as base64
    raw_message = base64.urlsafe_b64encode(msg.as_bytes()).decode()
    return raw_message

def create_draft(raw_message):
    """Create new draft in Gmail"""
    access_token = refresh_token_if_needed()
    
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
        # Create draft via Gmail API
        cmd = [
            'curl', '-s', '-X', 'POST',
            'https://gmail.googleapis.com/gmail/v1/users/me/drafts',
            '-H', f'Authorization: Bearer {access_token}',
            '-H', 'Content-Type: application/json',
            '-d', f'@{temp_file}'
        ]
        
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=30)
        
        if result.returncode == 0:
            draft_data = json.loads(result.stdout)
            draft_id = draft_data.get('id')
            print(f"✅ Draft created successfully: {draft_id}")
            
            # Save draft info
            draft_info = {
                "restaurant": "Berrugo Tapas Bar",
                "draft_id": draft_id,
                "to": "info@berrugotapasbar.com",
                "subject": "Mockup profesional de rediseño web para Berrugo Tapas Bar",
                "created": "2026-04-13T14:20:00Z"
            }
            
            # Update or create drafts file
            drafts_file = "/home/node/.openclaw/workspace/Restaurants/drafts_created.json"
            if os.path.exists(drafts_file):
                with open(drafts_file, 'r') as f:
                    drafts = json.load(f)
            else:
                drafts = []
            
            # Remove any existing Berrugo draft
            drafts = [d for d in drafts if 'Berrugo' not in d.get('restaurant', '')]
            drafts.append(draft_info)
            
            with open(drafts_file, 'w') as f:
                json.dump(drafts, f, indent=2)
            
            print(f"📝 Draft info saved to: {drafts_file}")
            return True, draft_id
        else:
            print(f"❌ Failed to create draft: {result.stderr}")
            return False, None
            
    finally:
        os.unlink(temp_file)

def main():
    print("📧 Creating Berrugo Tapas Bar draft in Gmail...")
    
    # Create email
    print("✍️ Creating email with professional mockup...")
    raw_message = create_email()
    
    # Create draft
    print("📤 Creating draft in Gmail...")
    success, draft_id = create_draft(raw_message)
    
    if success:
        print(f"\n✅ Berrugo draft created successfully!")
        print(f"   Draft ID: {draft_id}")
        print(f"   To: info@berrugotapasbar.com")
        print(f"   Subject: Mockup profesional de rediseño web para Berrugo Tapas Bar")
        print(f"   Mockup: 7.8MB professional Stitch design")
        print("\n📬 Check your Gmail Drafts folder now!")
    else:
        print("\n❌ Failed to create draft")

if __name__ == "__main__":
    main()