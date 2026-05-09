export const accommodationsData = [
  // HOTELS (10)
  {
    id: 101,
    name: "Hotel Sea View",
    type: "hotel",
    pricePerNight: 4500,
    discountedPrice: 3800,
    description: "Experience the ultimate sea-facing stay at the tip of India. Hotel Sea View offers panoramic views of the Vivekananda Rock Memorial and the vast ocean.",
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
    ],
    location: {
      lat: 8.0883,
      lng: 77.5413,
      address: "East Car Street, Kanyakumari",
      distanceToBeach: "50 meters"
    },
    amenities: ["WiFi", "Parking", "Restaurant", "AC", "TV", "Room Service", "Pool"],
    rating: 4.5,
    reviews: 1250,
    isTribalOwned: false,
    isVerified: true,
    contact: "+91 4652 247001",
    checkIn: "12:00 PM",
    checkOut: "11:00 AM",
    availableRooms: 15
  },
  {
    id: 102,
    name: "Hotel Tamil Nadu (TTDC)",
    type: "hotel",
    pricePerNight: 2800,
    discountedPrice: 2400,
    description: "Official state-run hotel offering a blend of tradition and comfort. Located closest to the ferry point.",
    imageUrl: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800",
    location: {
      lat: 8.0775,
      lng: 77.5542,
      address: "Near Ferry Point, Kanyakumari"
    },
    rating: 4.1,
    reviews: 3400,
    isVerified: true
  },
  {
    id: 103,
    name: "Hotel Sun Park",
    type: "hotel",
    pricePerNight: 3200,
    discountedPrice: 2900,
    imageUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800",
    location: { address: "Main Road, Kanyakumari" },
    rating: 4.3,
    isVerified: true
  },
  {
    id: 104,
    name: "Hotel Gopi",
    type: "hotel",
    pricePerNight: 1800,
    discountedPrice: 1500,
    imageUrl: "https://lh3.googleusercontent.com/p/AF1QipNWzTEylgWi_u59hls9roaiDT5mGjMLdQWG2UX4=s1360-w1360-h1020-rw",
    rating: 3.9
  },
  {
    id: 105,
    name: "Seashore Hotel",
    type: "hotel",
    pricePerNight: 5500,
    discountedPrice: 5000,
    imageUrl: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&q=80&w=800",
    rating: 4.6,
    isVerified: true
  },
  {
    id: 106,
    name: "The Sea Queen Hotel",
    type: "hotel",
    pricePerNight: 2200,
    imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800",
    rating: 4.0
  },
  {
    id: 107,
    name: "Hotel Kings",
    type: "hotel",
    pricePerNight: 2500,
    imageUrl: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800",
    rating: 4.2
  },
  {
    id: 108,
    name: "Hotel Cape",
    type: "hotel",
    pricePerNight: 2000,
    imageUrl: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&q=80&w=800",
    rating: 4.1
  },
  {
    id: 109,
    name: "The Residency",
    type: "hotel",
    pricePerNight: 6000,
    imageUrl: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800",
    rating: 4.7,
    isVerified: true
  },
  {
    id: 110,
    name: "Sparsa Resort (Kanyakumari)",
    type: "hotel",
    pricePerNight: 7500,
    discountedPrice: 6800,
    description: "An eco-friendly luxury resort offering premium amenities and unmatched views.",
    imageUrl: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=800",
    rating: 4.8,
    isVerified: true
  },

  // RESORTS (5)
  {
    id: 201,
    name: "Estuary Sarovar Premiere",
    type: "resort",
    pricePerNight: 9500,
    imageUrl: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?auto=format&fit=crop&q=80&w=800",
    location: { address: "Poovar Island, Near Kanyakumari" },
    rating: 4.9,
    isVerified: true
  },
  {
    id: 202,
    name: "VGP Golden Beach Resort",
    type: "resort",
    pricePerNight: 5000,
    imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800",
    rating: 4.4
  },
  {
    id: 203,
    name: "Ramraj Resort",
    type: "resort",
    pricePerNight: 4000,
    imageUrl: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800",
    rating: 4.2
  },
  {
    id: 204,
    name: "Sea Breeze Resort",
    type: "resort",
    pricePerNight: 3500,
    imageUrl: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80&w=800",
    rating: 4.1
  },
  {
    id: 205,
    name: "Coral Bay Resort",
    type: "resort",
    pricePerNight: 8000,
    imageUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800",
    rating: 4.7
  },

  // HOMESTAYS (6)
  {
    id: 301,
    name: "Kanyakumari Homestay",
    type: "homestay",
    pricePerNight: 1200,
    imageUrl: "https://a0.muscache.com/im/pictures/miso/Hosting-875922122793046957/original/2e9bb54a-4d61-4147-b26a-257244cdef1b.jpeg?im_w=720",
    rating: 4.5
  },
  {
    id: 302,
    name: "Beachside Cottage",
    type: "homestay",
    pricePerNight: 1800,
    imageUrl: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80&w=800",
    rating: 4.7,
    isTribalOwned: true
  },
  {
    
  },
  {
    id: 303,
    name: "Mama's Homestay",
    type: "homestay",
    pricePerNight: 800,
    imageUrl: "https://ruteng-mamashomestay.com/wp-content/uploads/2025/03/572753812.jpg",
    rating: 4.8
  },
  {
    id: 304,
    name: "Coastal Comforts",
    type: "homestay",
    pricePerNight: 2000,
    imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800",
    rating: 4.4
  },

  // ECO-LODGES (4)
  {
    id: 401,
    name: "Green Earth Eco Lodge",
    type: "eco-lodge",
    pricePerNight: 3500,
    imageUrl: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    isTribalOwned: true,
    isVerified: true
  },
  {
    id: 402,
    name: "Nature's Nest",
    type: "eco-lodge",
    pricePerNight: 2500,
    imageUrl: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=800",
    rating: 4.7
  },
  {
    id: 403,
    name: "Palm Grove Eco Stay",
    type: "eco-lodge",
    pricePerNight: 2200,
    imageUrl: "https://images.unsplash.com/photo-1433086566580-254e2fe6198f?auto=format&fit=crop&q=80&w=800",
    rating: 4.6,
    isTribalOwned: true
  },
  {
    id: 404,
    name: "Tribal Heritage Stay",
    type: "eco-lodge",
    pricePerNight: 3000,
    imageUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb773b09?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    isTribalOwned: true,
    isVerified: true
  }
];
