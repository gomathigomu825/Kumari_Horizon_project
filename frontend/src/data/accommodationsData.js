// 🌍 Shared Nearby Attractions
export const attractionsMaster = [
  { id: 1, name: "Kanyakumari Beach", description: "Meeting point of three seas.", lat: 8.0880, lng: 77.5385, images: ["https://images.unsplash.com/photo-1507525428034-b723cf961d3e"] },
  { id: 2, name: "Vivekananda Rock", description: "Spiritual monument on a rock.", lat: 8.0783, lng: 77.5460, images: ["https://images.unsplash.com/photo-1593693397690-362cb9666fc2"] },
  { id: 3, name: "Thiruvalluvar Statue", description: "133ft tall stone sculpture.", lat: 8.0778, lng: 77.5465, images: ["https://images.unsplash.com/photo-1599661046827-dacff0c0f09a"] },
  { id: 4, name: "Gandhi Mandapam", description: "Memorial for Mahatma Gandhi.", lat: 8.0852, lng: 77.5389, images: ["https://images.unsplash.com/photo-1582719508461-905c673771fd"] },
  { id: 5, name: "Bhagavathy Temple", description: "3000-year old sacred temple.", lat: 8.0870, lng: 77.5395, images: ["https://images.unsplash.com/photo-1603532648955-039310d9ed75"] },
  { id: 6, name: "Vattakottai Fort", description: "Seaside granite fort.", lat: 8.1250, lng: 77.5650, images: ["https://images.unsplash.com/photo-1590490360182-c33d57733427"] },
  { id: 7, name: "Suchindram Temple", description: "Temple with musical pillars.", lat: 8.1560, lng: 77.4660, images: ["https://images.unsplash.com/photo-1603532648955-039310d9ed75"] }
];

