export const religiousPlaces = {
  hindu: [
    {
      id: 1,
      name: "Bhagavathy Amman Temple",
      faith: "Hindu",
      description: "3000-year-old sacred temple dedicated to Goddess Kanyakumari",
      longDescription: "One of the 51 Shakti Peethas, this temple is where the goddess Parvati meditated...",
      festivals: ["Navaratri", "Kumbhabhishekam", "Chaitra Pournami"],
      timings: "6:00 AM - 12:00 PM, 4:00 PM - 8:00 PM",
      dressCode: "Modest traditional attire preferred",
      entryFee: "Free",
      location: "Kanyakumari Beach Road",
      imageUrl: "https://www.visittemples.com/uploads/temple/image/5_1618185600.JPG",
      rating: 4.8
    },
    {
      id: 2,
      name: "Suchindram Temple",
      faith: "Hindu",
      description: "Famous for musical pillars and 18-feet Hanuman statue",
      festivals: ["Brahmotsavam", "Thai Poosam", "Navaratri"],
      timings: "5:00 AM - 12:00 PM, 4:00 PM - 8:00 PM",
      dressCode: "Traditional wear required",
      entryFee: "₹10",
      location: "Suchindram, Kanyakumari",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/82/SUCHINDAM_%283%29.jpg"
    },
    {
      id: 3,
      name: "Vivekananda Rock Memorial",
      faith: "Hindu",
      description: "Meditation spot of Swami Vivekananda",
      festivals: ["Swami Vivekananda Jayanti"],
      timings: "8:00 AM - 4:00 PM",
      entryFee: "₹20 (includes ferry)",
      location: "Off Kanyakumari Coast",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b6/RockMemorial.jpg"
    },
    {
      id: 4,
      name: "Thiruvalluvar Statue",
      faith: "Hindu",
      description: "133-feet statue of Tamil poet-philosopher",
      timings: "8:00 AM - 4:00 PM",
      entryFee: "₹20",
      location: "Off Kanyakumari Coast",
      imageUrl:"https://upload.wikimedia.org/wikipedia/commons/1/1f/Thiruvalluvar_Statue_At_Kanyakumari_%28197523127%29.jpeg"
    }
  ],
  christian: [
    {
      id: 5,
      name: "St. Xavier's Church",
      faith: "Christian",
      description: "Historic 17th-century Catholic church",
      festivals: ["Feast of St. Francis Xavier (Dec 3)", "Christmas", "Easter"],
      timings: "6:00 AM - 8:00 PM",
      dressCode: "Modest attire",
      entryFee: "Free",
      location: "Kottar, Nagercoil",
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpQh1OwLE32Q8Qp_lB7NShRnGdokQqO1L9zQ&s"
    },
    {
      id: 6,
      name: "Our Lady of Ransom Church",
      faith: "Christian",
      description: "Beautiful Gothic-style church facing the sea",
      festivals: ["Feast of Our Lady of Ransom (Sep 24)", "Christmas Midnight Mass"],
      timings: "5:30 AM - 7:30 PM",
      entryFee: "Free",
      location: "Kanyakumari Beach Road",
      imageUrl: "https://www.trawell.in/admin/images/upload/117790486Our-lady-of-ransom-church.jpg"
    },
    {
      id: 7,
      name: "CSI Christ Church",
      faith: "Christian",
      description: "Historic Protestant church built in 1903",
      festivals: ["Good Friday", "Easter Sunday", "Christmas"],
      timings: "8:00 AM - 6:00 PM",
      entryFee: "Free",
      location: "Main Road, Nagercoil",
      imageUrl:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyg5gk9WBoplOO4bLsztOHDeRG6cE-CZEbYA&s"
    }
  ],
  muslim: [
    {
      id: 8,
      name: "Kanyakumari Mosque",
      faith: "Muslim",
      description: "Historic mosque serving the local Muslim community",
      festivals: ["Eid-ul-Fitr", "Eid-ul-Adha", "Milad-un-Nabi"],
      timings: "5:00 AM - 9:00 PM",
      dressCode: "Modest attire, head covering for women",
      entryFee: "Free",
      location: "Kanyakumari Town",
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqB8_JfTmEcCWo2w0lYQD2uP_m-VxN0p5noA&s"
    },
    {
      id: 9,
      name: "Nagercoil Juma Masjid",
      faith: "Muslim",
      description: "Main mosque of Nagercoil with beautiful architecture",
      festivals: ["Friday Jummah prayers", "Ramadan", "Eid celebrations"],
      timings: "5:00 AM - 8:00 PM",
      entryFee: "Free",
      location: "Nagercoil Town",
      imageUrl:"https://content.jdmagicbox.com/v2/comp/kollam/r3/9999px474.x474.200628005812.k1r3/catalogue/jonakappuram-juma-masjid-thangasserry-kollam-mosques-jNlQeFXFKM.jpg"
    }
  ]
};

export const culturalEvents = [
  {
    id: 101,
    name: "Cape Festival",
    description: "Kanyakumari's annual tourism festival with cultural performances",
    month: "October",
    duration: "3 days",
    location: "Kanyakumari Beach"
  },
  {
    id: 102,
    name: "Navaratri Celebrations",
    description: "9-night festival at Bhagavathy Amman Temple with traditional music and dance",
    month: "September-October",
    location: "Bhagavathy Amman Temple"
  },
  {
    id: 103,
    name: "Christmas Celebrations",
    description: "Midnight mass and carol singing at all churches",
    month: "December",
    location: "St. Xavier's Church, Our Lady of Ransom Church"
  },
  {
    id: 104,
    name: "Eid-ul-Fitr",
    description: "Special prayers and community feasts at mosques",
    month: "As per Islamic calendar",
    location: "Kanyakumari Mosque, Nagercoil Juma Masjid"
  }
];
