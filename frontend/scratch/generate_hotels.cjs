const fs = require('fs');
    
const data = [
  { id: 102, name: "Hotel Sky Ark", pricePerNight: 2400, rating: 3.9, reviews: 1200, type: "luxury", lat: 8.0927, lng: 77.5464, address: "Kovalam Road, Kanyakumari" },
  { id: 103, name: "Hotel Viswa Grand", pricePerNight: 3100, rating: 3.8, reviews: 2500, type: "luxury", lat: 8.0910, lng: 77.5450, address: "Near Sunset Point, Kanyakumari" },
  { id: 104, name: "Hotel Sun World", pricePerNight: 3200, rating: 3.4, reviews: 1800, type: "luxury", lat: 8.0890, lng: 77.5430, address: "Kovalam Road, Kanyakumari" },
  { id: 105, name: "The Coral", pricePerNight: 4200, rating: 4.1, reviews: 900, type: "luxury", lat: 8.0905, lng: 77.5480, address: "Main Road, Kanyakumari" },
  { id: 106, name: "Hotel Singaar International", pricePerNight: 4800, rating: 3.4, reviews: 4200, type: "luxury", lat: 8.0940, lng: 77.5400, address: "Main Road, Kanyakumari" },
  { id: 107, name: "Hotel Viswa Residency", pricePerNight: 1800, rating: 3.6, reviews: 850, type: "budget", lat: 8.0950, lng: 77.5420, address: "Kovalam Road, Kanyakumari" },
  { id: 108, name: "Hotel Sahaya Arasi", pricePerNight: 2200, rating: 4.5, reviews: 500, type: "budget", lat: 8.0875, lng: 77.5398, address: "Near Temple, Kanyakumari" },
  { id: 109, name: "Hotel Staar World", pricePerNight: 1500, rating: 3.4, reviews: 1100, type: "budget", lat: 8.0900, lng: 77.5455, address: "Opposite Kerala House, Kanyakumari" },
  { id: 110, name: "Hotel Cyril", pricePerNight: 3000, rating: 4.2, reviews: 1400, type: "luxury", lat: 8.0915, lng: 77.5470, address: "Harbor Main Road, Kanyakumari" },
  { id: 111, name: "Hotel Aljemin", pricePerNight: 2600, rating: 3.8, reviews: 950, type: "luxury", lat: 8.0935, lng: 77.5390, address: "Cape Road, Kanyakumari" },
  { id: 112, name: "Hotel Sangam", pricePerNight: 2000, rating: 3.9, reviews: 2100, type: "budget", lat: 8.0860, lng: 77.5392, address: "Main Road, Kanyakumari" },
  { id: 113, name: "Ferdin Cottage", pricePerNight: 3500, rating: 4.0, reviews: 850, type: "coastal", lat: 8.0960, lng: 77.5480, address: "Near Beach, Kanyakumari" },
  { id: 114, name: "Hotel Golden Sea", pricePerNight: 2400, rating: 4.0, reviews: 1300, type: "budget", lat: 8.0920, lng: 77.5410, address: "High Ground Road, Kanyakumari" },
  { id: 115, name: "Manickam Tourist Home", pricePerNight: 1200, rating: 3.6, reviews: 1500, type: "budget", lat: 8.0855, lng: 77.5388, address: "North Car Street, Kanyakumari" },
  { id: 116, name: "Hotel Rajam", pricePerNight: 2800, rating: 4.2, reviews: 1800, type: "coastal", lat: 8.0865, lng: 77.5405, address: "East Car Street, Kanyakumari" },
  { id: 117, name: "Hotel Rajeshwari International", pricePerNight: 3200, rating: 4.0, reviews: 750, type: "luxury", lat: 8.1000, lng: 77.5350, address: "Main Bypass Road, Kanyakumari" },
  { id: 118, name: "The Coral", pricePerNight: 4000, rating: 4.3, reviews: 600, type: "luxury", lat: 8.0910, lng: 77.5485, address: "Main Road, Kanyakumari" },
  { id: 119, name: "Hotel Samudra", pricePerNight: 2500, rating: 4.1, reviews: 1200, type: "coastal", lat: 8.0845, lng: 77.5415, address: "Sannathi Street, Kanyakumari" },
  { id: 120, name: "AR Residency", pricePerNight: 3800, rating: 4.1, reviews: 1100, type: "luxury", lat: 8.0895, lng: 77.5425, address: "Middle Street, Kanyakumari" },
  { id: 121, name: "Hotel Sivamurugan", pricePerNight: 2400, rating: 4.0, reviews: 2000, type: "budget", lat: 8.0872, lng: 77.5402, address: "North Car Street, Kanyakumari" },
  { id: 122, name: "Sauhrudam Resort", pricePerNight: 5500, rating: 4.5, reviews: 450, type: "luxury", lat: 8.1050, lng: 77.5250, address: "Kovalam, Kanyakumari" },
  { id: 123, name: "Hotel Maadhini", pricePerNight: 2200, rating: 3.6, reviews: 1600, type: "coastal", lat: 8.0850, lng: 77.5410, address: "Beach Road, Kanyakumari" },
  { id: 124, name: "Hotel Alankar", pricePerNight: 1800, rating: 3.5, reviews: 900, type: "budget", lat: 8.0862, lng: 77.5408, address: "East Car Street, Kanyakumari" },
  { id: 125, name: "The Sparrow", pricePerNight: 1000, rating: 3.9, reviews: 300, type: "budget", lat: 8.0925, lng: 77.5445, address: "Kanyakumari" },
  { id: 126, name: "Hotel Sun Rock", pricePerNight: 1600, rating: 3.8, reviews: 500, type: "budget", lat: 8.0878, lng: 77.5412, address: "Middle Street, Kanyakumari" },
  { id: 127, name: "Hotel Melody Park", pricePerNight: 2600, rating: 3.5, reviews: 1200, type: "luxury", lat: 8.0868, lng: 77.5405, address: "East Car Street, Kanyakumari" },
  { id: 128, name: "Arunachala Inn", pricePerNight: 2400, rating: 4.0, reviews: 800, type: "luxury", lat: 8.0890, lng: 77.5428, address: "Middle Street, Kanyakumari" },
  { id: 129, name: "Hotel Harshanaa Elite", pricePerNight: 3500, rating: 3.8, reviews: 350, type: "luxury", lat: 8.0930, lng: 77.5420, address: "Main Road, Kanyakumari" },
  { id: 130, name: "Hotel Jebassakthy", pricePerNight: 2200, rating: 4.3, reviews: 400, type: "luxury", lat: 8.0970, lng: 77.5460, address: "Vivekanandapuram, Kanyakumari" },
  { id: 131, name: "Hotel Srimaniya", pricePerNight: 1400, rating: 3.2, reviews: 600, type: "budget", lat: 8.0870, lng: 77.5390, address: "Near Sunrise Point, Kanyakumari" },
  { id: 132, name: "Hotel Rehoboth", pricePerNight: 1200, rating: 3.5, reviews: 700, type: "budget", lat: 8.0945, lng: 77.5450, address: "Kanyakumari" },
  { id: 133, name: "Hotel Wins", pricePerNight: 1800, rating: 3.9, reviews: 550, type: "budget", lat: 8.0980, lng: 77.5475, address: "Vivekanandapuram, Kanyakumari" },
  { id: 134, name: "Rehoboth Homestay", pricePerNight: 1500, rating: 4.4, reviews: 150, type: "budget", lat: 8.0955, lng: 77.5455, address: "Kanyakumari" },
  { id: 135, name: "Joppa House", pricePerNight: 2000, rating: 3.6, reviews: 400, type: "coastal", lat: 8.0900, lng: 77.5490, address: "Beach Road Area, Kanyakumari" },
  { id: 136, name: "Hotel Rehoboth Grand", pricePerNight: 2800, rating: 3.9, reviews: 200, type: "luxury", lat: 8.0915, lng: 77.5440, address: "Kanyakumari" },
  { id: 137, name: "Arlinjai Paradise", pricePerNight: 2400, rating: 3.5, reviews: 300, type: "coastal", lat: 8.0885, lng: 77.5418, address: "Beach Road, Kanyakumari" },
  { id: 138, name: "Sunset Point Beach Hotel", pricePerNight: 3000, rating: 4.0, reviews: 450, type: "coastal", lat: 8.0895, lng: 77.5400, address: "Near Sunset Point, Kanyakumari" },
  { id: 139, name: "Boopathi Lodge", pricePerNight: 1000, rating: 3.1, reviews: 400, type: "budget", lat: 8.0938, lng: 77.5402, address: "Cape Road, Kanyakumari" },
  { id: 140, name: "Thiraviam Tourist Home", pricePerNight: 1300, rating: 4.3, reviews: 900, type: "budget", lat: 8.0862, lng: 77.5395, address: "North Street, Kanyakumari" },
  { id: 141, name: "C Gate Residency", pricePerNight: 1800, rating: 3.4, reviews: 300, type: "luxury", lat: 8.0880, lng: 77.5440, address: "Golden Four Way Road, Kanyakumari" }
];

