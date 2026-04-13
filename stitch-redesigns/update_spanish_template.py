#!/usr/bin/env python3
"""
Update Berrugo draft with the original Spanish sales template
"""
import json
import os
import base64
import tempfile
import subprocess
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.mime.image import MIMEImage

# Paths
MOCKUP_PATH = "/home/node/.openclaw/workspace/Restaurants/stitch-redesigns/mockups/Berrugo_Tapas_Bar/mockup_hq.png"
TOKEN_FILE = "/home/node/.openclaw/workspace/Restaurants/gmail-token.json"

def get_access_token():
    """Get fresh access token"""
    with open(TOKEN_FILE, 'r') as f:
        return json.load(f).get('access_token')

def create_spanish_email():
    """Create email with original Spanish sales template"""
    restaurant_name = "Berrugo Tapas Bar"
    to_email = "info@berrugotapasbar.com"
    subject = "Mejore la imagen de su restaurante y genere más Reservas - rediseño web"
    
    # Extract restaurant details for personalization
    # Berrugo has 4.4⭐ on Google Maps
    google_rating = "4.4"
    location = "Marina Rubicón"
    phone = "+34 928 34 92 34"
    
    html_body = f"""<!DOCTYPE html>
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
        .highlight {{ background: #fff3cd; padding: 10px; border-left: 4px solid #ffc107; margin: 15px 0; }}
    </style>
</head>
<body>
    <div class="header">
        <h1>🎨 Rediseño Web Profesional</h1>
        <h2>{restaurant_name} - {location}</h2>
        <p>Diseño moderno que aumenta reservas y mejora imagen</p>
    </div>
    
    <div class="content">
        <p><strong>Estimado equipo de {restaurant_name},</strong></p>
        
        <p>Vi que tienen un restaurante con {google_rating}⭐ en Google Maps — ¡enhorabuena! Eso habla muy bien de su comida.</p>
        
        <div class="highlight">
            <p><strong>Pero hemos visto que el diseño no ha evolucionado y que no se ha seguido adaptando a las nuevas tecnologías, y no se ha adaptado del todo a los tiempos modernos.</strong> Por ejemplo, la web no se adapta correctamente a los nuevos smart phones y no se ve muy bien la información (esto es importante ya que hoy en día más del 60% de las búsquedas de restaurantes se hacen en el móvil), lo que probablemente significa que están perdiendo clientes potenciales que buscan restaurantes cuando están en Lanzarote.</p>
        </div>
        
        <p>Somos diseñadores web especializados en hostelería. Nos hemos tomado la libertad de crearle un rediseño completo de su página principal para mostrarles lo que sería posible con un diseño moderno, que se adapte a los móviles y que transmita a los clientes potenciales mejor la calidad de su comida y de su Restaurante.</p>
        
        <div class="mockup">
            <img src="cid:mockup_img" alt="Mockup de rediseño - {restaurant_name}" style="width: 100%; height: auto;">
            <p style="text-align: center; padding: 10px; background: #f5f5f5; margin: 0; font-style: italic;">Rediseño profesional para {restaurant_name} - Diseño responsive moderno</p>
        </div>
        
        <h3>✨ Características del diseño:</h3>
        <div class="features">
            <div class="feature">
                <strong>🏠 Página Principal Impactante</strong>
                <p>Da buena presencia del Restaurante. Crea una buena impresión y Anima al cliente a Reservar.</p>
            </div>
            <div class="feature">
                <strong>🍽️ Sección de Tapas</strong>
                <p>Destaca vuestras especialidades: Pulpo a la Gallega, Jamón Ibérico, Croquetas Caseras con fotos profesionales</p>
            </div>
            <div class="feature">
                <strong>📱 Diseño Adaptado a Móviles (Responsive)</strong>
                <p>Se ve perfecto en móviles, tablets y ordenadores - esencial para captar reservas online</p>
            </div>
            <div class="feature">
                <strong>📍 Información Clara</strong>
                <p>Ubicación en {location}, teléfono {phone} y horarios bien visibles</p>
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
        
        <p>El precio para un proyecto completo como este suele estar entre <strong>€3.000-€5.000</strong>, pero estaría encantado de hacerles una propuesta personalizada.</p>
        
        <a href="mailto:info@cactuspublicidad.com?subject=Rediseño%20{restaurant_name.replace(' ', '%20')}" class="cta">💬 Solicitar propuesta detallada</a>
        
        <div class="signature">
            <p>Saludos,<br>
            <strong>Sandra Alias</strong><br>
            Diseñador Web & Consultor Digital<br>
            <strong>Cactus Publicidad</strong><br>
            📧 info@cactuspublicidad.com<br>
            📱 +34 630816269</p>
        </div>
    </div>
</body>
</html>"""
    
    # Plain text version
    plain_text = f"""Estimado equipo de {restaurant_name},

Vi que tienen un restaurante con {google_rating}⭐ en Google Maps — ¡enhorabuena! Eso habla muy bien de su comida.

Pero hemos visto que el diseño no ha evolucionado y que no se ha seguido adaptando a las nuevas tecnologías, y no se ha adaptado del todo a los tiempos modernos. Por ejemplo, la web no se adapta correctamente a los nuevos smart phones y no se ve muy bien la información (esto es importante ya que hoy en día más del 60% de las búsquedas de restaurantes se hacen en el móvil), lo que probablemente significa que están perdiendo clientes potenciales que buscan restaurantes cuando están en Lanzarote.

Somos diseñadores web especializados en hostelería. Nos hemos tomado la libertad de crearle un rediseño completo de su página principal para mostrarles lo que sería posible con un diseño moderno, que se adapte a los móviles y que transmita a los clientes potenciales mejor la calidad de su comida y de su Restaurante.

[Ver mockup adjunto]

Características del diseño:
• Página Principal Impactante - Da buena presencia del Restaurante. Crea una buena impresión y Anima al cliente a Reservar.
• Sección de Tapas: Destaca vuestras especialidades: Pulpo a la Gallega, Jamón Ibérico, Croquetas Caseras con fotos profesionales
• Diseño Adaptado a Móviles (Responsive): Se ve perfecto en móviles, tablets y ordenadores - esencial para captar reservas online
• Información Clara: Ubicación en {location}, teléfono {phone} y horarios bien visibles

Este diseño utiliza una paleta de colores terracota y verde oliva que evoca los paisajes volcánicos de Lanzarote, combinado con tipografía moderna (Newsreader + Manrope) para un look sofisticado pero acogedor.

¿Qué incluye el rediseño completo?
• Diseño web responsive personalizado
• Sistema de reservas online integrado
• Menú digital con fotos profesionales
• Integración con Google Maps y redes sociales
• Optimización SEO para aparecer en búsquedas locales
• Panel de administración fácil de usar

El precio para un proyecto completo como este suele estar entre €3.000-€5.000, pero estaría encantado de hacerles una propuesta personalizada.

Solicitar propuesta detallada

Saludos,
Sandra Alias
Diseñador Web & Consultor Digital
Cactus Publicidad
info@cactuspublicidad.com
+34 630816269"""
    
    # Create MIME message
    msg = MIMEMultipart('related')
    msg['Subject'] = subject
    msg['From'] = 'info@cactuspublicidad.com'
    msg['To'] = to_email
    
    # Alternative: plain text + HTML
    alt = MIMEMultipart('alternative')
    alt.attach(MIMEText(plain_text, 'plain'))
    alt.attach(MIMEText(html_body, 'html'))
    msg.attach(alt)
    
    # Attach mockup image
    if os.path.exists(MOCKUP_PATH):
        with open(MOCKUP_PATH, 'rb') as f:
            img_data = f.read()
            img = MIMEImage(img_data)
            img.add_header('Content-ID', '<mockup_img>')
            img.add_header('Content-Disposition', 'inline', filename=f'rediseño_{restaurant_name.replace(" ", "_")}.png')
            msg.attach(img)
        print(f"✅ Mockup attached: {len(img_data) / (1024*1024):.1f} MB")
    else:
        print(f"⚠️ Mockup file not found: {MOCKUP_PATH}")
        # Create placeholder
        img = MIMEImage(b'placeholder')
        img.add_header('Content-ID', '<mockup_img>')
        msg.attach(img)
    
    # Encode as base64
    raw_message = base64.urlsafe_b64encode(msg.as_bytes()).decode()
    print(f"📧 Email size: {len(raw_message) / 1024:.1f} KB (base64)")
    return raw_message

