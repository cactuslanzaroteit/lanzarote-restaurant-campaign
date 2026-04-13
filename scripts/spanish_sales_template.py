#!/usr/bin/env python3
"""
Spanish Sales Template Generator for Restaurant Redesign Pitches
"""
import json
import os
from pathlib import Path

TEMPLATE = """Subject: Mejore la imagen de su restaurante y genere más Reservas - rediseño web

Estimado equipo de [{restaurant_name}],

Vi que tienen un restaurante con [{google_rating}]⭐ en Google Maps — ¡enhorabuena! Eso habla muy bien de su comida.

Pero hemos visto que el diseño no ha evolucionado y que no se ha seguido adaptando a las nuevas tecnologías, y no se ha adaptado del todo a los tiempos modernos. Por ejemplo, la web no se adapta correctamente a los nuevos smart phones y no se ve muy bien la información (esto es importante ya que hoy en día más del 60% de las búsquedas de restaurantes se hacen en el móvil), lo que probablemente significa que están perdiendo clientes potenciales que buscan restaurantes cuando están en Lanzarote.

Somos diseñadores web especializados en hostelería. Nos hemos tomado la libertad de crearle un rediseño completo de su página principal para mostrarles lo que sería posible con un diseño moderno, que se adapte a los móviles y que transmita a los clientes potenciales mejor la calidad de su comida y de su Restaurante.

[mockup]

✨ Características del diseño:
• Página Principal Impactante - Da buena presencia del Restaurante. Crea una buena impresión y Anima al cliente a Reservar.
• Sección de [{cuisine_section}]: Destaca vuestras especialidades: [{specialties}] con fotos profesionales
• Diseño Adaptado a Móviles (Responsive): Se ve perfecto en móviles, tablets y ordenadores - esencial para captar reservas online
• Información Clara: Ubicación en [{location}], teléfono [{phone}] y horarios bien visibles

Este diseño utiliza una paleta de colores [{color_palette}] que evoca los paisajes volcánicos de Lanzarote, combinado con tipografía moderna para un look sofisticado pero acogedor.

¿Qué incluye el rediseño completo?
• Diseño web responsive personalizado
• Sistema de reservas online integrado
• Menú digital con fotos profesionales
• Integración con Google Maps y redes sociales
• Optimización SEO para aparecer en búsquedas locales
• Panel de administración fácil de usar

El precio para un proyecto completo como este suele estar entre €3.000-€5.000, pero estaría encantado de hacerles una propuesta personalizada.

💬 Solicitar propuesta detallada

Saludos,
Sandra Alias
Diseñador Web & Consultor Digital
Cactus Publicidad
info@cactuspublicidad.com
+34 630816269"""