const imgPools = {
    luxury: [
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1551882547-ff40c66fe561?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1590086782792-42dd2350140d?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80&w=800"
    ],
    budget: [
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1433086566580-254e2fe6198f?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1542601906990-b4d3fb773b09?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1533669955142-6a73332af4db?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1521783988139-89397d761dce?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1568495248636-6432b97bd949?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800"
    ],
    coastal: [
        "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&q=80&w=800",
        "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=800"
    ]
};

const amenitiesPool = {
    luxury: ["WiFi", "AC", "Restaurant", "Parking", "Room Service", "Elevator", "24/7 Security", "Laundry", "Travel Desk", "Infinity Pool", "Spa", "Gym", "Bar", "Sea View", "Banquet"],
    budget: ["WiFi", "AC", "Parking", "Room Service", "24/7 Security", "Travel Desk", "Housekeeping", "Common Lounge", "Terrace", "Lockers", "Power Backup", "TV"],
    coastal: ["WiFi", "AC", "Restaurant", "Parking", "Room Service", "Sea View", "Beach Access", "Pool", "Travel Desk", "Laundry", "Balcony", "Sunbeds", "Boat Tours"]
};

const templates = [
    "Experience world-class hospitality in the heart of Kanyakumari. A serene retreat perfect for families and couples looking for a memorable stay.",
    "Breathtaking views and elegant interiors await you. Located just minutes away from the main attractions, making it the perfect base for your trip.",
    "A perfect blend of modern comfort and traditional charm. Enjoy authentic coastal cuisine and unmatched service from our dedicated staff.",
    "Wake up to spectacular sunrise views from your private balcony. Our property offers exclusive amenities tailored for the ultimate relaxation.",
    "A peaceful haven away from the city bustle. Ideal for travelers seeking quiet comfort, with easy access to the majestic ocean and local markets.",
    "Experience luxury redefined with our premium suites and panoramic vistas. Located perfectly to catch both the sunrise and sunset over the meeting seas.",
    "Cozy, clean, and convenient. Our hotel is renowned for its friendly atmosphere and close proximity to the Vivekananda Rock Memorial ferry.",
    "An iconic stay boasting unmatched sea-facing rooms. Unwind by the pool or indulge in our rooftop restaurant's exquisite seafood delicacies.",
    "Designed for the modern explorer. We offer smart amenities, high-speed connectivity, and a strategic location in the center of Kanyakumari.",
    "Embrace the coastal breeze at our beautifully appointed property. Enjoy premium hospitality with a local touch, ensuring an unforgettable getaway."
];