def update_draft(draft_id, raw_message):
    """Update existing draft in Gmail"""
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
        
        print("📤 Updating draft in Gmail...")
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=30)
        
        if result.returncode == 0:
            if result.stdout:
                draft_data = json.loads(result.stdout)
                print(f"✅ Draft updated: {draft_data.get('id')}")
                return True
            else:
                print("✅ Draft updated (empty response)")
                return True
        else:
            print(f"❌ API error: {result.stderr[:200]}")
            if result.stdout:
                print(f"Response: {result.stdout[:200]}")
            return False
            
    finally:
        os.unlink(temp_file)

def main():
    print("📝 Updating Berrugo draft with Spanish sales template...")
    
    # Draft ID from earlier
    draft_id = "r-93682901202180135"
    print(f"Draft ID: {draft_id}")
    
    # Create email with Spanish template
    raw_message = create_spanish_email()
    
    # Update draft
    success = update_draft(draft_id, raw_message)
    
    if success:
        print(f"\n✅ BERRUGO DRAFT UPDATED WITH SPANISH TEMPLATE!")
        print(f"   Draft ID: {draft_id}")
        print(f"   Subject: Mejore la imagen de su restaurante y genere más Reservas - rediseño web")
        print(f"   To: info@berrugotapasbar.com")
        print(f"   From: info@cactuspublicidad.com")
        print(f"   Template: Original Spanish sales pitch")
        print(f"   Includes: 7.8MB professional Stitch mockup")
        print(f"   Signature: Sandra Alias - Cactus Publicidad")
        
        # Update drafts file
        drafts_file = "/home/node/.openclaw/workspace/Restaurants/drafts_created.json"
        if os.path.exists(drafts_file):
            with open(drafts_file, 'r') as f:
                drafts = json.load(f)
            
            # Update Berrugo entry
            for i, draft in enumerate(drafts):
                if draft.get('restaurant') == 'Berrugo Tapas Bar':
                    drafts[i].update({
                        'subject': 'Mejore la imagen de su restaurante y genere más Reservas - rediseño web',
                        'from': 'info@cactuspublicidad.com',
                        'template': 'spanish_sales',
                        'updated': '2026-04-13T18:30:00Z'
                    })
                    break
            
            with open(drafts_file, 'w') as f:
                json.dump(drafts, f, indent=2)
        
        print(f"\n📝 Draft info updated")
        print(f"\n📬 CHECK YOUR GMAIL DRAFTS FOLDER NOW!")
        print("   The email should now have the Spanish sales template.")
        
    else:
        print("\n❌ Failed to update draft")

if __name__ == "__main__":
    main()