// 🍛 Famous Food
export const famousFoodMaster = [
  { name: "Fish Curry Meals", description: "Authentic coastal Tamil Nadu style spicy fish curry.", image: "https://images.unsplash.com/photo-1604908176997-4315c9c8f0a2" },
  { name: "Nethili Fry", description: "Crispy fried anchovies marinated in spices.", image: "https://images.unsplash.com/photo-1625944525903-c9f0b2d9d0f3" },
  { name: "Banana Chips", description: "Thin, crispy slices of local Nendran bananas.", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b" },
  { name: "Kumari Parotta", description: "Flaky, multi-layered flatbread.", image: "https://images.unsplash.com/photo-1626777552726-4a6b52c67ad5" }
];

// 🎭 Culture
export const cultureMaster = [
  { title: "Temple Festivals", description: "Traditional celebrations at the Kumari Amman Temple.", image: "https://images.unsplash.com/photo-1603532648955-039310d9ed75" },
  { title: "Fishing Harbor Life", description: "Witness the daily coastal life of fishermen.", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
  { title: "Triveni Sangam", description: "Spiritual rituals at the meeting of three oceans.", image: "https://images.unsplash.com/photo-1590490360182-c33d57733427" },
  { title: "Shell Craft", description: "Intricate ornaments made from seashells.", image: "https://images.unsplash.com/photo-1518739144866-3b6647963b33" }
];

// 🧠 Helper Functions
const getDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(lat1 * Math.PI/180) * Math.cos(lat2 * Math.PI/180) * Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return (R * c).toFixed(1);
};

const getNearbyAttractions = (hotel) => {
  if (!hotel.location?.lat) return [];
  return attractionsMaster.map(place => {
    const distance = getDistance(hotel.location.lat, hotel.location.lng, place.lat, place.lng);
    return {
      ...place,
      distance: `${distance} km`,
      travel: distance < 1 ? "Walkable" : "Short drive",
      mapLink: `https://www.google.com/maps/dir/?api=1&origin=${hotel.location.lat},${hotel.location.lng}&destination=${place.lat},${place.lng}`
    };
  });
};

const getImages = (type, id) => {
  const categories = {
    luxury: ["resort", "hotel-luxury", "pool", "suite", "spa", "fine-dining", "lobby-luxury"],
    budget: ["hotel-room", "reception", "guest-house", "simple-room", "hostel", "budget-travel"],
    coastal: ["sea-view-hotel", "beach-resort", "ocean-view-room", "balcony-sea", "infinity-pool-sea"]
  };
  const pool = categories[type] || categories.budget;
  return Array.from({ length: 18 }, (_, i) => {
    const keyword = pool[i % pool.length];
    const baseId = 1566073771259; 
    const photoId = baseId + (id * 10) + (i * 123);
    return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=1200&q=80&sig=${id}_${i}`;
  });
};

// 🏨 Full Data Array
export const accommodationsData = [
  { 
    id: 101, 
    name: "Hotel Sea View", 
    pricePerNight: 3800, 
    rating: 4.5, 
    reviews: 1250, 
    description: "Unmatched views of the meeting of three seas with premium luxury. Experience world-class hospitality in the heart of Kanyakumari with our sea-facing suites and rooftop dining.", 
    contact: { phone: "+91 4652 247241", whatsapp: "+91 94431 24721" }, 
    location: { lat: 8.0883, lng: 77.5413, address: "Beach Road, Kanyakumari" }, 
    images: [
      "https://r1imghtlak.ibcdn.com/69a282acd3db11eb9a8f0242ac110002.jfif",
      "https://hotelseaview.in/wp-content/uploads/2025/06/Hotel-Sea-View-Standard-Rooms-500x360.jpg",
      "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQYpLIMKfPH7DAzGIqs-eIkOEfeO-_wuV-VYovB_kafIajnL6Y-",
      "https://pix10.agoda.net/hotelImages/529415/0/aaa178a9dc061434b371831c264a9305.jpeg?s=414x232",
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/86/91/27/hotel-seaface.jpg?w=600&h=-1&s=1",
      "https://r1imghtlak.ibcdn.com/e01a785c-c538-4f6a-b380-d4654b086a1a.jpg",
      "https://the-seashore.hotelsintamilnadu.com/data/Pics/OriginalPhoto/17474/1747497/1747497699/the-seashore-hotel-kanyakumari-pic-27.JPEG",
      "https://media-cdn.tripadvisor.com/media/photo-s/0c/c8/f5/4a/sunrise-view-from-hotel.jpg",
      "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTDvfz8N0y1taDXoXNFavGJnURU5vPkNgXGlEuWvfJj3Dw_zm5r",
      "https://hotelseaview.in/wp-content/uploads/2025/07/sea-view-frount.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2P5k7OMAnw8fp8j7BRrgy7dOAa9KPIyu-WG6SbfKD9uttwnwX",
      "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSijgkup9tX_eT-QJ2JHfHiH9JizlQlA9lnSxezayUKbwROh5WR",
      "/https://seaview.hotelsintamilnadu.com/data/Pics/OriginalPhoto/942/94265/94265933/hotel-sea-view-kanyakumari-pic-10.JPEG",
      ...getImages('coastal', 101).slice(13)
    ],
    amenities: ["WiFi","Sea View","AC","Restaurant","Parking","Room Service","Elevator","24/7 Security","Laundry","Travel Desk"] 
  },
  { id: 102, name: "Hotel Sky Ark", pricePerNight: 2400, rating: 3.9, reviews: 1200, description: "Modern efficiency with soulful hospitality on Kovalam Road.", contact: { phone: "+91 4652 246500", whatsapp: "+91 89032 46500" }, location: { lat: 8.0927, lng: 77.5464, address: "Kovalam Road, Kanyakumari" }, images: getImages('luxury', 102), amenities: ["WiFi (Free)","AC","Restaurant","Parking (Free)","Room Service","24-hr Front Desk","Flat-screen TV","Elevator"] },
  { id: 103, name: "Hotel Viswa Grand", pricePerNight: 3100, rating: 3.8, reviews: 2500, description: "Landmark luxury with a rooftop pool overlooking the Indian Ocean.", contact: { phone: "+91 4652 248888", whatsapp: "+91 94426 24888" }, location: { lat: 8.0910, lng: 77.5450, address: "Near Sunset Point, Kanyakumari" }, images: getImages('luxury', 103), amenities: ["Rooftop Pool","WiFi (Free)","AC","Restaurant","Gym","Parking (Free)","Room Service","Elevator","Security"] },
  { id: 104, name: "Hotel Sun World", pricePerNight: 3200, rating: 3.4, reviews: 1800, description: "Spacious tourism hub perfect for large groups and families.", contact: { phone: "+91 4652 248555", whatsapp: "+91 94875 24855" }, location: { lat: 8.0890, lng: 77.5430, address: "Kovalam Road, Kanyakumari" }, images: getImages('luxury', 104), amenities: ["WiFi","Parking","AC","Sea View","Elevator","Room Service","24/7 Security","Bar","Spa","Tour Desk"] },
  { id: 105, name: "The Coral", pricePerNight: 4200, rating: 4.1, reviews: 900, description: "Chic boutique design with a minimalist aesthetic and upscale comfort.", contact: { phone: "+91 4652 247000", whatsapp: "+91 94431 24700" }, location: { lat: 8.0905, lng: 77.5480, address: "Main Road, Kanyakumari" }, images: getImages('luxury', 105), amenities: ["Boutique Design","WiFi (Free)","AC","Bar","Restaurant","Room Service","Elevator","Parking (Free)","Terrace"] },
  { id: 106, name: "Hotel Singaar International", pricePerNight: 4800, rating: 3.4, reviews: 4200, description: "Iconic resort destination with multiple pools and lush gardens.", contact: { phone: "+91 4652 247992", whatsapp: "+91 94421 24792" }, location: { lat: 8.0940, lng: 77.5400, address: "Main Road, Kanyakumari" }, images: getImages('luxury', 106), amenities: ["Multiple Pools","Gym","WiFi","Garden","Ayurvedic Center","Banquet","Restaurant","Bar","AC","Spa"] },
  { id: 107, name: "Hotel Viswa Residency", pricePerNight: 1800, rating: 3.6, reviews: 850, description: "Clean, budget-friendly 2-star experience away from the noise.", contact: { phone: "+91 4652 246001", whatsapp: "+91 94426 24601" }, location: { lat: 8.0950, lng: 77.5420, address: "Kovalam Road, Kanyakumari" }, images: getImages('budget', 107), amenities: ["WiFi","Parking","AC","Elevator","Power Backup","Room Service","Housekeeping","Balcony"] },
  { id: 108, name: "Hotel Sahaya Arasi", pricePerNight: 2200, rating: 4.5, reviews: 500, description: "Spiritual hub steps away from Bhagavathy Amman Temple.", contact: { phone: "+91 4652 247002", whatsapp: "+91 94431 24702" }, location: { lat: 8.0875, lng: 77.5398, address: "Near Temple, Kanyakumari" }, images: getImages('budget', 108), amenities: ["WiFi (Free)","AC","Near Temple","Parking (Free)","Room Service","24/7 Security","Housekeeping"] },
  { id: 109, name: "Hotel Staar World", pricePerNight: 1500, rating: 3.4, reviews: 1100, description: "Reliable budget property opposite Kerala House and bus stand.", contact: { phone: "+91 4652 248003", whatsapp: "+91 94875 24803" }, location: { lat: 8.0900, lng: 77.5455, address: "Opposite Kerala House, Kanyakumari" }, images: getImages('budget', 109), amenities: ["WiFi","Parking","Restaurant","Room Service","Laundry","Elevator","Shared Lounge","Terrace"] },
  { id: 110, name: "Hotel Cyril", pricePerNight: 3000, rating: 4.2, reviews: 1400, description: "Best family hotel with sound-optimized rooms and expert staff.", contact: { phone: "+91 4652 249004", whatsapp: "+91 94433 24904" }, location: { lat: 8.0915, lng: 77.5470, address: "Harbor Main Road, Kanyakumari" }, images: getImages('luxury', 110), amenities: ["WiFi (Free)","Soundproofing","Airport Shuttle","Family Rooms","AC","Restaurant","24-hour Front Desk","Parking"] },
  { id: 111, name: "Hotel Aljemin", pricePerNight: 2600, rating: 3.8, reviews: 950, description: "Sleek modern architecture and high-quality class on Cape Road.", contact: { phone: "+91 4652 245005", whatsapp: "+91 94888 24505" }, location: { lat: 8.0935, lng: 77.5390, address: "Cape Road, Kanyakumari" }, images: getImages('luxury', 111), amenities: ["WiFi","Parking","AC","24-hour Front Desk","Room Service","Laundry","Housekeeping","Lounge"] },
  { id: 112, name: "Hotel Sangam", pricePerNight: 2000, rating: 3.9, reviews: 2100, description: "Legendary budget hospitality in the heart of shopping district.", contact: { phone: "+91 4652 244006", whatsapp: "+91 94422 24406" }, location: { lat: 8.0860, lng: 77.5392, address: "Main Road, Kanyakumari" }, images: getImages('budget', 112), amenities: ["WiFi","Parking","Restaurant","Bar/Lounge","Elevator","Laundry","24-hour Front Desk","Business Center"] },
  { id: 113, name: "Ferdin Cottage", pricePerNight: 3500, rating: 4.0, reviews: 850, description: "Serene garden resort with a rustic poolside experience.", contact: { phone: "+91 4652 243007", whatsapp: "+91 94435 24307" }, location: { lat: 8.0960, lng: 77.5480, address: "Near Beach, Kanyakumari" }, images: getImages('coastal', 113), amenities: ["WiFi","Pool","Children Pool","Restaurant","Parking","Garden","24-hour Front Desk","Housekeeping"] },
  { id: 114, name: "Hotel Golden Sea", pricePerNight: 2400, rating: 4.0, reviews: 1300, description: "Comfortable base with a private pool near the ferry point.", contact: { phone: "+91 4652 242008", whatsapp: "+91 94428 24208" }, location: { lat: 8.0920, lng: 77.5410, address: "High Ground Road, Kanyakumari" }, images: getImages('budget', 114), amenities: ["WiFi","Pool","Restaurant","AC","Parking","Laundry","24-hour Room Service","Elevator","Balcony"] },
  { id: 115, name: "Manickam Tourist Home", pricePerNight: 1200, rating: 3.6, reviews: 1500, description: "Legendary budget option steps from the beach and temple.", contact: { phone: "+91 4652 241009", whatsapp: "+91 94437 24109" }, location: { lat: 8.0855, lng: 77.5388, address: "North Car Street, Kanyakumari" }, images: getImages('budget', 115), amenities: ["WiFi","Parking","Basic Service","Sea View Rooms","24-hr Front Desk","Tours"] },
  { id: 116, name: "Hotel Rajam", pricePerNight: 2800, rating: 4.2, reviews: 1800, description: "First-row beachfront property with unblocked ocean panoramas.", contact: { phone: "+91 4652 240010", whatsapp: "+91 94429 24010" }, location: { lat: 8.0865, lng: 77.5405, address: "East Car Street, Kanyakumari" }, images: getImages('coastal', 116), amenities: ["WiFi","Terrace","Restaurant","Room Service","24-hour Front Desk","Beachfront","AC"] },
  { id: 117, name: "Hotel Rajeshwari International", pricePerNight: 3200, rating: 4.0, reviews: 750, description: "High-end dining and luxury pool on the main bypass road.", contact: { phone: "+91 4652 239011", whatsapp: "+91 94439 23911" }, location: { lat: 8.1000, lng: 77.5350, address: "Main Bypass Road, Kanyakumari" }, images: getImages('luxury', 117), amenities: ["WiFi","Outdoor Pool","Restaurant (Arafa)","Parking (Free)","AC","Spa","Garden","Room Service"] },
  { id: 118, name: "The Coral", pricePerNight: 4000, rating: 4.3, reviews: 600, description: "Modern boutique experience with chic bar and stylish terrace.", contact: { phone: "+91 4652 238012", whatsapp: "+91 94431 23812" }, location: { lat: 8.0910, lng: 77.5485, address: "Main Road, Kanyakumari" }, images: getImages('luxury', 118), amenities: ["WiFi","Restaurant","Bar","Terrace","AC","Parking (Free)","Room Service","Elevator"] },
  { id: 119, name: "Hotel Samudra", pricePerNight: 2500, rating: 4.1, reviews: 1200, description: "Prime nautical location near Triveni Sangam and ferry point.", contact: { phone: "+91 4652 237013", whatsapp: "+91 94425 23713" }, location: { lat: 8.0845, lng: 77.5415, address: "Sannathi Street, Kanyakumari" }, images: getImages('coastal', 119), amenities: ["WiFi","Restaurant","Sea View Rooms","AC","Room Service","24-hr Front Desk","Free Parking"] },
  { id: 120, name: "AR Residency", pricePerNight: 3800, rating: 4.1, reviews: 1100, description: "Premium business-class luxury with Ambaal sea-view dining.", contact: { phone: "+91 4652 236014", whatsapp: "+91 94433 23614" }, location: { lat: 8.0895, lng: 77.5425, address: "Middle Street, Kanyakumari" }, images: getImages('luxury', 120), amenities: ["WiFi","Sea View Restaurant","AC","Parking","24-hour Front Desk","Business Class","Travel Desk"] },
  { id: 121, name: "Hotel Sivamurugan", pricePerNight: 2400, rating: 4.0, reviews: 2000, description: "Family favorite with the best sunrise terrace in the city.", contact: { phone: "+91 4652 235015", whatsapp: "+91 94421 23515" }, location: { lat: 8.0872, lng: 77.5402, address: "North Car Street, Kanyakumari" }, images: getImages('budget', 121), amenities: ["WiFi","AC","Parking","Room Service","Terrace View (Sunrise)","Family Rooms","24-hr Security"] },
  { id: 122, name: "Sauhrudam Resort", pricePerNight: 5500, rating: 4.5, reviews: 450, description: "Infinity pool luxury with iconic floating breakfast experience.", contact: { phone: "+91 4652 234016", whatsapp: "+91 94435 23416" }, location: { lat: 8.1050, lng: 77.5250, address: "Kovalam, Kanyakumari" }, images: getImages('luxury', 122), amenities: ["WiFi","Infinity Pool","Restaurant","Spa","Parking","AC","Garden","Floating Breakfast"] },
  { id: 123, name: "Hotel Maadhini", pricePerNight: 2200, rating: 3.6, reviews: 1600, description: "Iconic beachside property hearing the waves from your bed.", contact: { phone: "+91 4652 233017", whatsapp: "+91 94437 23317" }, location: { lat: 8.0850, lng: 77.5410, address: "Beach Road, Kanyakumari" }, images: getImages('coastal', 123), amenities: ["WiFi","Restaurant","Sea View (Bay of Bengal)","AC","Room Service","Beachside","Elevator"] },
  { id: 124, name: "Hotel Alankar", pricePerNight: 1800, rating: 3.5, reviews: 900, description: "Solid pilgrim choice on East Car Street with partial sea views.", contact: { phone: "+91 4652 232018", whatsapp: "+91 94428 23218" }, location: { lat: 8.0862, lng: 77.5408, address: "East Car Street, Kanyakumari" }, images: getImages('budget', 124), amenities: ["WiFi","Restaurant","Sea View Rooms","AC","Parking","Central Location","24-hr Front Desk"] },
  { id: 125, name: "The Sparrow", pricePerNight: 1000, rating: 3.9, reviews: 300, description: "Vibrant social hostel for backpackers and young travelers.", contact: { phone: "+91 4652 231019", whatsapp: "+91 94439 23119" }, location: { lat: 8.0925, lng: 77.5445, address: "Kanyakumari" }, images: getImages('budget', 125), amenities: ["WiFi (Free)","Shared Kitchen","Common Lounge","Budget Stay","Terrace","Lounge","Lockers"] },
  { id: 126, name: "Hotel Sun Rock", pricePerNight: 1600, rating: 3.8, reviews: 500, description: "Practical budget-friendly base near Triveni Sangam point.", contact: { phone: "+91 4652 230020", whatsapp: "+91 94426 23020" }, location: { lat: 8.0878, lng: 77.5412, address: "Middle Street, Kanyakumari" }, images: getImages('budget', 126), amenities: ["WiFi (Free)","Parking (Free)","Restaurant","Room Service","24-hr Front Desk","Flat-screen TV"] },
  { id: 127, name: "Hotel Melody Park", pricePerNight: 2600, rating: 3.5, reviews: 1200, description: "Centrally located property with spa and bar on East Car St.", contact: { phone: "+91 4652 229021", whatsapp: "+91 94431 22921" }, location: { lat: 8.0868, lng: 77.5405, address: "East Car Street, Kanyakumari" }, images: getImages('luxury', 127), amenities: ["WiFi (Free)","Restaurant","Bar","Spa","AC","Parking (Free)","Room Service","Banquet Facilities"] },
  { id: 128, name: "Arunachala Inn", pricePerNight: 2400, rating: 4.0, reviews: 800, description: "Clean, well-managed AC rooms with professional tour desk.", contact: { phone: "+91 4652 228022", whatsapp: "+91 94429 22822" }, location: { lat: 8.0890, lng: 77.5428, address: "Middle Street, Kanyakumari" }, images: getImages('luxury', 128), amenities: ["WiFi (Free)","AC","Parking (Free)","Room Service","24-hr Front Desk","Tour Assistance","Laundry"] },
  { id: 129, name: "Hotel Harshanaa Elite", pricePerNight: 3500, rating: 3.8, reviews: 350, description: "Brand new property with contemporary rooms near the beach.", contact: { phone: "+91 4652 227023", whatsapp: "+91 94433 22723" }, location: { lat: 8.0930, lng: 77.5420, address: "Main Road, Kanyakumari" }, images: getImages('luxury', 129), amenities: ["WiFi (Free)","AC","Restaurant","Parking (Free)","Room Service","Clean & Modern","Near Beach"] },
  { id: 130, name: "Hotel Jebassakthy", pricePerNight: 2200, rating: 4.3, reviews: 400, description: "Peaceful garden sanctuary away from city hustle.", contact: { phone: "+91 4652 226024", whatsapp: "+91 94421 22624" }, location: { lat: 8.0970, lng: 77.5460, address: "Vivekanandapuram, Kanyakumari" }, images: getImages('luxury', 130), amenities: ["WiFi (Free)","Garden","Parking (Free)","Family Rooms","24-hour Reception","Quiet Environment"] },
  { id: 131, name: "Hotel Srimaniya", pricePerNight: 1400, rating: 3.2, reviews: 600, description: "Budget choice right next to the Sunrise Viewpoint.", contact: { phone: "+91 4652 225025", whatsapp: "+91 94437 22525" }, location: { lat: 8.0870, lng: 77.5390, address: "Near Sunrise Point, Kanyakumari" }, images: getImages('budget', 131), amenities: ["WiFi (Free)","Parking (Free)","Basic Service","Near Sunrise Point","24-hr Front Desk"] },
  { id: 132, name: "Hotel Rehoboth", pricePerNight: 1200, rating: 3.5, reviews: 700, description: "Reliable and convenient budget stay near the station.", contact: { phone: "+91 4652 224026", whatsapp: "+91 94428 22426" }, location: { lat: 8.0945, lng: 77.5450, address: "Kanyakumari" }, images: getImages('budget', 132), amenities: ["WiFi (Free)","Parking (Free)","Family Rooms","Basic Service","Budget Friendly","Laundry"] },
  { id: 133, name: "Hotel Wins", pricePerNight: 1800, rating: 3.9, reviews: 550, description: "Spacious AC rooms in the quiet Vivekanandapuram area.", contact: { phone: "+91 4652 223027", whatsapp: "+91 94435 22327" }, location: { lat: 8.0980, lng: 77.5475, address: "Vivekanandapuram, Kanyakumari" }, images: getImages('budget', 133), amenities: ["WiFi (Free)","Parking (Free)","24-hour Front Desk","Room Service","Clean Rooms","Lounge"] },
  { id: 134, name: "Rehoboth Homestay", pricePerNight: 1500, rating: 4.4, reviews: 150, description: "Authentic local hospitality with home-cooked meals.", contact: { phone: "+91 4652 222028", whatsapp: "+91 94439 22228" }, location: { lat: 8.0955, lng: 77.5455, address: "Kanyakumari" }, images: getImages('budget', 134), amenities: ["WiFi (Free)","Kitchen Access","Local Food","Budget Stay","Personalized Service","Laundry"] },
  { id: 135, name: "Joppa House", pricePerNight: 2000, rating: 3.6, reviews: 400, description: "Independent cottage experience near Beach Road area.", contact: { phone: "+91 4652 221029", whatsapp: "+91 94431 22129" }, location: { lat: 8.0900, lng: 77.5490, address: "Beach Road Area, Kanyakumari" }, images: getImages('coastal', 135), amenities: ["WiFi (Free)","Parking (Free)","Sea View","Kitchenette","Private Experience","Garden"] },
  { id: 136, name: "Hotel Rehoboth Grand", pricePerNight: 2800, rating: 3.9, reviews: 200, description: "Modern premium facilities with elevated guest comfort.", contact: { phone: "+91 4652 220030", whatsapp: "+91 94425 22030" }, location: { lat: 8.0915, lng: 77.5440, address: "Kanyakumari" }, images: getImages('luxury', 136), amenities: ["WiFi (Free)","AC","Restaurant","Parking (Free)","Room Service","Premium Facilities","Lounge"] },
  { id: 137, name: "Arlinjai Paradise", pricePerNight: 2400, rating: 3.5, reviews: 300, description: "Sea-view terrace property perfect for sunset watching.", contact: { phone: "+91 4652 219031", whatsapp: "+91 94433 21931" }, location: { lat: 8.0885, lng: 77.5418, address: "Beach Road, Kanyakumari" }, images: getImages('coastal', 137), amenities: ["WiFi (Free)","Sea View Terrace","AC","Parking (Free)","Room Service","24-hr Front Desk"] },
  { id: 138, name: "Sunset Point Beach Hotel", pricePerNight: 3000, rating: 4.0, reviews: 450, description: "Front-row seat to nature's grand daily sunset performance.", contact: { phone: "+91 4652 218032", whatsapp: "+91 94429 21832" }, location: { lat: 8.0895, lng: 77.5400, address: "Near Sunset Point, Kanyakumari" }, images: getImages('coastal', 138), amenities: ["WiFi (Free)","Sea View","AC","Restaurant","Parking (Free)","Sunset Views","Elevator"] },
  { id: 139, name: "Boopathi Lodge", pricePerNight: 1000, rating: 3.1, reviews: 400, description: "Transit lodging near railway station for budget travelers.", contact: { phone: "+91 4652 217033", whatsapp: "+91 94426 21733" }, location: { lat: 8.0938, lng: 77.5402, address: "Cape Road, Kanyakumari" }, images: getImages('budget', 139), amenities: ["Budget Stay","Parking","24-hr Reception","WiFi","Basic Service"] },
  { id: 140, name: "Thiraviam Tourist Home", pricePerNight: 1300, rating: 4.3, reviews: 900, description: "Secure, highly-rated budget home near the main beach.", contact: { phone: "+91 4652 216034", whatsapp: "+91 94435 21634" }, location: { lat: 8.0862, lng: 77.5395, address: "North Street, Kanyakumari" }, images: getImages('budget', 140), amenities: ["WiFi","Near Beach","AC","Security","Housekeeping","Parking"] },
  { id: 141, name: "C Gate Residency", pricePerNight: 1800, rating: 3.4, reviews: 300, description: "Modern functional comfort near Pillar Hospital commercial area.", contact: { phone: "+91 4652 215035", whatsapp: "+91 94421 21535" }, location: { lat: 8.0880, lng: 77.5440, address: "Golden Four Way Road, Kanyakumari" }, images: getImages('luxury', 141), amenities: ["WiFi","AC","Parking","Room Service","Elevator","24-hr Security"] }
];

// 🔥 FINAL ENRICHMENT
export const enrichedAccommodations = (accommodationsData || []).map(hotel => ({
  ...hotel,
  nearbyAttractions: getNearbyAttractions(hotel),
  famousFood: famousFoodMaster,
  culture: cultureMaster
}));