function generatePhone(index) {
    let base = 240000 + index * 13;
    return `+91 4652 ${base}`;
}

function generateWhatsapp(index) {
    let base = 9440000000 + index * 113;
    let str = base.toString();
    return `+91 ${str.slice(0, 5)} ${str.slice(5)}`;
}

function shuffle(array) {
    let currentIndex = array.length,  randomIndex;
    while (currentIndex > 0) {
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
      [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

const enrichedData = data.map((item, idx) => {
    let type = item.type || 'budget';
    
    // Copy and shuffle images
    let images = [...imgPools[type]];
    shuffle(images);
    images = images.slice(0, 13 + (idx % 3)); // 13 to 15 images
    
    // Copy and shuffle amenities
    let amenities = [...amenitiesPool[type]];
    shuffle(amenities);
    amenities = amenities.slice(0, 10 + (idx % 3)); // 10 to 12 amenities
    
    let description = templates[idx % templates.length] + " " + templates[(idx + 3) % templates.length];
    
    let obj = {
        id: item.id,
        name: item.name,
        pricePerNight: item.pricePerNight,
        rating: item.rating,
        reviews: item.reviews,
        description: description,
        contact: { phone: generatePhone(idx), whatsapp: generateWhatsapp(idx) },
        location: { lat: item.lat, lng: item.lng, address: item.address },
        images: images,
        amenities: amenities
    };
    
    return obj;
});

let out = `export const enrichedGeneratedHotels = ${JSON.stringify(enrichedData, null, 2)};\n`;

fs.writeFileSync('scratch/enrichedHotelsData.js', out);
console.log("Successfully generated enriched hotels!");