HTML_TEMPLATE = """<!DOCTYPE html>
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
                <strong>🍽️ Sección de {cuisine_section}</strong>
                <p>Destaca vuestras especialidades: {specialties} con fotos profesionales</p>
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
        
        <p>Este diseño utiliza una paleta de colores {color_palette} que evoca los paisajes volcánicos de Lanzarote, combinado con tipografía moderna para un look sofisticado pero acogedor.</p>
        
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
        
        <a href="mailto:info@cactuspublicidad.com?subject=Rediseño%20{restaurant_name_url}" class="cta">💬 Solicitar propuesta detallada</a>
        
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

def load_restaurant_data():
    """Load restaurant data from Notion or local files"""
    # This would ideally come from Notion API
    # For now, using sample data
    restaurants = [
        {
            "name": "Berrugo Tapas Bar",
            "email": "info@berrugotapasbar.com",
            "google_rating": "4.4",
            "location": "Marina Rubicón",
            "phone": "+34 928 34 92 34",
            "cuisine": "tapas",
            "cuisine_section": "Tapas",
            "specialties": "Pulpo a la Gallega, Jamón Ibérico, Croquetas Caseras",
            "color_palette": "terracota y verde oliva",
            "web_rating": 5
        },
        {
            "name": "Casa Carlos",
            "email": "info@casacarloslanzarote.com",
            "google_rating": "4.2",
            "location": "Los Valles",
            "phone": "+34 928 83 50 27",
            "cuisine": "canarian",
            "cuisine_section": "Platos Tradicionales",
            "specialties": "Conejo al Salmorejo, Papas Arrugadas, Queso de Cabra",
            "color_palette": "blanco roto, terracota y gris piedra",
            "web_rating": 3
        },
        {
            "name": "Restaurante El Faro",
            "email": "reservas@elfarolanzarote.com",
            "google_rating": "4.5",
            "location": "Playa Blanca",
            "phone": "+34 928 51 70 06",
            "cuisine": "seafood",
            "cuisine_section": "Pescados y Mariscos",
            "specialties": "Paella Marinera, Pulpo a la Gallega, Dorada a la Sal",
            "color_palette": "azul marino, blanco y arena",
            "web_rating": 4
        }
    ]
    return restaurants

def generate_email(restaurant):
    """Generate personalized email for a restaurant"""
    plain_text = TEMPLATE.format(
        restaurant_name=restaurant["name"],
        google_rating=restaurant["google_rating"],
        cuisine_section=restaurant["cuisine_section"],
        specialties=restaurant["specialties"],
        location=restaurant["location"],
        phone=restaurant["phone"],
        color_palette=restaurant["color_palette"]
    )
    
    html_text = HTML_TEMPLATE.format(
        restaurant_name=restaurant["name"],
        restaurant_name_url=restaurant["name"].replace(" ", "%20"),
        google_rating=restaurant["google_rating"],
        cuisine_section=restaurant["cuisine_section"],
        specialties=restaurant["specialties"],
        location=restaurant["location"],
        phone=restaurant["phone"],
        color_palette=restaurant["color_palette"]
    )
    
    return {
        "subject": "Mejore la imagen de su restaurante y genere más Reservas - rediseño web",
        "to": restaurant["email"],
        "from": "info@cactuspublicidad.com",
        "plain_text": plain_text,
        "html": html_text,
        "restaurant": restaurant["name"],
        "google_rating": restaurant["google_rating"],
        "web_rating": restaurant["web_rating"]
    }

def save_template_files():
    """Save template files for all restaurants"""
    output_dir = Path("/home/node/.openclaw/workspace/Restaurants/email_templates")
    output_dir.mkdir(exist_ok=True)
    
    restaurants = load_restaurant_data()
    
    print("📝 Generating Spanish sales templates for restaurants...")
    
    for restaurant in restaurants:
        email = generate_email(restaurant)
        
        # Save plain text version
        safe_name = restaurant["name"].replace(" ", "_")
        txt_file = output_dir / f"{safe_name}_email.txt"
        with open(txt_file, "w", encoding="utf-8") as f:
            f.write(email["plain_text"])
        
        # Save HTML version
        html_file = output_dir / f"{safe_name}_email.html"
        with open(html_file, "w", encoding="utf-8") as f:
            f.write(email["html"])
        
        print(f"✅ {restaurant['name']}:")
        print(f"   Email: {restaurant['email']}")
        print(f"   Google Rating: {restaurant['google_rating']}⭐")
        print(f"   Web Rating: {restaurant['web_rating']}/10")
        print(f"   Files: {txt_file.name}, {html_file.name}")
        print()
    
    # Save template metadata
    metadata = {
        "template_name": "Spanish Sales Pitch - Restaurant Redesign",
        "author": "Cactus Publicidad",
        "contact": "info@cactuspublicidad.com",
        "phone": "+34 630816269",
        "signature": "Sandra Alias",
        "price_range": "€3.000-€5.000",
        "generated_date": "2026-04-13T18:35:00Z",
        "restaurants_count": len(restaurants)
    }
    
    with open(output_dir / "template_metadata.json", "w", encoding="utf-8") as f:
        json.dump(metadata, f, indent=2, ensure_ascii=False)
    
    print(f"📁 Templates saved to: {output_dir}")
    print(f"📊 Total restaurants: {len(restaurants)}")
    print(f"📄 Metadata: template_metadata.json")

def main():
    print("🎨 Spanish Restaurant Redesign Email Template Generator")
    print("=" * 60)
    save_template_files()
    
    # Also create a quick reference
    print("\n📋 QUICK REFERENCE - Template Structure:")
    print("1. Subject: Fixed sales-focused subject")
    print("2. Greeting: Personalized with restaurant name")
    print("3. Compliment: Google Maps rating mention")
    print("4. Problem: Outdated design, not mobile-friendly")
    print("5. Solution: Our redesign service")
    print("6. Mockup: [placeholder for image]")
    print("7. Features: 4 key design benefits")
    print("8. What's included: 6 service items")
    print("9. Price: €3.000-€5.000 range")
    print("10. CTA: Request detailed proposal")
    print("11. Signature: Sandra Alias - Cactus Publicidad")
    
    print("\n🚀 Next steps:")
    print("1. Use these templates for each restaurant")
    print("2. Attach appropriate mockup image")
    print("3. Send via Gmail with professional signature")
    print("4. Track responses in Notion")

if __name__ == "__main__":
    main()