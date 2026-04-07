const fs = require('fs');

// Read design briefs
const briefs = JSON.parse(fs.readFileSync('/home/node/.openclaw/workspace/Restaurants/redesign-briefs.json', 'utf8'));

console.log(`Creating HTML mockups for ${briefs.length} restaurants...\n`);

// HTML template for restaurant redesign
function createHTMLMockup(brief) {
  const { name, cuisineType, rating, domain } = brief;
  
  // Determine specific content based on cuisine type
  let heroImage, menuItems, heroTagline;
  
  switch(cuisineType) {
    case 'Indian Restaurant':
      heroImage = 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1920&q=80';
      menuItems = [
        { name: 'Butter Chicken', price: '€16', desc: 'Creamy tomato sauce, tender chicken' },
        { name: 'Lamb Biryani', price: '€18', desc: 'Fragrant basmati rice, slow-cooked lamb' },
        { name: 'Paneer Tikka', price: '€14', desc: 'Grilled cottage cheese, mint chutney' }
      ];
      heroTagline = 'Authentic Indian Flavors in Lanzarote';
      break;
    case 'Tapas Bar':
      heroImage = 'https://images.unsplash.com/photo-1515443961218-a51367888e4b?w=1920&q=80';
      menuItems = [
        { name: 'Patatas Bravas', price: '€8', desc: 'Crispy potatoes, spicy tomato sauce' },
        { name: 'Jamón Ibérico', price: '€14', desc: 'Aged 24 months, served with bread' },
        { name: 'Gambas al Ajillo', price: '€12', desc: 'Garlic prawns, olive oil, chili' }
      ];
      heroTagline = 'The Best Tapas in Lanzarote';
      break;
    case 'Seafood Restaurant':
      heroImage = 'https://images.unsplash.com/photo-1579631542720-3a87824fff86?w=1920&q=80';
      menuItems = [
        { name: 'Grilled Octopus', price: '€18', desc: 'Canarian style, papas arrugadas' },
        { name: 'Fresh Sea Bass', price: '€22', desc: 'Catch of the day, lemon butter' },
        { name: 'Seafood Platter', price: '€32', desc: 'Lobster, prawns, mussels, clams' }
      ];
      heroTagline = 'Fresh Seafood by the Ocean';
      break;
    default:
      heroImage = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80';
      menuItems = [
        { name: 'Grilled Steak', price: '€24', desc: 'Premium beef, truffle sauce' },
        { name: 'Sea Bass', price: '€20', desc: 'Pan-seared, seasonal vegetables' },
        { name: 'Vegetable Risotto', price: '€16', desc: 'Arborio rice, parmesan' }
      ];
      heroTagline = 'Fine Dining in Lanzarote';
  }
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${name} - ${cuisineType} in Lanzarote. ${heroTagline}. Make a reservation today!">
  <title>${name} | ${cuisineType} in Lanzarote</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
  <style>
    * { font-family: 'Inter', sans-serif; }
    h1, h2, h3 { font-family: 'Playfair Display', serif; }
    .hero-gradient { background: linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.7)); }
    .gold-accent { color: #c9a959; }
    .bg-gold { background-color: #c9a959; }
    .btn-gold { background-color: #c9a959; transition: all 0.3s; }
    .btn-gold:hover { background-color: #b8984a; transform: translateY(-2px); }
    .fade-in { animation: fadeIn 1s ease-in; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  </style>
</head>
<body class="bg-white text-gray-800">

  <!-- Navigation -->
  <nav class="fixed w-full z-50 bg-black/90 backdrop-blur-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-20">
        <div class="flex-shrink-0">
          <h1 class="text-2xl font-bold text-white">${name}</h1>
        </div>
        <div class="hidden md:flex space-x-8">
          <a href="#menu" class="text-white hover:text-amber-400 transition">Menu</a>
          <a href="#about" class="text-white hover:text-amber-400 transition">About</a>
          <a href="#gallery" class="text-white hover:text-amber-400 transition">Gallery</a>
          <a href="#contact" class="text-white hover:text-amber-400 transition">Contact</a>
          <a href="#reserve" class="btn-gold text-black px-6 py-2 rounded-full font-semibold">Reserve</a>
        </div>
      </div>
    </div>
  </nav>

  <!-- Hero Section -->
  <section class="relative h-screen">
    <img src="${heroImage}" alt="${name}" class="w-full h-full object-cover">
    <div class="hero-gradient absolute inset-0 flex items-center justify-center">
      <div class="text-center text-white fade-in">
        <p class="text-amber-400 tracking-widest mb-4">${cuisineType.toUpperCase()}</p>
        <h1 class="text-5xl md:text-7xl font-bold mb-6">${name}</h1>
        <p class="text-xl md:text-2xl mb-8 font-light">${heroTagline}</p>
        <div class="flex items-center justify-center mb-8">
          <span class="text-amber-400 text-2xl">★</span>
          <span class="text-white text-xl ml-2">${rating} on Google</span>
        </div>
        <a href="#reserve" class="btn-gold text-black px-10 py-4 rounded-full text-lg font-semibold inline-block">
          Make a Reservation
        </a>
      </div>
    </div>
  </section>

  <!-- About Section -->
  <section id="about" class="py-24 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p class="gold-accent tracking-widest mb-4">OUR STORY</p>
          <h2 class="text-4xl font-bold mb-6">A Taste of Lanzarote</h2>
          <p class="text-gray-600 text-lg mb-6">
            Welcome to ${name}, where we bring you the finest ${cuisineType.toLowerCase()} experience in Lanzarote. 
            Our passionate chefs use only the freshest local ingredients to create dishes that celebrate 
            the rich culinary traditions of the Canary Islands.
          </p>
          <p class="text-gray-600 text-lg">
            Located in the heart of Lanzarote, we offer a warm, inviting atmosphere perfect for 
            romantic dinners, family celebrations, or casual gatherings with friends.
          </p>
        </div>
        <div class="relative">
          <img src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800&q=80" alt="Chef" class="rounded-lg shadow-2xl">
          <div class="absolute -bottom-6 -left-6 bg-gold text-black p-6 rounded-lg">
            <p class="text-4xl font-bold">15+</p>
            <p class="text-sm">Years of Excellence</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Menu Section -->
  <section id="menu" class="py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <p class="gold-accent tracking-widest mb-4">CULINARY EXCELLENCE</p>
        <h2 class="text-4xl font-bold">Our Menu</h2>
      </div>
      <div class="grid md:grid-cols-3 gap-8">
        ${menuItems.map(item => `
        <div class="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition">
          <div class="flex justify-between items-start mb-4">
            <h3 class="text-xl font-bold">${item.name}</h3>
            <span class="gold-accent text-xl font-bold">${item.price}</span>
          </div>
          <p class="text-gray-600">${item.desc}</p>
        </div>
        `).join('')}
      </div>
      <div class="text-center mt-12">
        <a href="#" class="border-2 border-black text-black px-8 py-3 rounded-full font-semibold hover:bg-black hover:text-white transition">
          View Full Menu
        </a>
      </div>
    </div>
  </section>

  <!-- Gallery Section -->
  <section id="gallery" class="py-24 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <p class="gold-accent tracking-widest mb-4">GALLERY</p>
        <h2 class="text-4xl font-bold">Our Atmosphere</h2>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80" alt="Interior" class="rounded-lg col-span-2 row-span-2 w-full h-full object-cover">
        <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80" alt="Dish" class="rounded-lg w-full h-48 object-cover">
        <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&q=80" alt="Ambiance" class="rounded-lg w-full h-48 object-cover">
        <img src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=400&q=80" alt="Food" class="rounded-lg w-full h-48 object-cover">
        <img src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=400&q=80" alt="Wine" class="rounded-lg w-full h-48 object-cover">
      </div>
    </div>
  </section>

  <!-- Reviews Section -->
  <section class="py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <p class="gold-accent tracking-widest mb-4">TESTIMONIALS</p>
        <h2 class="text-4xl font-bold">What Our Guests Say</h2>
      </div>
      <div class="grid md:grid-cols-3 gap-8">
        <div class="bg-white p-8 rounded-lg shadow-lg">
          <div class="flex items-center mb-4">
            <span class="text-amber-400 text-xl">★★★★★</span>
          </div>
          <p class="text-gray-600 italic mb-6">"Absolutely incredible dining experience! The food was exquisite and the service was impeccable. A must-visit in Lanzarote!"</p>
          <p class="font-bold">— Maria G.</p>
        </div>
        <div class="bg-white p-8 rounded-lg shadow-lg">
          <div class="flex items-center mb-4">
            <span class="text-amber-400 text-xl">★★★★★</span>
          </div>
          <p class="text-gray-600 italic mb-6">"The best meal we had during our entire vacation. The chef really knows how to bring out the flavors. Highly recommend!"</p>
          <p class="font-bold">— John D.</p>
        </div>
        <div class="bg-white p-8 rounded-lg shadow-lg">
          <div class="flex items-center mb-4">
            <span class="text-amber-400 text-xl">★★★★★</span>
          </div>
          <p class="text-gray-600 italic mb-6">"Perfect atmosphere for a romantic dinner. We'll definitely be coming back on our next trip to Lanzarote!"</p>
          <p class="font-bold">— Sophie L.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Reservation Section -->
  <section id="reserve" class="py-24 bg-black text-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p class="gold-accent tracking-widest mb-4">RESERVATIONS</p>
          <h2 class="text-4xl font-bold mb-6">Book Your Table</h2>
          <p class="text-gray-300 text-lg mb-8">
            Reserve your table online and experience the finest ${cuisineType.toLowerCase()} in Lanzarote. 
            For parties larger than 8, please call us directly.
          </p>
          <div class="space-y-4">
            <p class="flex items-center">
              <span class="gold-accent mr-3">📞</span> +34 XXX XXX XXX
            </p>
            <p class="flex items-center">
              <span class="gold-accent mr-3">📍</span> Lanzarote, Canary Islands
            </p>
            <p class="flex items-center">
              <span class="gold-accent mr-3">🕐</span> Open Daily: 12:00 - 23:00
            </p>
          </div>
        </div>
        <div class="bg-white/10 backdrop-blur-sm p-8 rounded-lg">
          <form class="space-y-6">
            <div>
              <label class="block text-sm mb-2">Full Name</label>
              <input type="text" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white" placeholder="Your name">
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm mb-2">Date</label>
                <input type="date" class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white">
              </div>
              <div>
                <label class="block text-sm mb-2">Time</label>
                <select class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white">
                  <option>12:00</option>
                  <option>13:00</option>
                  <option>14:00</option>
                  <option>19:00</option>
                  <option>20:00</option>
                  <option>21:00</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block text-sm mb-2">Number of Guests</label>
              <select class="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white">
                <option>2 guests</option>
                <option>3 guests</option>
                <option>4 guests</option>
                <option>5 guests</option>
                <option>6 guests</option>
                <option>7-8 guests</option>
              </select>
            </div>
            <button type="submit" class="w-full btn-gold text-black py-4 rounded-lg font-bold text-lg">
              Confirm Reservation
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer id="contact" class="bg-gray-900 text-white py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid md:grid-cols-4 gap-8">
        <div>
          <h3 class="text-2xl font-bold mb-4">${name}</h3>
          <p class="text-gray-400">${cuisineType} in Lanzarote</p>
        </div>
        <div>
          <h4 class="font-bold mb-4">Quick Links</h4>
          <ul class="space-y-2 text-gray-400">
            <li><a href="#menu" class="hover:text-white transition">Menu</a></li>
            <li><a href="#about" class="hover:text-white transition">About</a></li>
            <li><a href="#gallery" class="hover:text-white transition">Gallery</a></li>
            <li><a href="#reserve" class="hover:text-white transition">Reservations</a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-bold mb-4">Contact</h4>
          <ul class="space-y-2 text-gray-400">
            <li>Lanzarote, Canary Islands</li>
            <li>+34 XXX XXX XXX</li>
            <li>info@${domain}</li>
          </ul>
        </div>
        <div>
          <h4 class="font-bold mb-4">Follow Us</h4>
          <div class="flex space-x-4">
            <a href="#" class="text-gray-400 hover:text-white transition text-2xl">📷</a>
            <a href="#" class="text-gray-400 hover:text-white transition text-2xl">📘</a>
            <a href="#" class="text-gray-400 hover:text-white transition text-2xl">🐦</a>
          </div>
        </div>
      </div>
      <div class="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
        <p>© 2026 ${name}. All rights reserved.</p>
      </div>
    </div>
  </footer>

</body>
</html>`;
}

// Create mockups directory
const mockupsDir = '/home/node/.openclaw/workspace/Restaurants/mockups';
const fs2 = require('fs');
if (!fs2.existsSync(mockupsDir)) {
  fs2.mkdirSync(mockupsDir);
}

// Generate HTML mockups
briefs.forEach((brief, i) => {
  const html = createHTMLMockup(brief);
  const filename = `${brief.name.replace(/[^a-zA-Z0-9]/g, '_')}_redesign.html`;
  const filepath = `${mockupsDir}/${filename}`;
  
  fs.writeFileSync(filepath, html);
  console.log(`${i+1}. ✅ Created: ${filename}`);
});

console.log(`\n✅ All ${briefs.length} HTML mockups created in /mockups/ directory`);
console.log('\n📁 Files created:');
fs.readdirSync(mockupsDir).forEach(file => {
  console.log(`   - ${file}`);
});
