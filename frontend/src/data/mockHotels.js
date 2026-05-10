// Helper to generate 15+ images per hotel by repeating or adding variations
const generateImages = (baseImages, count = 15) => {
    let result = [...baseImages];
    const placeholders = [
        'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1544161515-4ae6b9181192?auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1563911302283-d2bc129e7570?auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80'
    ];
    while (result.length < count) {
        result.push(placeholders[result.length % placeholders.length]);
    }
    return result;
};

export const mockHotels = [
    {
        id: '101',
        name: 'Hotel Sea View',
        rating: 4.5,
        reviewsCount: 1250,
        location: { lat: 8.0883, lng: 77.5413 },
        address: 'Beach Road, Kanyakumari',
        pricePerNight: 3800,
        description: 'Experience the ultimate sea-facing stay at the tip of India. Hotel Sea View offers panoramic views of the Vivekananda Rock Memorial and the vast ocean. Witness the spectacular sunrise and sunset right from your balcony. Our property offers world-class amenities and unparalleled hospitality, making it the perfect choice for your getaway.',
        amenities: [
            { name: 'Free High-Speed WiFi', icon: 'Wifi' },
            { name: 'Complimentary Breakfast', icon: 'Coffee' },
            { name: 'Free Parking', icon: 'Car' },
            { name: 'Air Conditioning', icon: 'Wind' },
            { name: 'Ocean View', icon: 'Waves' },
            { name: '24/7 Room Service', icon: 'Clock' },
        ],
        policies: {
            checkIn: '12:00 PM',
            checkOut: '11:00 AM',
            cancellation: 'Free cancellation up to 48 hours before check-in.'
        },
        images: generateImages([
            'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80'
        ]),
        reviews: {
            overall: 4.5,
            label: 'Exceptional',
            count: 1250,
            rankText: '#2 of 45 Hotels in Kanyakumari',
            categories: { location: 5.0, rooms: 4.5, cleanliness: 4.7, service: 4.6, sleep: 4.4 },
            summary: 'Travelers highly praise the panoramic ocean views and the convenience of watching the sunrise directly from their rooms.'
        },
        attractions: [
            {
                id: 'a1',
                name: 'Vivekananda Rock Memorial',
                description: 'A spiritual monument on a rock island. Reached by a short ferry ride, it offers panoramic views of the confluence of the three oceans.',
                distance: '1.2 km',
                location: { lat: 8.0781, lng: 77.5553 },
                timings: '8:00 AM - 4:00 PM',
                price: 150,
                mapsLink: 'https://www.google.com/maps/search/?api=1&query=Vivekananda+Rock+Memorial',
                images: [
                    'https://images.unsplash.com/photo-1621319747192-36c53573215c?auto=format&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1623061186716-e82a93da6c88?auto=format&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80'
                ]
            },
            {
                id: 'a2',
                name: 'Gandhi Memorial Mandapam',
                description: 'Built on the spot where the urn containing Mahatma Gandhi\'s ashes was kept. Unique architecture that allows sun rays to fall on the ash-spot on his birthday.',
                distance: '0.8 km',
                location: { lat: 8.0810, lng: 77.5505 },
                timings: '7:00 AM - 7:00 PM',
                price: 0,
                mapsLink: 'https://www.google.com/maps/search/?api=1&query=Gandhi+Memorial+Mandapam',
                images: [
                    'https://images.unsplash.com/photo-1582512390362-d6a33b4450c1?auto=format&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80'
                ]
            },
            {
                id: 'a3',
                name: 'Kanyakumari Beach',
                description: 'The southernmost tip of India. Famous for its multi-colored sand and the unique phenomenon of sunrise and sunset over the ocean.',
                distance: '0.9 km',
                location: { lat: 8.0815, lng: 77.5520 },
                timings: '24 Hours',
                price: 0,
                mapsLink: 'https://www.google.com/maps/search/?api=1&query=Kanyakumari+Beach',
                images: [
                    'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1601058269784-954cb3a70ba5?auto=format&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1563911302283-d2bc129e7570?auto=format&fit=crop&q=80'
                ]
            },
            {
                id: 'a4',
                name: 'Bhagavathy Amman Temple',
                description: 'An ancient temple dedicated to Goddess Kanya Kumari. One of the 51 Shakti Peethas.',
                distance: '0.7 km',
                location: { lat: 8.0805, lng: 77.5515 },
                timings: '4:30 AM - 12:30 PM, 4:00 PM - 8:30 PM',
                price: 0,
                mapsLink: 'https://www.google.com/maps/search/?api=1&query=Bhagavathy+Amman+Temple',
                images: [
                    'https://images.unsplash.com/photo-1544161515-4ae6b9181192?auto=format&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80'
                ]
            }
        ],
        cultures: [
            {
                id: 'c1',
                name: 'Cape Festival',
                description: 'A three-day festival celebrated with cultural programs, folk dances, and music.',
                season: 'October',
                significance: 'Promotes tourism and showcases local arts and heritage.',
                image: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&q=80'
            }
        ]
    },
    {
        id: '102',
        name: 'Hotel Tamil Nadu',
        rating: 4.1,
        reviewsCount: 3400,
        location: { lat: 8.0850, lng: 77.5450 },
        address: 'City Center, Kanyakumari',
        pricePerNight: 1200,
        description: 'Official state-run hotel offering a blend of tradition and comfort in the City Center. Known for its spacious rooms and central location, it provides easy access to all major transit points.',
        amenities: [
            { name: 'Free Parking', icon: 'Car' },
            { name: 'Restaurant', icon: 'Coffee' },
            { name: 'Air Conditioning', icon: 'Wind' },
            { name: 'WiFi', icon: 'Wifi' },
        ],
        policies: {
            checkIn: '12:00 PM',
            checkOut: '11:00 AM',
            cancellation: 'Standard government hotel cancellation policy applies.'
        },
        images: generateImages([
            'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1563911302283-d2bc129e7570?auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?auto=format&fit=crop&q=80'
        ]),
        reviews: {
            overall: 4.1,
            label: 'Good',
            count: 3400,
            rankText: '#10 of 45 Hotels in Kanyakumari',
            categories: { location: 4.8, rooms: 3.9, cleanliness: 4.0, service: 4.1, sleep: 4.0 },
            summary: 'Guests appreciate the value for money and the convenient central location.'
        },
        attractions: [
            {
                id: 'a4',
                name: 'Bhagavathy Amman Temple',
                description: 'An ancient temple dedicated to Goddess Kanya Kumari. One of the 51 Shakti Peethas.',
                distance: '0.6 km',
                location: { lat: 8.0805, lng: 77.5515 },
                timings: '4:30 AM - 12:30 PM, 4:00 PM - 8:30 PM',
                price: 0,
                mapsLink: 'https://www.google.com/maps/search/?api=1&query=Bhagavathy+Amman+Temple+Kanyakumari',
                images: [
                    'https://images.unsplash.com/photo-1544161515-4ae6b9181192?auto=format&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80'
                ]
            },
            {
                id: 'a5',
                name: 'Triveni Sangamam',
                description: 'The holy confluence of the Arabian Sea, the Bay of Bengal, and the Indian Ocean.',
                distance: '0.7 km',
                location: { lat: 8.0790, lng: 77.5535 },
                timings: '24 Hours',
                price: 0,
                mapsLink: 'https://www.google.com/maps/search/?api=1&query=Triveni+Sangamam+Kanyakumari',
                images: [
                    'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1601058269784-954cb3a70ba5?auto=format&fit=crop&q=80'
                ]
            },
            {
                id: 'a2',
                name: 'Gandhi Memorial Mandapam',
                description: 'Built on the spot where the urn containing Mahatma Gandhi\'s ashes was kept.',
                distance: '0.8 km',
                location: { lat: 8.0810, lng: 77.5505 },
                timings: '7:00 AM - 7:00 PM',
                price: 0,
                mapsLink: 'https://www.google.com/maps/search/?api=1&query=Gandhi+Memorial+Mandapam',
                images: [
                    'https://images.unsplash.com/photo-1582512390362-d6a33b4450c1?auto=format&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80'
                ]
            }
        ],
        cultures: [
            {
                id: 'c2',
                name: 'Chaitra Purnima',
                description: 'A special full moon day festival.',
                season: 'April / May',
                significance: 'A rare celestial occurrence highly revered locally.',
                image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80'
            }
        ]
    },
    {
        id: '103',
        name: 'Sparsa Resort',
        rating: 4.8,
        reviewsCount: 950,
        location: { lat: 8.0920, lng: 77.5380 },
        address: 'Near Kanyakumari',
        pricePerNight: 6500,
        description: 'An eco-friendly luxury resort offering premium amenities and unmatched views.',
        amenities: [
            { name: 'Infinity Pool', icon: 'Waves' },
            { name: 'Ayurvedic Spa', icon: 'Wind' },
            { name: 'Gym', icon: 'Heart' },
            { name: 'Organic Restaurant', icon: 'Coffee' },
            { name: 'WiFi', icon: 'Wifi' },
            { name: 'Parking', icon: 'Car' },
        ],
        policies: {
            checkIn: '2:00 PM',
            checkOut: '12:00 PM',
            cancellation: 'Free cancellation up to 7 days before check-in.'
        },
        images: generateImages([
            'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80',
            'https://images.unsplash.com/photo-1544161515-4ae6b9181192?auto=format&fit=crop&q=80'
        ]),
        reviews: {
            overall: 4.8,
            label: 'Superb',
            count: 950,
            rankText: '#1 of 12 Resorts in Kanyakumari',
            categories: { location: 4.6, rooms: 4.9, cleanliness: 5.0, service: 4.9, sleep: 5.0 },
            summary: 'Absolutely stunning resort with exceptional service. The eco-friendly approach is visible throughout.'
        },
        attractions: [
            {
                id: 'a6',
                name: 'Vattakottai Fort',
                description: 'A seaside circular fort built in the 18th century.',
                distance: '4.5 km',
                location: { lat: 8.1250, lng: 77.5685 },
                timings: '8:00 AM - 5:00 PM',
                price: 25,
                mapsLink: 'https://www.google.com/maps/search/?api=1&query=Vattakottai+Fort',
                images: [
                    'https://images.unsplash.com/photo-1590418606746-018840f988f0?auto=format&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&q=80'
                ]
            },
            {
                id: 'a7',
                name: 'Sunset Point',
                description: 'A designated spot to view the mesmerizing sunset over the Laccadive Sea.',
                distance: '1.5 km',
                location: { lat: 8.0825, lng: 77.5440 },
                timings: 'Best at Sunset',
                price: 0,
                mapsLink: 'https://www.google.com/maps/search/?api=1&query=Sunset+Point+Kanyakumari',
                images: [
                    'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&q=80'
                ]
            },
            {
                id: 'a8',
                name: 'Suchindram Temple',
                description: 'Famous for its musical pillars and its presiding deity, Thanumalayan.',
                distance: '12.5 km',
                location: { lat: 8.1565, lng: 77.4646 },
                timings: '4:00 AM - 12:00 PM, 5:00 PM - 8:30 PM',
                price: 0,
                mapsLink: 'https://www.google.com/maps/search/?api=1&query=Suchindram+Temple',
                images: [
                    'https://images.unsplash.com/photo-1582512390362-d6a33b4450c1?auto=format&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80'
                ]
            }
        ],
        cultures: [
            {
                id: 'c3',
                name: 'Navaratri Festival',
                description: 'A spectacular 9-day festival featuring classical music.',
                season: 'September / October',
                significance: 'Deep spiritual and cultural celebration.',
                image: 'https://images.unsplash.com/photo-1600025983754-8e1cb1dc572c?auto=format&fit=crop&q=80'
            }
        ]
    }
];
