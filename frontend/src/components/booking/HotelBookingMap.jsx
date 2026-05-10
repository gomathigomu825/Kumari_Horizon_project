// frontend/src/components/booking/HotelMap.jsx
import React from 'react';
import { GoogleMap, MarkerF, CircleF } from '@react-google-maps/api';

const HotelMap = ({ hotelLocation, nearbyPlaces, onPlaceClick }) => {
    const mapContainerStyle = {
        width: '100%',
        height: '400px',
        borderRadius: '2rem', // More premium rounded corners
    };

    const center = {
        lat: parseFloat(hotelLocation?.lat) || 8.0883,
        lng: parseFloat(hotelLocation?.lng) || 77.5513
    };

    const mapOptions = {
        disableDefaultUI: true,
        zoomControl: true,
        styles: [
            {
                "featureType": "poi",
                "stylers": [{ "visibility": "off" }]
            }
        ]
    };

    if (!window.google) {
        return (
            <div className="bg-slate-50 dark:bg-slate-900 rounded-[2rem] h-[400px] flex items-center justify-center border-2 border-dashed border-slate-100 dark:border-slate-800">
                <div className="text-center">
                    <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Initializing Maps...</p>
                </div>
            </div>
        );
    }

    return (
        <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={center}
            zoom={14}
            options={mapOptions}
        >
            {/* Hotel Marker */}
            <MarkerF
                position={center}
                zIndex={10}
                title="Your Hotel"
            />

            {/* 1.5km Radius Circle for better context */}
            <CircleF
                center={center}
                radius={1500}
                options={{
                    fillColor: '#FF6B35',
                    fillOpacity: 0.1,
                    strokeColor: '#FF6B35',
                    strokeWeight: 1,
                    strokeOpacity: 0.5,
                    clickable: false
                }}
            />

            {/* Nearby Places */}
            {nearbyPlaces?.map((place, index) => (
                <MarkerF
                    key={index}
                    position={{ lat: parseFloat(place.lat), lng: parseFloat(place.lng) }}
                    icon={{
                        url: 'https://maps.google.com/mapfiles/ms/icons/blue-dot.png',
                        scaledSize: new window.google.maps.Size(30, 30)
                    }}
                    onClick={() => onPlaceClick?.(place)}
                />
            ))}
        </GoogleMap>
    );
};

export default HotelMap;