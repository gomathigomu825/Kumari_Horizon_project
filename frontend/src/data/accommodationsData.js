import { getAllPlaces } from './masterPlacesData';

// 🌍 Shared Nearby Attractions
export const attractionsMaster = getAllPlaces().map(place => ({
  ...place,
  images: [place.imageUrl]
}));

// 🍛 Famous Food
export const famousFoodMaster = [
  { name: "Fish Curry Meals", description: "Authentic coastal Tamil Nadu style spicy fish curry.", image: "https://t3.ftcdn.net/jpg/02/99/16/54/360_F_299165427_ohNPXktPy0CdgTVgw9Jr5HDdChdKLBI0.jpg" },
  { name: "Nethili Fry", description: "Crispy fried anchovies marinated in spices.", image: "https://vaya.in/recipes/wp-content/uploads/2018/03/Nethili-Fry.jpg" },
  { name: "Banana Chips", description: "Thin, crispy slices of local Nendran bananas.", image: "https://dakshindelight.com/cdn/shop/products/kerala_banana_chips_snack_1220X813_c06b7856-f649-48b6-9692-9266764f3d61.jpg?v=1678248615" },
  { name: "Kumari Parotta", description: "Flaky, multi-layered flatbread.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpoaNTircqrOzO0Ig-0ZyTKZkgCsbJWzl2gQ&s" }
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
  if (!lat1 || !lon1 || !lat2 || !lon2) return 0;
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
    const pLat = place.location?.lat || place.lat;
    const pLng = place.location?.lng || place.lng;
    
    if (!pLat || !pLng) return { ...place, distance: "Distance unknown", travel: "Unknown" };
    
    const distance = getDistance(hotel.location.lat, hotel.location.lng, pLat, pLng);
    return {
      ...place,
      distance: `${distance} km`,
      travel: distance < 1 ? "Walkable" : "Short drive",
      mapLink: `https://www.google.com/maps/dir/?api=1&origin=${hotel.location.lat},${hotel.location.lng}&destination=${pLat},${pLng}`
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
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/86/91/27/hotel-seaface.jpg?w=600&h=-1&s=1",
      "https://r1imghtlak.ibcdn.com/e01a785c-c538-4f6a-b380-d4654b086a1a.jpg",
      "https://the-seashore.hotelsintamilnadu.com/data/Pics/OriginalPhoto/17474/1747497/1747497699/the-seashore-hotel-kanyakumari-pic-27.JPEG",
      "https://media-cdn.tripadvisor.com/media/photo-s/0c/c8/f5/4a/sunrise-view-from-hotel.jpg",
      "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTDvfz8N0y1taDXoXNFavGJnURU5vPkNgXGlEuWvfJj3Dw_zm5r",
      "https://hotelseaview.in/wp-content/uploads/2025/07/sea-view-frount.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2P5k7OMAnw8fp8j7BRrgy7dOAa9KPIyu-WG6SbfKD9uttwnwX",
      "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSijgkup9tX_eT-QJ2JHfHiH9JizlQlA9lnSxezayUKbwROh5WR",
      "https://seaview.hotelsintamilnadu.com/data/Pics/OriginalPhoto/942/94265/94265933/hotel-sea-view-kanyakumari-pic-10.JPEG",
    ],
    amenities: ["WiFi","Sea View","AC","Restaurant","Parking","Room Service","Elevator","24/7 Security","Laundry","Travel Desk"] 
  },
  {
  "id": 102,
  "name": "Hotel Sky Ark",
  "pricePerNight": 2400,
  "rating": 3.9,
  "reviews": 1200,
  "description": "Experience world-class hospitality in the heart of Kanyakumari. A serene retreat perfect for families and couples looking for a memorable stay. Wake up to spectacular sunrise views from your private balcony. Our property offers exclusive amenities tailored for the ultimate relaxation.",
  "contact": {
    "phone": "+91 4652 240000",
    "whatsapp": "+91 94400 00000"
  },
  "location": {
    "lat": 8.0927,
    "lng": 77.5464,
    "address": "Kovalam Road, Kanyakumari"
  },
  "images": [
      "https://gos3.ibcdn.com/941e5eb27e3811eda89f0a58a9feac02.jpg",
      "https://q-xx.bstatic.com/xdata/images/hotel/max500/236840837.jpg?k=82f72287826f641ba38b9d8755dc2a2c23ae76f49d90d3614e6e492453602a1e&o=",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcKFEtLrZa_QFG6gCv77WVXNMxnoQl0gfTFQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTulNGBFhaKoTNRLMFuLpffTnk9H5GiVA863g&s",
      "https://r1imghtlak.ibcdn.com/36e9be4a72e911e783e6025f77df004f.jpg",
      "https://rukmini-ct.flixcart.com/w_2048,f_auto,q_auto/ct-hotel-images/places/hotels/cms/7298/729876/images/image_729876_dfd3eda9-2e7d-4174-affb-75cbd41a7da5.jpeg"

    ],
  "amenities": [
    "Spa",
    "AC",
    "Banquet",
    "Parking",
    "Laundry",
    "Elevator",
    "24/7 Security",
    "Gym",
    "Restaurant",
    "Bar"
  ]
},
  {
  "id": 103,
  "name": "Hotel Viswa Grand",
  "pricePerNight": 3100,
  "rating": 3.8,
  "reviews": 2500,
  "description": "Breathtaking views and elegant interiors await you. Located just minutes away from the main attractions, making it the perfect base for your trip. A peaceful haven away from the city bustle. Ideal for travelers seeking quiet comfort, with easy access to the majestic ocean and local markets.",
  "contact": {
    "phone": "+91 4652 240013",
    "whatsapp": "+91 94400 00113"
  },
  "location": {
    "lat": 8.091,
    "lng": 77.545,
    "address": "Near Sunset Point, Kanyakumari"
  },
  "images": [
      "https://q-xx.bstatic.com/xdata/images/hotel/840x460/268769781.jpg?k=4a405568ea0bfa3d21d4a0e30dff8b0c92e4395152aeabbbf608cdade108da76&o=",
      "https://viswa-grand.hotelsintamilnadu.com/data/Pics/OriginalPhoto/10321/1032158/1032158480/hotel-viswa-grand-kanyakumari-pic-7.JPEG",
      "https://r1imghtlak.mmtcdn.com/2bcaa48c091f11ebb0920242ac110003.jpg",
      "https://r1imghtlak.ibcdn.com/fb485080fcca11eaa9340242ac110003.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiUwMkLnjC_vmB9lbOMC6YRlMlzRk3-OXFVw&s",
      "https://rukmini-ct.flixcart.com/w_2048,f_auto,q_auto/ct-hotel-images/places/hotels/cms/3930/3930477/images/image_3930477_b9f2bd36-bc08-4743-8ec2-76a6508803b3.jpeg"
    ],
  "amenities": [
    "WiFi",
    "Gym",
    "Restaurant",
    "Room Service",
    "Infinity Pool",
    "Elevator",
    "Sea View",
    "24/7 Security",
    "Travel Desk",
    "Parking",
    "AC"
  ]
},
  {
  "id": 104,
  "name": "Hotel Sun World",
  "pricePerNight": 3200,
  "rating": 3.4,
  "reviews": 1800,
  "description": "A perfect blend of modern comfort and traditional charm. Enjoy authentic coastal cuisine and unmatched service from our dedicated staff. Experience luxury redefined with our premium suites and panoramic vistas. Located perfectly to catch both the sunrise and sunset over the meeting seas.",
  "contact": {
    "phone": "+91 4652 240026",
    "whatsapp": "+91 94400 00226"
  },
  "location": {
    "lat": 8.089,
    "lng": 77.543,
    "address": "Kovalam Road, Kanyakumari"
  },
  "images": [
      "https://www.hotelsunworld.com/img/aboutus.png",
      "https://sun-world.hotelsintamilnadu.com/data/Pics/OriginalPhoto/16790/1679043/1679043529/hotel-sun-world-kanyakumari-pic-20.JPEG",
      "https://www.hotelsunworld.com/img/banner2%20copy.jpg",
      "https://www.kerala.com/destination-sites/kanyakumari/wp-content/uploads/sites/18/nggallery/hotel_sun_world/ban-7.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuFaWiaTl_6nBdQseeMcqvNc2aTbr461ianw&s",
      "https://imgcy.trivago.com/c_fill,d_dummy.jpeg,e_sharpen:60,f_auto,h_267,q_40,w_400/partner-images/6e/0f/0706cb817d4ca9026f938b4aaa0141bb72bfcc8eaf9388b695b1332f160c.jpeg"
    ],
  "amenities": [
    "WiFi",
    "Laundry",
    "Bar",
    "Room Service",
    "Spa",
    "Banquet",
    "Parking",
    "Travel Desk",
    "Elevator",
    "24/7 Security",
    "Gym",
    "Restaurant"
  ]
},
  {
  "id": 105,
  "name": "The Coral",
  "pricePerNight": 4200,
  "rating": 4.1,
  "reviews": 900,
  "description": "Wake up to spectacular sunrise views from your private balcony. Our property offers exclusive amenities tailored for the ultimate relaxation. Cozy, clean, and convenient. Our hotel is renowned for its friendly atmosphere and close proximity to the Vivekananda Rock Memorial ferry.",
  "contact": {
    "phone": "+91 4652 240039",
    "whatsapp": "+91 94400 00339"
  },
  "location": {
    "lat": 8.0905,
    "lng": 77.548,
    "address": "Main Road, Kanyakumari"
  },
  "images": [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKdDWPYifrkVY3bBNKRS3n4EnlooopgF8Ppw&s",
      "https://coralkanyakumari.com/wp-content/uploads/2021/12/Coral-Gold-Room-scaled.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfxwwQeoAtmncrSF2Jepn6RDpTl1-AEddLOQ&s",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/402408192.jpg?k=9827be32c3f60cfb992f88a600ecf7df82a3f53246cfc6a02bbbe93b19af1414&o=",
      "https://q-xx.bstatic.com/xdata/images/hotel/max500/402408159.jpg?k=00bfe280731751264f65931fa99185ab65035b793b968eed5da69004b9e8e274&o=",
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/62/e5/48/wooden-walkway.jpg?w=1200&h=-1&s=1"
    ],
  "amenities": [
    "Travel Desk",
    "AC",
    "Bar",
    "WiFi",
    "Restaurant",
    "Room Service",
    "Parking",
    "Elevator",
    "Infinity Pool",
    "Laundry"
  ]
},
  {
  "id": 106,
  "name": "Hotel Singaar International",
  "pricePerNight": 4800,
  "rating": 3.4,
  "reviews": 4200,
  "description": "A peaceful haven away from the city bustle. Ideal for travelers seeking quiet comfort, with easy access to the majestic ocean and local markets. An iconic stay boasting unmatched sea-facing rooms. Unwind by the pool or indulge in our rooftop restaurant's exquisite seafood delicacies.",
  "contact": {
    "phone": "+91 4652 240052",
    "whatsapp": "+91 94400 00452"
  },
  "location": {
    "lat": 8.094,
    "lng": 77.54,
    "address": "Main Road, Kanyakumari"
  },
  "images": [
      "https://pix10.agoda.net/hotelImages/394101/0/1439e7be69a2443c95f7ea4317fb0ee3.jpeg?ce=0&s=414x232",
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/05/4f/a0/55/hotel-singaar-international.jpg?w=900&h=500&s=1",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxRFHnZwtU3NPbqsy2UjdIi43tWeD_i271Yw&s",
      "https://www.singaar.in/assets/img/service/018.jpg",
      "https://api.blessingsonthenet.com/uploads/hotels/882c9aea1f0300da4a73bd3bf8a2145c-1686826958787-Hotel%20Singaar%20International%20Kanyakumari_3.jpg",
      "https://www.kayak.com/rimg/kimg/f6/56/d0ef13570f78cd3d.jpg?width=836&height=607&crop=true"
    ],
  "amenities": [
    "Banquet",
    "Infinity Pool",
    "24/7 Security",
    "Bar",
    "Travel Desk",
    "Restaurant",
    "Sea View",
    "Parking",
    "WiFi",
    "Elevator",
    "Spa"
  ]
},
  {
  "id": 107,
  "name": "Hotel Viswa Residency",
  "pricePerNight": 1800,
  "rating": 3.6,
  "reviews": 850,
  "description": "Experience luxury redefined with our premium suites and panoramic vistas. Located perfectly to catch both the sunrise and sunset over the meeting seas. Designed for the modern explorer. We offer smart amenities, high-speed connectivity, and a strategic location in the center of Kanyakumari.",
  "contact": {
    "phone": "+91 4652 240065",
    "whatsapp": "+91 94400 00565"
  },
  "location": {
    "lat": 8.095,
    "lng": 77.542,
    "address": "Kovalam Road, Kanyakumari"
  },
  "images":[
      "https://viswa-residency.hotelsintamilnadu.com/data/Photos/OriginalPhoto/6358/635842/635842026.JPEG",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgtSb9CXsXAXd2cEnCqxzQPnybqvBAKs8hLw&s",
      "https://r1imghtlak.ibcdn.com/fb56d15afcca11ea893b0242ac110002.jpeg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF3bLWScd9hdG06T8UTCM2xp962iOLP_ErYA&s",
      "https://rukmini-ct.flixcart.com/w_2048,f_auto,q_auto/ct-hotel-images/places/hotels/cms/3930/3930477/images/image_3930477_b9f2bd36-bc08-4743-8ec2-76a6508803b3.jpeg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6JyCkr8SRNsg5KpGv0aZZDLn4RCa8h_gsUQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu2VhBWySR1akKbat4MRdUIGROajq9aRjfRw&s"
    ],
  "amenities": [
    "Terrace",
    "24/7 Security",
    "Parking",
    "TV",
    "Travel Desk",
    "Power Backup",
    "Room Service",
    "WiFi",
    "AC",
    "Lockers",
    "Housekeeping",
    "Common Lounge"
  ]
},
  {
  "id": 108,
  "name": "Hotel Sahaya Arasi",
  "pricePerNight": 2200,
  "rating": 4.5,
  "reviews": 500,
  "description": "Cozy, clean, and convenient. Our hotel is renowned for its friendly atmosphere and close proximity to the Vivekananda Rock Memorial ferry. Embrace the coastal breeze at our beautifully appointed property. Enjoy premium hospitality with a local touch, ensuring an unforgettable getaway.",
  "contact": {
    "phone": "+91 4652 240078",
    "whatsapp": "+91 94400 00678"
  },
  "location": {
    "lat": 8.0875,
    "lng": 77.5398,
    "address": "Near Temple, Kanyakumari"
  },
  "images": [
      "https://r1imghtlak.ibcdn.com/c1ed3cab-9812-4f8c-8497-ff6e83baa184.png",
      "https://pix10.agoda.net/hotelImages/75966742/1179863790/e06fcf8211a6192e07e284aaee60a6d9.jpg?ce=2&s=414x232",
      "https://pix10.agoda.net/hotelImages/75966742/0/2c354e97dedc9696a8aede4105c77e78.jpg?ce=2&s=414x232",
      "https://hotelsahayaarasi.com/assets/img/a/01.jpg",
      "https://rukmini-ct.flixcart.com/w_2048,f_auto,q_auto/ct-hotel-images/places/hotels/cms/1340/1340000/images/front_OdH6gz.jpg",
      "https://imgservice.casai.com/412x217/amaari-beach-resort-in-kanyakumari-ep-124728970-0.jpg",
    ],
  "amenities": [
    "Travel Desk",
    "24/7 Security",
    "Housekeeping",
    "Power Backup",
    "Room Service",
    "Parking",
    "AC",
    "Common Lounge",
    "Terrace",
    "WiFi"
  ]
},
  {
  "id": 109,
  "name": "Hotel Staar World",
  "pricePerNight": 1500,
  "rating": 3.4,
  "reviews": 1100,
  "description": "An iconic stay boasting unmatched sea-facing rooms. Unwind by the pool or indulge in our rooftop restaurant's exquisite seafood delicacies. Experience world-class hospitality in the heart of Kanyakumari. A serene retreat perfect for families and couples looking for a memorable stay.",
  "contact": {
    "phone": "+91 4652 240091",
    "whatsapp": "+91 94400 00791"
  },
  "location": {
    "lat": 8.09,
    "lng": 77.5455,
    "address": "Opposite Kerala House, Kanyakumari"
  },
  "images": [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw4IZyEVvJnYwKK0Inmm6zDfHvFeELnLA6AQ&s",
      "https://content.jdmagicbox.com/comp/kanyakumari/r9/9999p4653.4653.200124150142.d8r9/catalogue/hotel-staar-world-kovalam-kanyakumari-hotels-wxcnzy9299.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkZH72xXN3ucLIfVUL8_PgQRCPP8ytn0Z28A&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyyYpcGU7Fnm7gbLRswOzVlr2vC4QSxWX7sA&s",
      "https://pix10.agoda.net/hotelImages/67863943/1070866705/849aa8dfaa8bdbda3a2b9d2d88cfd856.jpg?ce=2&s=800x600",
      "https://www.hotelstaarworld.com/images/images/banner(3).jpg",
    ],
  "amenities": [
    "AC",
    "Common Lounge",
    "Lockers",
    "TV",
    "Housekeeping",
    "Room Service",
    "WiFi",
    "Travel Desk",
    "24/7 Security",
    "Power Backup",
    "Parking"
  ]
},
  {
  "id": 110,
  "name": "Hotel Cyril",
  "pricePerNight": 3000,
  "rating": 4.2,
  "reviews": 1400,
  "description": "Designed for the modern explorer. We offer smart amenities, high-speed connectivity, and a strategic location in the center of Kanyakumari. Breathtaking views and elegant interiors await you. Located just minutes away from the main attractions, making it the perfect base for your trip.",
  "contact": {
    "phone": "+91 4652 240104",
    "whatsapp": "+91 94400 00904"
  },
  "location": {
    "lat": 8.0915,
    "lng": 77.547,
    "address": "Harbor Main Road, Kanyakumari"
  },
  "images": [
      "https://gos3.ibcdn.com/9a189eb4895811ee84f10a58a9feac02.jpg",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/811445997.jpg?k=1dd093c9f8e6462c13696e60a91fc08fa9d932ecaf4dbefed770c9f27670479a&o=",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKKB9IaKxSxF11qtRLziPwEThkgE6bOy6WhQ&s",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/683816269.jpg?k=05b70728c2b185e0827a057d3cfc98a726b1e20db0e125328ed624d0ef93edb5&o=",
      "https://q-xx.bstatic.com/xdata/images/hotel/max500/683816262.jpg?k=d1afade3dcdddf036e3b606f0afe0c25e893726142d1e6777762518edec154d1&o=",
      "https://aw-d.tripcdn.com/images/0221312000k7bmha9190D.jpg"
    ],
  "amenities": [
    "AC",
    "Banquet",
    "Bar",
    "24/7 Security",
    "Travel Desk",
    "Parking",
    "Laundry",
    "Spa",
    "WiFi",
    "Gym",
    "Sea View",
    "Infinity Pool"
  ]
},
  {
  "id": 111,
  "name": "Hotel Aljemin",
  "pricePerNight": 2600,
  "rating": 3.8,
  "reviews": 950,
  "description": "Embrace the coastal breeze at our beautifully appointed property. Enjoy premium hospitality with a local touch, ensuring an unforgettable getaway. A perfect blend of modern comfort and traditional charm. Enjoy authentic coastal cuisine and unmatched service from our dedicated staff.",
  "contact": {
    "phone": "+91 4652 240117",
    "whatsapp": "+91 94400 01017"
  },
  "location": {
    "lat": 8.0935,
    "lng": 77.539,
    "address": "Cape Road, Kanyakumari"
  },
  "images":[
      "https://images.oyoroomscdn.com/uploads/hotel_image/47761/medium/dmwuvvcekfbj.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSjE-6Ubv4A9_OMnQcL5yeL9D8qeBuN2mvcg&s",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/860900705.jpg?k=196239694d9196b2367414e35d91e8ca2ec3c55c2a728d54003872d35a2df521&o=",
      "https://content3.jdmagicbox.com/v2/comp/kanyakumari/s3/9999p4653.4653.190215154033.w6s3/catalogue/hotel-aljemin-oyo-26646-kanyakumari-kanyakumari-apartment-hotels-mwzrw6p4t1.jpg",
      "https://imgservice.casai.com/500x245/white-home-stay-in-kanyakumari-bc-12952108-0.jpg",
      "https://imgservice.casai.com/500x245/green-home-stay-10-mi-in-kanyakumari-bc-15144818-0.jpg"
    ],
  "amenities": [
    "Bar",
    "Room Service",
    "Banquet",
    "Spa",
    "WiFi",
    "Restaurant",
    "Sea View",
    "Parking",
    "AC",
    "Travel Desk"
  ]
},
  {
  "id": 112,
  "name": "Hotel Sangam",
  "pricePerNight": 2000,
  "rating": 3.9,
  "reviews": 2100,
  "description": "Experience world-class hospitality in the heart of Kanyakumari. A serene retreat perfect for families and couples looking for a memorable stay. Wake up to spectacular sunrise views from your private balcony. Our property offers exclusive amenities tailored for the ultimate relaxation.",
  "contact": {
    "phone": "+91 4652 240130",
    "whatsapp": "+91 94400 01130"
  },
  "location": {
    "lat": 8.086,
    "lng": 77.5392,
    "address": "Main Road, Kanyakumari"
  },
  "images":  [
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/a4/06/d7/hotel-exterior.jpg?w=900&h=500&s=1",
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/a4/06/d2/c.jpg?w=900&h=500&s=1",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/500960349.jpg?k=15c6d1a141f198687817598febac2c12e681a7ee6dd00b905dd7c90b9bcd8829&o=",
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/a4/0f/2b/exterior-night-view.jpg?w=900&h=500&s=1",
      "https://q-xx.bstatic.com/xdata/images/hotel/max500/77744382.jpg?k=a52edcdad29dbc1d2a41367c3d4a3ebd55dcd302ad3fafd28069be4641429de5&o=",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTditkiYUGX_0tXcdP5hnyRoav12j6AqBaUsA&s"
    ],
  "amenities": [
    "Parking",
    "Travel Desk",
    "AC",
    "TV",
    "Power Backup",
    "Room Service",
    "Terrace",
    "Common Lounge",
    "Housekeeping",
    "24/7 Security",
    "WiFi"
  ]
},
  {
  "id": 113,
  "name": "Ferdin Cottage",
  "pricePerNight": 3500,
  "rating": 4,
  "reviews": 850,
  "description": "Breathtaking views and elegant interiors await you. Located just minutes away from the main attractions, making it the perfect base for your trip. A peaceful haven away from the city bustle. Ideal for travelers seeking quiet comfort, with easy access to the majestic ocean and local markets.",
  "contact": {
    "phone": "+91 4652 240143",
    "whatsapp": "+91 94400 01243"
  },
  "location": {
    "lat": 8.096,
    "lng": 77.548,
    "address": "Near Beach, Kanyakumari"
  },
  "images": [
      "https://gos3.ibcdn.com/768d99dc173211eaa7eb0242ac110002.jpeg",
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/19/e1/a3/caption.jpg?w=900&h=500&s=1",
      "https://q-xx.bstatic.com/xdata/images/hotel/840x460/290622458.jpg?k=3f3b378d102b493918a23f00bfac3720da3990300766b6065b9ef59f24a055f6&o=",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7_u-HBSg60DDpR6NwDioZs-UpafTDmqwOEw&s",
      "https://rukmini-ct.flixcart.com/w_2048,f_auto,q_auto/ct-hotel-images/places/hotels/cms/4294/4294087/images/image_4294087_335a5303-5caa-4d7a-b161-5cd4c75a3c33.jpeg",
      "https://rukmini-ct.flixcart.com/w_2048,f_auto,q_auto/ct-hotel-images/places/hotels/cms/4294/4294087/images/image_4294087_e03e934e-26d3-43f9-9a1c-b14495c913fd_w.jpeg"
    ],
  "amenities": [
    "AC",
    "Laundry",
    "Beach Access",
    "Sea View",
    "Restaurant",
    "Sunbeds",
    "Boat Tours",
    "Parking",
    "Balcony",
    "WiFi",
    "Travel Desk",
    "Pool"
  ]
},
  {
  "id": 114,
  "name": "Hotel Golden Sea",
  "pricePerNight": 2400,
  "rating": 4,
  "reviews": 1300,
  "description": "A perfect blend of modern comfort and traditional charm. Enjoy authentic coastal cuisine and unmatched service from our dedicated staff. Experience luxury redefined with our premium suites and panoramic vistas. Located perfectly to catch both the sunrise and sunset over the meeting seas.",
  "contact": {
    "phone": "+91 4652 240156",
    "whatsapp": "+91 94400 01356"
  },
  "location": {
    "lat": 8.092,
    "lng": 77.541,
    "address": "High Ground Road, Kanyakumari"
  },
  "images": [
      "https://q-xx.bstatic.com/xdata/images/hotel/max500/729943213.jpg?k=0945f19b4281df73a6a6736e095312596f024097ac0fa89cd2f3535dd286b6f0&o=",
      "https://images.trvl-media.com/lodging/120000000/119590000/119587700/119587646/d7de2038.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill",
      "https://r2imghtlak.ibcdn.com/r2-mmt-htl-image/htl-imgs/202508141333258383-63c4c977-2234-445c-a0ec-215125d1f89c.jpg?&output-quality=75",
      "https://content.skyscnr.com/available/2317889850/2317889850_WxH.jpg",
      "https://gos3.ibcdn.com/d059dcf3-f2b2-4b81-b5a0-5843c57c2e70.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs42prSs393PVIWhviz-lXOfUGg0Ytcf4Bvg&s"
    ],
  "amenities": [
    "Travel Desk",
    "WiFi",
    "Lockers",
    "24/7 Security",
    "Housekeeping",
    "Terrace",
    "TV",
    "Power Backup",
    "Common Lounge",
    "AC"
  ]
},
  {
  "id": 115,
  "name": "Manickam Tourist Home",
  "pricePerNight": 1200,
  "rating": 3.6,
  "reviews": 1500,
  "description": "Wake up to spectacular sunrise views from your private balcony. Our property offers exclusive amenities tailored for the ultimate relaxation. Cozy, clean, and convenient. Our hotel is renowned for its friendly atmosphere and close proximity to the Vivekananda Rock Memorial ferry.",
  "contact": {
    "phone": "+91 4652 240169",
    "whatsapp": "+91 94400 01469"
  },
  "location": {
    "lat": 8.0855,
    "lng": 77.5388,
    "address": "North Car Street, Kanyakumari"
  },
  "images": [
      "https://content.jdmagicbox.com/comp/kanyakumari/b5/9999p4653.4653.171224220653.d5b5/catalogue/manickam-tourist-home-kanyakumari-hotels-1l84pjxwsx.jpg",
      "https://media-cdn.tripadvisor.com/media/photo-s/01/e9/24/77/manickam-tourist-home.jpg",
      "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/200701172106348424-2211a0c5-0030-4c97-8515-a5d2d6c16752.jpg",
      "https://r1imghtlak.mmtcdn.com/acd191ba597b11eb93e80242ac110002.jpeg",
      "https://files.yappe.in/place/full/manickam-tourist-home-911485.webp",
      "https://r1imghtlak.mmtcdn.com/80f02f106f5111e78c5b0a4cef95d023.jpg" 
    ],
  "amenities": [
    "WiFi",
    "24/7 Security",
    "Lockers",
    "Housekeeping",
    "Room Service",
    "Travel Desk",
    "Power Backup",
    "Common Lounge",
    "Terrace",
    "Parking",
    "AC"
  ]
},
  {
  "id": 116,
  "name": "Hotel Rajam",
  "pricePerNight": 2800,
  "rating": 4.2,
  "reviews": 1800,
  "description": "A peaceful haven away from the city bustle. Ideal for travelers seeking quiet comfort, with easy access to the majestic ocean and local markets. An iconic stay boasting unmatched sea-facing rooms. Unwind by the pool or indulge in our rooftop restaurant's exquisite seafood delicacies.",
  "contact": {
    "phone": "+91 4652 240182",
    "whatsapp": "+91 94400 01582"
  },
  "location": {
    "lat": 8.0865,
    "lng": 77.5405,
    "address": "East Car Street, Kanyakumari"
  },
  "images": [
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/07/dd/79/19/hotel-rajam.jpg?w=500&h=400&s=1",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/110707233.jpg?k=4a9f1078ff12b45f93148555838ea23aa990bd59c204dee154990a939c142e0e&o=",
      "https://q-xx.bstatic.com/xdata/images/hotel/max500/110706350.jpg?k=b25e8a7778fdcd5f8cc326317ffe71969dc6376939a2b63868679397e1e3aa78&o=",
      "https://content.jdmagicbox.com/comp/kanyakumari/c9/9999p4653.4653.130921000714.a7c9/catalogue/hotel-rajam-kanyakumari-kanyakumari-hotels-61bv3ruzny-250.jpg",
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/dd/17/4f/hotel-seaface.jpg?w=1200&h=-1&s=1",
      "https://r1imghtlak.mmtcdn.com/e55ee2206e7011e78f0b0a4cef95d023.jpg",
    ],
  "amenities": [
    "Pool",
    "Room Service",
    "WiFi",
    "Beach Access",
    "Parking",
    "Sunbeds",
    "Sea View",
    "AC",
    "Balcony",
    "Boat Tours",
    "Restaurant",
    "Travel Desk"
  ]
},
  {
  "id": 117,
  "name": "Hotel Rajeshwari International",
  "pricePerNight": 3200,
  "rating": 4,
  "reviews": 750,
  "description": "Experience luxury redefined with our premium suites and panoramic vistas. Located perfectly to catch both the sunrise and sunset over the meeting seas. Designed for the modern explorer. We offer smart amenities, high-speed connectivity, and a strategic location in the center of Kanyakumari.",
  "contact": {
    "phone": "+91 4652 240195",
    "whatsapp": "+91 94400 01695"
  },
  "location": {
    "lat": 8.1,
    "lng": 77.535,
    "address": "Main Bypass Road, Kanyakumari"
  },
  "images": [
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/276439618.jpg?k=c609447ccfaaa736f13bc1957c357348c0979dea5a16ea9aa6a03e1e7ea8e92f&o=",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/276289764.jpg?k=073567df91c430bc2e17f1f7ba75023d77fcf1fdad9201ac3439448bbf65b831&o=",
      "https://goreviews.goibibo.com/ugc1/t_ufs/Kanyakumari-Hotel-Rajeswari-International-Babita-15542.jpg",
      "https://pix10.agoda.net/hotelImages/78759039/0/f7ae73353776eb0eb7002c4412d4506d.jpg?ce=2&s=414x232",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTf7lFctvjPL8kP-z2F_oMRqt9xf1HZuZW7HA&s",
      "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/flyfish/raw/NH71092241301504/QS1042/QS1042-Q1/IMG20230129063033.jpg"
    ],
  "amenities": [
    "WiFi",
    "Parking",
    "Elevator",
    "Gym",
    "Sea View",
    "AC",
    "Bar",
    "24/7 Security",
    "Room Service",
    "Spa"
  ]
},
  {
  "id": 118,
  "name": "The Coral",
  "pricePerNight": 4000,
  "rating": 4.3,
  "reviews": 600,
  "description": "Cozy, clean, and convenient. Our hotel is renowned for its friendly atmosphere and close proximity to the Vivekananda Rock Memorial ferry. Embrace the coastal breeze at our beautifully appointed property. Enjoy premium hospitality with a local touch, ensuring an unforgettable getaway.",
  "contact": {
    "phone": "+91 4652 240208",
    "whatsapp": "+91 94400 01808"
  },
  "location": {
    "lat": 8.091,
    "lng": 77.5485,
    "address": "Main Road, Kanyakumari"
  },
  "images": [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKdDWPYifrkVY3bBNKRS3n4EnlooopgF8Ppw&s",
      "https://q-xx.bstatic.com/xdata/images/hotel/max500/402253249.jpg?k=a129d446c8b08a8af975d19400f99cf2f8dc5fce00324fd7a16bc6732c6e7c1c&o=",
      "https://q-xx.bstatic.com/xdata/images/hotel/max500/402252645.jpg?k=cb3b3318d4716d6b5854958e515167179f46cf79cd4808d5ca09a90888a7357d&o=",
      "https://r2imghtlak.ibcdn.com/r2-mmt-htl-image/htl-imgs/202209301018038106-6484b348407d11edb3330a58a9feac02.jpg",
      "https://content3.jdmagicbox.com/v2/comp/kanyakumari/z8/9999p4653.4653.221122122341.b6z8/catalogue/the-coral-hotel-vivekanandapuram-kanyakumari-hotels-fWe0YJrn5a.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLMKk1Nyvd4nFAdu69gGTd4wenPZRfN9Ns7g&s",
    ],
  "amenities": [
    "Parking",
    "Banquet",
    "Elevator",
    "Sea View",
    "AC",
    "WiFi",
    "Infinity Pool",
    "Bar",
    "Room Service",
    "Spa",
    "Travel Desk"
  ]
},
  {
  "id": 119,
  "name": "Hotel Samudra",
  "pricePerNight": 2500,
  "rating": 4.1,
  "reviews": 1200,
  "description": "An iconic stay boasting unmatched sea-facing rooms. Unwind by the pool or indulge in our rooftop restaurant's exquisite seafood delicacies. Experience world-class hospitality in the heart of Kanyakumari. A serene retreat perfect for families and couples looking for a memorable stay.",
  "contact": {
    "phone": "+91 4652 240221",
    "whatsapp": "+91 94400 01921"
  },
  "location": {
    "lat": 8.0845,
    "lng": 77.5415,
    "address": "Sannathi Street, Kanyakumari"
  },
  "images": [
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/536117318.jpg?k=e28138ba16ce648a33dd4279865053f9336f75090774fd9bba55b4249ae124fb&o=",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/697860825.jpg?k=49bf20021cc08a681663a1ba5adc46c28a45b0dc0a29468d0f13ea989281dd12&o=",
      "https://media-cdn.tripadvisor.com/media/photo-s/19/7b/6f/fa/hotel-samudra.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxqJ7esFlHB-tvvV7RETrHWCLsZmjY1tDeZA&s",
      "https://r1imghtlak.ibcdn.com/9c30c38636bc11ea96f60242ac110003.jpg",
      "https://r1imghtlak.ibcdn.com/b6289de036bc11eab6810242ac110004.jpg"
    ],
  "amenities": [
    "Laundry",
    "Sea View",
    "Restaurant",
    "AC",
    "Sunbeds",
    "Beach Access",
    "Boat Tours",
    "Pool",
    "Parking",
    "WiFi",
    "Balcony",
    "Travel Desk"
  ]
},
  {
  "id": 120,
  "name": "AR Residency",
  "pricePerNight": 3800,
  "rating": 4.1,
  "reviews": 1100,
  "description": "Designed for the modern explorer. We offer smart amenities, high-speed connectivity, and a strategic location in the center of Kanyakumari. Breathtaking views and elegant interiors await you. Located just minutes away from the main attractions, making it the perfect base for your trip.",
  "contact": {
    "phone": "+91 4652 240234",
    "whatsapp": "+91 94400 02034"
  },
  "location": {
    "lat": 8.0895,
    "lng": 77.5425,
    "address": "Middle Street, Kanyakumari"
  },
  "images": [
      "https://media-cdn.tripadvisor.com/media/photo-s/21/55/a8/5f/an-elevated-experience.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4vkx2t3d8sHxu3YE053JEi8vGuV8pDG8Eaw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqWv2S9oKo6IPE_z-Q7rkG-7RB_4s8PbOWrg&s",
      "https://pix10.agoda.net/property/51057560/873045844/4f4d4034460066dd14c6f27ca8109bd5.jpeg?ce=3&s=414x232",
      "https://rukmini-ct.flixcart.com/w_2048,f_auto,q_auto/ct-hotel-images/places/hotels/cms/3943/3943273/images/213791b5b3470dcc964fe8bd04005c31_Zx5uPH.jpg",
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/26/96/c9/d9/caption.jpg?w=1200&h=1200&s=1"
    ],
  "amenities": [
    "Infinity Pool",
    "Restaurant",
    "Laundry",
    "Parking",
    "Travel Desk",
    "Gym",
    "Room Service",
    "WiFi",
    "Spa",
    "Sea View"
  ]
},
  {
  "id": 121,
  "name": "Hotel Sivamurugan",
  "pricePerNight": 2400,
  "rating": 4,
  "reviews": 2000,
  "description": "Embrace the coastal breeze at our beautifully appointed property. Enjoy premium hospitality with a local touch, ensuring an unforgettable getaway. A perfect blend of modern comfort and traditional charm. Enjoy authentic coastal cuisine and unmatched service from our dedicated staff.",
  "contact": {
    "phone": "+91 4652 240247",
    "whatsapp": "+91 94400 02147"
  },
  "location": {
    "lat": 8.0872,
    "lng": 77.5402,
    "address": "North Car Street, Kanyakumari"
  },
  "images": [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6WTTahPDANbXEmChwL3yhMS8aYWaYkMDX0g&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG5j2_x8-_67bsHT44-SOmGE37qWE2grWLBw&s",
      "https://r1imghtlak.ibcdn.com/28d37516-e309-4596-b136-6733ea68e7eb.jpg",
      "https://vibrant.holiday/uploads/hotel/gallery/15784002502.jpg",
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2d/d8/b7/12/caption.jpg?w=1200&h=1200&s=1",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXqU7maw76vlyqQE3IiQro9I_EmUOkZ8b32Q&s"
    ],
  "amenities": [
    "AC",
    "Terrace",
    "Housekeeping",
    "Lockers",
    "Room Service",
    "TV",
    "24/7 Security",
    "Common Lounge",
    "Travel Desk",
    "WiFi",
    "Parking"
  ]
},
  {
  "id": 122,
  "name": "Sauhrudam Resort",
  "pricePerNight": 5500,
  "rating": 4.5,
  "reviews": 450,
  "description": "Experience world-class hospitality in the heart of Kanyakumari. A serene retreat perfect for families and couples looking for a memorable stay. Wake up to spectacular sunrise views from your private balcony. Our property offers exclusive amenities tailored for the ultimate relaxation.",
  "contact": {
    "phone": "+91 4652 240260",
    "whatsapp": "+91 94400 02260"
  },
  "location": {
    "lat": 8.105,
    "lng": 77.525,
    "address": "Kovalam, Kanyakumari"
  },
  "images": [
      "https://pix10.agoda.net/hotelImages/64844450/0/b2f1d6f81b9555d6755d9fded9dd17f6.jpg?ce=0&s=414x232",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWeOseYbY2WrFe3Es1iQxy7ajOswFrFHefaw&s",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/646458332.jpg?k=7d3a7b225f14e9681dc888acf6f85a69940367d50ec3e033bc2033515dad22b0&o=",
      "https://content3.jdmagicbox.com/v2/comp/kanyakumari/d6/9999p4653.4653.230322140622.p5d6/catalogue/sauhrudam-resort-and-restaurant-kovalam-kanyakumari-hotels-m30nu4guxy.jpg",
      "https://rukmini-ct.flixcart.com/w_2048,f_auto,q_auto/ct-hotel-images/places/hotels/cms/3098/309876/images/f9ee4d2b_z_w.jpg",
      "https://q-xx.bstatic.com/xdata/images/hotel/square600/609620726.webp?k=4ea032119944dd652fb3e52205e4c36e9365d5dd36350ac1764463855eae3299&o=&a=21951020"
    ],
  "amenities": [
    "Parking",
    "Infinity Pool",
    "Restaurant",
    "AC",
    "Elevator",
    "Laundry",
    "Bar",
    "Travel Desk",
    "Room Service",
    "Gym",
    "24/7 Security",
    "Spa"
  ]
},
  {
  "id": 123,
  "name": "Hotel Maadhini",
  "pricePerNight": 2200,
  "rating": 3.6,
  "reviews": 1600,
  "description": "Breathtaking views and elegant interiors await you. Located just minutes away from the main attractions, making it the perfect base for your trip. A peaceful haven away from the city bustle. Ideal for travelers seeking quiet comfort, with easy access to the majestic ocean and local markets.",
  "contact": {
    "phone": "+91 4652 240273",
    "whatsapp": "+91 94400 02373"
  },
  "location": {
    "lat": 8.085,
    "lng": 77.541,
    "address": "Beach Road, Kanyakumari"
  },
  "images": [
      "https://hotelmaadhini.in/assets/images/hotel1.jpg",
      "https://www.kayak.co.in/rimg/himg/fb/22/af/expedia_group-722456-32054588-766476.jpg?width=836&height=607&crop=true",
      "https://hotelmaadhini.in/assets/images/superior-room1.jpg",
      "https://pix10.agoda.net/hotelImages/65492703/1202885738/41deedb08dcb92a04c0ca0530c2cad49.jpg?ce=2&s=414x232",
      "https://hotelmaadhini.in/assets/images/restaurant-cover.jpg",
      "https://pix10.agoda.net/property/70448906/0/ef6302b7aaeefab71b1cf58a6ed7999c.jpeg?ce=2&s=414x232",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBn97CqG5b1aXVizY_N8G0tTYQRu9bLbbqDA&s"
    ],
  "amenities": [
    "Travel Desk",
    "Laundry",
    "Boat Tours",
    "Balcony",
    "Sunbeds",
    "Beach Access",
    "Restaurant",
    "Pool",
    "AC",
    "Room Service"
  ]
},
  {
  "id": 124,
  "name": "Hotel Alankar",
  "pricePerNight": 1800,
  "rating": 3.5,
  "reviews": 900,
  "description": "A perfect blend of modern comfort and traditional charm. Enjoy authentic coastal cuisine and unmatched service from our dedicated staff. Experience luxury redefined with our premium suites and panoramic vistas. Located perfectly to catch both the sunrise and sunset over the meeting seas.",
  "contact": {
    "phone": "+91 4652 240286",
    "whatsapp": "+91 94400 02486"
  },
  "location": {
    "lat": 8.0862,
    "lng": 77.5408,
    "address": "East Car Street, Kanyakumari"
  },
  "images": [
      "https://content.jdmagicbox.com/comp/kanyakumari/r2/9999p4653.4653.190803030132.w2r2/catalogue/hotel-alankar-kanyakumari-hotels-a4ln9y94el.jpg",
      "https://cf.bstatic.com/xdata/images/hotel/max500/834093435.jpg?k=d61211f21650253647aca7a19685105eb8b520ea7ea6ad0239ac3bb3073875ec&o=&hp=1",
      "https://content3.jdmagicbox.com/v2/comp/kanyakumari/r2/9999p4653.4653.190803030132.w2r2/catalogue/hotel-alankar-kanyakumari-hotels-QHHiAPdBbe.jpg",
      "https://imgcy.trivago.com/c_fill,d_dummy.jpeg,e_sharpen:60,f_auto,h_267,q_40,w_400/partner-images/c1/eb/c20819a98aadfdbb2b99b9a2ea5177c7f42254ea0a698a9e9e1976021c8d.jpeg",
      "https://rukmini-ct.flixcart.com/w_2048,f_auto,q_auto/ct-hotel-images/places/hotels/cms/4683/4683067/images/430da29a57853e6c9d1a816066f49400_DgtFKE.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDj9ofKiiUmjqF16qjixS1hfj4DaUIHOx6mA&s"
    ],
  "amenities": [
    "24/7 Security",
    "Travel Desk",
    "TV",
    "AC",
    "Common Lounge",
    "Terrace",
    "Lockers",
    "WiFi",
    "Housekeeping",
    "Parking",
    "Power Backup"
  ]
},
  {
  "id": 125,
  "name": "The Sparrow",
  "pricePerNight": 1000,
  "rating": 3.9,
  "reviews": 300,
  "description": "Wake up to spectacular sunrise views from your private balcony. Our property offers exclusive amenities tailored for the ultimate relaxation. Cozy, clean, and convenient. Our hotel is renowned for its friendly atmosphere and close proximity to the Vivekananda Rock Memorial ferry.",
  "contact": {
    "phone": "+91 4652 240299",
    "whatsapp": "+91 94400 02599"
  },
  "location": {
    "lat": 8.0925,
    "lng": 77.5445,
    "address": "Kanyakumari"
  },
  "images":[
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-dhlsf5i2VVFcG4Jy7iVr412J38R2DjetUg&s",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/799988883.jpg?k=a905ac0903c0b18a91476413cfc3e99e56c9470c2c99c0ddca96e1fc337fdd75&o=",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdYA-YHpqLoNzGu68DwdseE2wNMsMce4nYWQ&s",
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/57/37/45/caption.jpg?w=900&h=500&s=1",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/861772263.jpg?k=9cafc89333cdc6e2761c1615d030ce1ae0abbcd539a28e2c6ddc696f9e59ff91&o=",
      "https://a.hwstatic.com/image/upload/f_auto,q_auto,t_40/propertyimages/3/333640/sgbwdzxjig3mqslgrjc3.jpg"
    ],
  "amenities": [
    "24/7 Security",
    "Common Lounge",
    "Power Backup",
    "Terrace",
    "WiFi",
    "Travel Desk",
    "Parking",
    "Housekeeping",
    "Room Service",
    "AC",
    "Lockers",
    "TV"
  ]
},
  {
  "id": 126,
  "name": "Hotel Sun Rock",
  "pricePerNight": 1600,
  "rating": 3.8,
  "reviews": 500,
  "description": "A peaceful haven away from the city bustle. Ideal for travelers seeking quiet comfort, with easy access to the majestic ocean and local markets. An iconic stay boasting unmatched sea-facing rooms. Unwind by the pool or indulge in our rooftop restaurant's exquisite seafood delicacies.",
  "contact": {
    "phone": "+91 4652 240312",
    "whatsapp": "+91 94400 02712"
  },
  "location": {
    "lat": 8.0878,
    "lng": 77.5412,
    "address": "Middle Street, Kanyakumari"
  },
  "images": [
      "https://gos3.ibcdn.com/55883bc661f311e7ac1f0a4cef95d023.jpg",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/71142296.jpg?k=27a5459efa4753f156952ea1029cf3be6d4f52a80f9077eefe0f87fdbcbcecaa&o=",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/190900974.jpg?k=9a8e14d642719f46d428f478ca406711ca3365f74d02314af55e93e170ae484e&o=",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcm_Hz1kvI0UsRgxikI4AmP8m0kWyGDjCVRQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWrg4NcHHTdDmZ4LRJMbbyYWJvlI7x7Mm3GQ&s",
      "https://cf.bstatic.com/xdata/images/hotel/max300/83794115.jpg?k=89643ab45e53716079234d0c7507211f8730d5acdb6d3247e19f6e95dfbeff3d&o="
    ],
  "amenities": [
    "Travel Desk",
    "Lockers",
    "Room Service",
    "Housekeeping",
    "Power Backup",
    "24/7 Security",
    "Parking",
    "WiFi",
    "Common Lounge",
    "Terrace"
  ]
},
  {
  "id": 127,
  "name": "Hotel Melody Park",
  "pricePerNight": 2600,
  "rating": 3.5,
  "reviews": 1200,
  "description": "Experience luxury redefined with our premium suites and panoramic vistas. Located perfectly to catch both the sunrise and sunset over the meeting seas. Designed for the modern explorer. We offer smart amenities, high-speed connectivity, and a strategic location in the center of Kanyakumari.",
  "contact": {
    "phone": "+91 4652 240325",
    "whatsapp": "+91 94400 02825"
  },
  "location": {
    "lat": 8.0868,
    "lng": 77.5405,
    "address": "East Car Street, Kanyakumari"
  },
  "images":[
      "https://gos3.ibcdn.com/9b36e85c-8674-4ea2-b0e5-8d95f6ce74f1.png",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmLvt6S8mwBtXV1ilTVyoQf4OMSWaa-ZsALg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5Wgol1WK90C3H8hpsiphWO88vbgksus2NSw&s",
      "https://kanyakumaritourism.in/images/hotels/melody-park-hotel-kanyakumari/melody-park-hotel-kanyakumari-tour-package-from-hyderabad-kanyakumari-tourism.jpg",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/47842864.jpg?k=0d13d21fdc81636e30fde4a5b41d37250c2d5bebda7c65f004e74c998cc972fa&o=",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhAyog_sJnw1Q1v11IP2XJSRPsCg68i5Elxg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5oy9BvzX2JpMYY3zx4JH15ExmNzeU8ThE-A&s"
    ],
  "amenities": [
    "AC",
    "Infinity Pool",
    "Travel Desk",
    "Banquet",
    "Gym",
    "Bar",
    "Sea View",
    "Elevator",
    "WiFi",
    "Spa",
    "24/7 Security"
  ]
},
  {
  "id": 128,
  "name": "Arunachala Inn",
  "pricePerNight": 2400,
  "rating": 4,
  "reviews": 800,
  "description": "Cozy, clean, and convenient. Our hotel is renowned for its friendly atmosphere and close proximity to the Vivekananda Rock Memorial ferry. Embrace the coastal breeze at our beautifully appointed property. Enjoy premium hospitality with a local touch, ensuring an unforgettable getaway.",
  "contact": {
    "phone": "+91 4652 240338",
    "whatsapp": "+91 94400 02938"
  },
  "location": {
    "lat": 8.089,
    "lng": 77.5428,
    "address": "Middle Street, Kanyakumari"
  },
  "images": [
      "https://gos3.ibcdn.com/597fa888306c11eea6020a58a9feac02.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcixYoFxwjIfdmWOfYTDD3Djk9aXAUFldEfw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIrzAspWN41EL2Wa92vv0TwTmwxEhPUg9X4Q&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQESn1SIAzI70QCnPLvXXOnlItVbRjEDcITmw&s",
      "https://r1imghtlak.ibcdn.com/58ee1832306c11ee84ff0a58a9feac02.jpg",
      "https://img1.wsimg.com/isteam/ip/5c437d1e-506e-4416-a26d-f8ef3e56a4c4/IMG-20230418-WA0004.jpg/:/cr=t:5.6%25,l:0%25,w:100%25,h:88.79%25/rs=w:600,h:300,cg:true"
    ],
  "amenities": [
    "Banquet",
    "Sea View",
    "Room Service",
    "Parking",
    "24/7 Security",
    "Gym",
    "Travel Desk",
    "Spa",
    "AC",
    "Infinity Pool",
    "Restaurant",
    "Elevator"
  ]
},
  {
  "id": 129,
  "name": "Hotel Harshanaa Elite",
  "pricePerNight": 3500,
  "rating": 3.8,
  "reviews": 350,
  "description": "An iconic stay boasting unmatched sea-facing rooms. Unwind by the pool or indulge in our rooftop restaurant's exquisite seafood delicacies. Experience world-class hospitality in the heart of Kanyakumari. A serene retreat perfect for families and couples looking for a memorable stay.",
  "contact": {
    "phone": "+91 4652 240351",
    "whatsapp": "+91 94400 03051"
  },
  "location": {
    "lat": 8.093,
    "lng": 77.542,
    "address": "Main Road, Kanyakumari"
  },
  "images": [
      "https://gos3.ibcdn.com/ab7b8852-0d02-45d8-9cb1-0f9ab3275c2f.jpg",
      "https://content.jdmagicbox.com/v2/comp/kanyakumari/u2/9999p4653.4653.240628183326.h3u2/catalogue/hotel-harshanaa-elite-kanyakumari-hotels-9sqng1wr1y.jpg",
      "https://r1imghtlak.ibcdn.com/eff7e7ec-a74e-43fc-9036-1b8c484ead44.jpeg",
      "https://r1imghtlak.ibcdn.com/d092ce29-a8c7-49a2-81a2-8deb9705d099.jpeg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTYoT02k8TGnJBpek0z7RnZaslDdH_Laiztg&sp",
      "https://r1imghtlak.ibcdn.com/af2b6fe0-7fcd-4d0f-9754-c43a9c0a3b9a.jpg?downsize=382:159&output-format=webp"
    ],
  "amenities": [
    "Restaurant",
    "Spa",
    "Room Service",
    "24/7 Security",
    "Travel Desk",
    "Infinity Pool",
    "Banquet",
    "Gym",
    "Sea View",
    "WiFi"
  ]
},
  {
  "id": 130,
  "name": "Hotel Jebassakthy",
  "pricePerNight": 2200,
  "rating": 4.3,
  "reviews": 400,
  "description": "Designed for the modern explorer. We offer smart amenities, high-speed connectivity, and a strategic location in the center of Kanyakumari. Breathtaking views and elegant interiors await you. Located just minutes away from the main attractions, making it the perfect base for your trip.",
  "contact": {
    "phone": "+91 4652 240364",
    "whatsapp": "+91 94400 03164"
  },
  "location": {
    "lat": 8.097,
    "lng": 77.546,
    "address": "Vivekanandapuram, Kanyakumari"
  },
  "images": [
      "https://content.jdmagicbox.com/comp/kanyakumari/a6/9999p4653.4653.180709095847.q7a6/catalogue/hotel-jebasakthy-vivekanandapuram-kanyakumari-hotels-15poewzrdt.jpg",
      "https://r1imghtlak.mmtcdn.com/2356a078cb6811ec9d610a58a9feac02.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4rYMfbOg1lS9owwwAFtC6ndIfZJSzjISRfA&s",
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/b2/d0/6d/hotel-jebasakthy.jpg?w=900&h=500&s=1",
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/18/fa/c0/d5/hi.jpg?w=900&h=500&s=1",
      "https://r1imghtlak.mmtcdn.com/486ea7f2cb6811ecadc70a58a9feac02.jpg"
    ],
  "amenities": [
    "Elevator",
    "Travel Desk",
    "Laundry",
    "Banquet",
    "Parking",
    "AC",
    "24/7 Security",
    "Infinity Pool",
    "Restaurant",
    "Room Service",
    "Spa"
  ]
},
  {
  "id": 131,
  "name": "Hotel Srimaniya",
  "pricePerNight": 1400,
  "rating": 3.2,
  "reviews": 600,
  "description": "Embrace the coastal breeze at our beautifully appointed property. Enjoy premium hospitality with a local touch, ensuring an unforgettable getaway. A perfect blend of modern comfort and traditional charm. Enjoy authentic coastal cuisine and unmatched service from our dedicated staff.",
  "contact": {
    "phone": "+91 4652 240377",
    "whatsapp": "+91 94400 03277"
  },
  "location": {
    "lat": 8.087,
    "lng": 77.539,
    "address": "Near Sunrise Point, Kanyakumari"
  },
  "images": [
      "https://content.jdmagicbox.com/comp/kanyakumari/x3/9999p4653.4653.150409163932.n7x3/catalogue/hotel-sri-maniya-kanyakumari-kanyakumari-hotels-1wuxcqzyrw.jpg",
      "https://media-cdn.tripadvisor.com/media/photo-s/19/7b/f1/e0/hotel-sri-maniya.jpg",
      "https://pix10.agoda.net/hotelImages/444328/0/2a637ea4344c129f75f8c3765475c06d.jpg?ce=3&s=414x232",
      "https://content.jdmagicbox.com/v2/comp/kanyakumari/x3/9999p4653.4653.150409163932.n7x3/catalogue/hotel-srimaniya-madhavapuram-kanyakumari-hotels-y7povl22sv-250.jpg?type=360",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/536178372.jpg?k=1390d6b7ffc1b00b29e102315b72757d9411c6f0e363664d07635b4e5514e12b&o=",
      "https://content3.jdmagicbox.com/comp/kanyakumari/x3/9999p4653.4653.150409163932.n7x3/catalogue/hotel-sri-maniya-kanyakumari-kanyakumari-hotels-5gy6ybrcoi.jpg"
    ],
  "amenities": [
    "AC",
    "Travel Desk",
    "Room Service",
    "Common Lounge",
    "24/7 Security",
    "TV",
    "Terrace",
    "Parking",
    "WiFi",
    "Housekeeping",
    "Power Backup",
    "Lockers"
  ]
},
  {
  "id": 132,
  "name": "Hotel Rehoboth",
  "pricePerNight": 1200,
  "rating": 3.5,
  "reviews": 700,
  "description": "Experience world-class hospitality in the heart of Kanyakumari. A serene retreat perfect for families and couples looking for a memorable stay. Wake up to spectacular sunrise views from your private balcony. Our property offers exclusive amenities tailored for the ultimate relaxation.",
  "contact": {
    "phone": "+91 4652 240390",
    "whatsapp": "+91 94400 03390"
  },
  "location": {
    "lat": 8.0945,
    "lng": 77.545,
    "address": "Kanyakumari"
  },
  "images": [
      "https://gos3.ibcdn.com/ba596f5d-6a6f-46f9-b0b1-7952c9a76e1d.jpeg",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/247837103.jpg?k=d7c1253bd44b2bd0c8299a41fda9509b0a99338e849ceafaa02ad7d31e731267&o=",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu-ywdvGRV6X8jNXH4hHjqMDgXhAAomDtQKA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_gZLy7QCwidfptAUGZQn77hqjy1M2uo1ibQ&s",
      "https://rehoboth.hotelsintamilnadu.com/data/Pics/OriginalPhoto/11749/1174997/1174997165/hotel-rehoboth-kanyakumari-pic-15.JPEG",
      "https://rukmini-ct.flixcart.com/w_2048,f_auto,q_auto/ct-hotel-images/places/hotels/cms/4291/4291291/images/image_4291291_c0fc2e63-1f07-44fe-85a4-7617c54e159b.jpeg"
    ],
  "amenities": [
    "Power Backup",
    "Housekeeping",
    "Parking",
    "Travel Desk",
    "24/7 Security",
    "Common Lounge",
    "Lockers",
    "TV",
    "WiFi",
    "Terrace"
  ]
},
  {
  "id": 133,
  "name": "Hotel Wins",
  "pricePerNight": 1800,
  "rating": 3.9,
  "reviews": 550,
  "description": "Breathtaking views and elegant interiors await you. Located just minutes away from the main attractions, making it the perfect base for your trip. A peaceful haven away from the city bustle. Ideal for travelers seeking quiet comfort, with easy access to the majestic ocean and local markets.",
  "contact": {
    "phone": "+91 4652 240403",
    "whatsapp": "+91 94400 03503"
  },
  "location": {
    "lat": 8.098,
    "lng": 77.5475,
    "address": "Vivekanandapuram, Kanyakumari"
  },
  "images": [
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/322011830.jpg?k=5e563f3a10093cf6a7be88b302f7f988b2562d1dd91db27c93ca1b7d59e9b701&o=",
      "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/room-imgs/201808141644257768-963358-164a777e256611ea86340ac254d2bca4.jpg",
      "https://r1imghtlak.ibcdn.com/5118fc72a46b11e8a3da0a28087d3aaa.jpg",
      "https://imgcy.trivago.com/c_fill,d_dummy.jpeg,e_sharpen:60,f_auto,h_267,q_40,w_400/partner-images/68/64/5d588c0bfcf6b8b5fb2966ec794c0d480ea095faba6e724aef51fe276a1e.jpeg",
      "https://www.kanyakumarihotels.net/data/Photos/OriginalPhoto/7217/721793/721793122.JPEG",
      "https://wins.hotelsintamilnadu.com/data/Pics/OriginalPhoto/10386/1038646/1038646489/hotel-wins-kanyakumari-pic-33.JPEG"
    ],
  "amenities": [
    "TV",
    "Room Service",
    "Lockers",
    "24/7 Security",
    "Common Lounge",
    "Housekeeping",
    "Power Backup",
    "WiFi",
    "Parking",
    "Travel Desk",
    "Terrace"
  ]
},
  {
  "id": 134,
  "name": "Rehoboth Homestay",
  "pricePerNight": 1500,
  "rating": 4.4,
  "reviews": 150,
  "description": "A perfect blend of modern comfort and traditional charm. Enjoy authentic coastal cuisine and unmatched service from our dedicated staff. Experience luxury redefined with our premium suites and panoramic vistas. Located perfectly to catch both the sunrise and sunset over the meeting seas.",
  "contact": {
    "phone": "+91 4652 240416",
    "whatsapp": "+91 94400 03616"
  },
  "location": {
    "lat": 8.0955,
    "lng": 77.5455,
    "address": "Kanyakumari"
  },
  "images": [
      "https://gos3.ibcdn.com/ba596f5d-6a6f-46f9-b0b1-7952c9a76e1d.jpeg",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/280690521.jpg?k=e0731cc579c27b16a9eaaa2e456b7f89ca42005f18e92d26518e208c6a800ff5&o=",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTe4OLLGAGuyGLO7pUXoDhXC4I3tMzBJXLl5g&s",
      "https://content3.jdmagicbox.com/comp/kanyakumari/09/9999pmulchnstd1200109/catalogue/rehoboth-hotel-vivekanandapuram-kanyakumari-hotels-4qyz8s44v1.jpg",
      "https://q-xx.bstatic.com/xdata/images/hotel/840x460/248090040.jpg?k=e3578010d6d97d8b42d7e275eb7ed0a5e71f04bcfd01909258369b34f6fb149f&o=",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgG2n1EVVnmD0aYJWwUAQyxYMq81yIUnGiww&s"
    ],
  "amenities": [
    "Room Service",
    "24/7 Security",
    "Terrace",
    "TV",
    "Lockers",
    "WiFi",
    "Common Lounge",
    "Travel Desk",
    "AC",
    "Power Backup",
    "Parking",
    "Housekeeping"
  ]
},
  {
  "id": 135,
  "name": "Joppa House",
  "pricePerNight": 2000,
  "rating": 3.6,
  "reviews": 400,
  "description": "Wake up to spectacular sunrise views from your private balcony. Our property offers exclusive amenities tailored for the ultimate relaxation. Cozy, clean, and convenient. Our hotel is renowned for its friendly atmosphere and close proximity to the Vivekananda Rock Memorial ferry.",
  "contact": {
    "phone": "+91 4652 240429",
    "whatsapp": "+91 94400 03729"
  },
  "location": {
    "lat": 8.09,
    "lng": 77.549,
    "address": "Beach Road Area, Kanyakumari"
  },
  "images": [
      "https://gos3.ibcdn.com/75a800a9-3848-4168-a766-cd0a2fb75af8.jpg",
      "https://content.jdmagicbox.com/comp/kanyakumari/g7/9999p4653.4653.220509232513.k7g7/catalogue/joppa-house-kanyakumari-kanyakumari-cottages-on-hire-ktcnfxocqp.jpg",
      "https://rukmini-ct.flixcart.com/w_2048,f_auto,q_auto/ct-hotel-images/places/hotels/cms/4486/4486809/images/551893382.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeNY5Kpj-3fzocgnwwUrztSRIvJpscTc3cEQ&s",
      "https://imgservice.casai.com/500x245/geethanjali-homes-in-kanyakumari-bc-14830528-0.jpg",
      "https://lh3.googleusercontent.com/proxy/-46-gs40tZx3yK-R3mJ0Wpe-xaC_aktG2CRPrCY13Kx-n-QQsHGadiPdb5xTYXpkq4bB5zIB4w3FPrHLhmsM6i9kBu0J6dqt0MGTr4ToJz4s2qoeWWMx46NsB4oUjJIIHASNZllP6rSH2tVpfzj_9PAkQCSnK70=w624-h312-n-k",
      "https://imgcy.trivago.com/c_fill,d_dummy.jpeg,e_sharpen,f_auto,h_261.73,q_auto,w_466/hardcodedimages/web-app/theme-landing-link-carousel/luxury-hotels.jpeg"
    ],
  "amenities": [
    "Sea View",
    "Room Service",
    "AC",
    "Laundry",
    "Travel Desk",
    "Pool",
    "Beach Access",
    "Balcony",
    "Sunbeds",
    "WiFi"
  ]
},
  {
  "id": 136,
  "name": "Hotel Rehoboth Grand",
  "pricePerNight": 2800,
  "rating": 3.9,
  "reviews": 200,
  "description": "A peaceful haven away from the city bustle. Ideal for travelers seeking quiet comfort, with easy access to the majestic ocean and local markets. An iconic stay boasting unmatched sea-facing rooms. Unwind by the pool or indulge in our rooftop restaurant's exquisite seafood delicacies.",
  "contact": {
    "phone": "+91 4652 240442",
    "whatsapp": "+91 94400 03842"
  },
  "location": {
    "lat": 8.0915,
    "lng": 77.544,
    "address": "Kanyakumari"
  },
  "images": [
      "https://content.skyscnr.com/available/2515521442/2515521442_WxH.jpg",
      "https://www.rehobothgrandkanyakumari.com/images/b1.jpg",
      "https://content3.jdmagicbox.com/v2/comp/kanyakumari/x5/9999p4653.4653.200618203129.n5x5/catalogue/hotel-rehoboth-grand-vivekanandapuram-kanyakumari-3-star-hotels-meyt1gb7sx.jpg",
      "https://www.rehobothgrandkanyakumari.com/images/ar2_b.jpg",
      "https://q-xx.bstatic.com/xdata/images/hotel/square600/380542152.webp?k=087673260bbe3bf6240ec2151f77a7ec43267d27b4e0aa48484aefbcf636bae1&o=&a=2195102",
      "https://imgcy.trivago.com/c_fill,d_dummy.jpeg,e_sharpen:60,f_auto,h_267,q_40,w_400/partner-images/33/2c/358c33d63856982c50f1e6a7f10695801c566137d7f805fdd22cdb556ba8.jpeg"
    ],
  "amenities": [
    "Elevator",
    "WiFi",
    "Restaurant",
    "Travel Desk",
    "Sea View",
    "Bar",
    "Gym",
    "Laundry",
    "Banquet",
    "Room Service",
    "Parking"
  ]
},
  {
  "id": 137,
  "name": "Arlinjai Paradise",
  "pricePerNight": 2400,
  "rating": 3.5,
  "reviews": 300,
  "description": "Experience luxury redefined with our premium suites and panoramic vistas. Located perfectly to catch both the sunrise and sunset over the meeting seas. Designed for the modern explorer. We offer smart amenities, high-speed connectivity, and a strategic location in the center of Kanyakumari.",
  "contact": {
    "phone": "+91 4652 240455",
    "whatsapp": "+91 94400 03955"
  },
  "location": {
    "lat": 8.0885,
    "lng": 77.5418,
    "address": "Beach Road, Kanyakumari"
  },
  "images":  [
      "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/202111231225435790-f3fe78b6350011edbbea0a58a9feac02.jpg?&output-quality=75&downsize=375:218&crop=375:218;6,0&output-format=jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbx_M3yOVPfz6Lekm7atso3dN8jEz8_4Lscg&s",
      "https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?auto=format&fit=crop&q=80&w=800",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDCZGCTw9d8iFlQ4wMVbX6debDnO__QcO1Tw&s",
      "https://arlinjai-paradise.hotelsintamilnadu.com/data/Pics/OriginalPhoto/17435/1743571/1743571991/arlinjai-paradise-kanyakumari-pic-9.JPEG",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/513941296.jpg?k=e135ac8c98dd3cdd4227236ca2efae069c2d673ede910e3c2264ada341a7c7a7&o=",
      "https://arlinjai-paradise.hotelsintamilnadu.com/data/Pics/OriginalPhoto/15363/1536335/1536335203/arlinjai-paradise-kanyakumari-pic-33.JPEG"
    ],
  "amenities": [
    "Beach Access",
    "AC",
    "Sea View",
    "Sunbeds",
    "Pool",
    "WiFi",
    "Parking",
    "Travel Desk",
    "Balcony",
    "Restaurant",
    "Boat Tours",
    "Room Service"
  ]
},
  {
  "id": 138,
  "name": "Sunset Point Beach Hotel",
  "pricePerNight": 3000,
  "rating": 4,
  "reviews": 450,
  "description": "Cozy, clean, and convenient. Our hotel is renowned for its friendly atmosphere and close proximity to the Vivekananda Rock Memorial ferry. Embrace the coastal breeze at our beautifully appointed property. Enjoy premium hospitality with a local touch, ensuring an unforgettable getaway.",
  "contact": {
    "phone": "+91 4652 240468",
    "whatsapp": "+91 94400 04068"
  },
  "location": {
    "lat": 8.0895,
    "lng": 77.54,
    "address": "Near Sunset Point, Kanyakumari"
  },
  "images":  [
      "https://www.holidify.com/images/cmsuploads/compressed/64059676_20220223170957.jpg",
      "https://media-cdn.tripadvisor.com/media/photo-s/32/2a/93/03/grand-ocean-view-with.jpg",
      "https://media-cdn.tripadvisor.com/media/photo-s/08/8d/06/da/the-seashore-hotel.jpg",
      "https://res.cloudinary.com/dyiffrkzh/image/upload/c_fill,f_auto,fl_progressive.strip_profile,g_center,h_400,q_auto,w_700/v1725429991/banbanjara/jcv4zi630x4s4sguqm09.jpg",
      "https://q-xx.bstatic.com/xdata/images/hotel/840x460/818737508.jpg?k=bfe738c0dab1b7654b39aae866d0ab3b0ae92daba9ebfcefc88392883614afdf&o=",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmFEQp5iit_nSdt7TwlAtsDcovI6hsipeOtQ&s"
    ],
  "amenities": [
    "Restaurant",
    "Sunbeds",
    "Room Service",
    "Beach Access",
    "Travel Desk",
    "Sea View",
    "Boat Tours",
    "WiFi",
    "Balcony",
    "Parking"
  ]
},
  {
  "id": 139,
  "name": "Boopathi Lodge",
  "pricePerNight": 1000,
  "rating": 3.1,
  "reviews": 400,
  "description": "An iconic stay boasting unmatched sea-facing rooms. Unwind by the pool or indulge in our rooftop restaurant's exquisite seafood delicacies. Experience world-class hospitality in the heart of Kanyakumari. A serene retreat perfect for families and couples looking for a memorable stay.",
  "contact": {
    "phone": "+91 4652 240481",
    "whatsapp": "+91 94400 04181"
  },
  "location": {
    "lat": 8.0938,
    "lng": 77.5402,
    "address": "Cape Road, Kanyakumari"
  },
  "images": [
      "https://gos3.ibcdn.com/d5d920e6560711ea9cf00242ac110002.jpg",
      "https://content.jdmagicbox.com/comp/kanyakumari/t1/9999p4652.4652.110326151529.c4t1/catalogue/boopathi-lodge-kanyakumari-da6a6.jpg",
      "https://r1imghtlak.ibcdn.com/4d9d7276669011eda8110a58a9feac02.jpg",
      "https://content3.jdmagicbox.com/comp/kanyakumari/t1/9999p4652.4652.110326151529.c4t1/catalogue/boopathi-lodge-kanyakumari-f53gs.jpg",
      "https://r1imghtlak.mmtcdn.com/8cbfb804669211edb2ad0a58a9feac02.jpg",
      "https://files.yappe.in/place/full/boopathi-lodge-910492.webp"
    ],
  "amenities": [
    "Parking",
    "Lockers",
    "Terrace",
    "Housekeeping",
    "Room Service",
    "WiFi",
    "Travel Desk",
    "Common Lounge",
    "AC",
    "24/7 Security",
    "Power Backup"
  ]
},
  {
  "id": 140,
  "name": "Thiraviam Tourist Home",
  "pricePerNight": 1300,
  "rating": 4.3,
  "reviews": 900,
  "description": "Designed for the modern explorer. We offer smart amenities, high-speed connectivity, and a strategic location in the center of Kanyakumari. Breathtaking views and elegant interiors await you. Located just minutes away from the main attractions, making it the perfect base for your trip.",
  "contact": {
    "phone": "+91 4652 240494",
    "whatsapp": "+91 94400 04294"
  },
  "location": {
    "lat": 8.0862,
    "lng": 77.5395,
    "address": "North Street, Kanyakumari"
  },
  "images":  [
      "https://r1imghtlak.mmtcdn.com/1e193524541511eb99cc0242ac110003.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpbDAmKaNiv_QAoN-W-Bo4nJnOaP2cxXBfOw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXsBYAsmndpQyZKVUNxzBebMi3eY7MZw2xmQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2a7ES0oQ_f4dBZC5uDCaf8kuLP3Npbn_Xqw&s",
      "https://content3.jdmagicbox.com/v2/comp/kanyakumari/v3/9999p4653.4653.211001024938.g2v3/catalogue/thiraviam-tourist-home-north-car-street-kanyakumari-hotels-jbauot9awh.jpg",
      "https://thiraviam-tourist-home.hotelsintamilnadu.com/data/Pics/OriginalPhoto/11402/1140203/1140203734/thiraviam-tourist-home-kanyakumari-pic-11.JPEG" 
    ],
  "amenities": [
    "24/7 Security",
    "Power Backup",
    "Parking",
    "AC",
    "WiFi",
    "Common Lounge",
    "Housekeeping",
    "Room Service",
    "Lockers",
    "Travel Desk",
    "Terrace",
    "TV"
  ]
},
  {
  "id": 141,
  "name": "C Gate Residency",
  "pricePerNight": 1800,
  "rating": 3.4,
  "reviews": 300,
  "description": "Embrace the coastal breeze at our beautifully appointed property. Enjoy premium hospitality with a local touch, ensuring an unforgettable getaway. A perfect blend of modern comfort and traditional charm. Enjoy authentic coastal cuisine and unmatched service from our dedicated staff.",
  "contact": {
    "phone": "+91 4652 240507",
    "whatsapp": "+91 94400 04407"
  },
  "location": {
    "lat": 8.088,
    "lng": 77.544,
    "address": "Golden Four Way Road, Kanyakumari"
  },
  "images":  [
      "https://media-cdn.tripadvisor.com/media/photo-s/17/bc/22/e6/oyo-5620-hotel-c-gate.jpg",
      "https://pix10.agoda.net/hotelImages/6602296/-1/9b72633fc37b649fc92f23557413e76d.jpg?ca=9&ce=1&s=414x232",
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/5a/b5/b3/deluxe-triple-bed.jpg?w=900&h=500&s=1",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9AAEfidWae2TiC-_4UwfCYV9FQdJVYTb74w&s",
      "https://content.jdmagicbox.com/v2/comp/kanyakumari/h5/9999p4653.4653.160613122232.r1h5/catalogue/cgate-residency-vivekanandapuram-kanyakumari-3-star-hotels-ndk02lb1j1-250.jpg",
      "https://r1imghtlak.mmtcdn.com/c93d07a86b8111e787e40a4cef95d023.jpg"
    ],
  "amenities": [
    "WiFi",
    "Infinity Pool",
    "Sea View",
    "Travel Desk",
    "Banquet",
    "24/7 Security",
    "Restaurant",
    "Parking",
    "Elevator",
    "AC"
  ]
}
];

// 🔥 FINAL ENRICHMENT
export const enrichedAccommodations = (accommodationsData || []).map(hotel => ({
  ...hotel,
  nearbyAttractions: getNearbyAttractions(hotel),
  famousFood: famousFoodMaster,
  culture: cultureMaster
}));