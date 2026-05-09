import React, { useCallback, useState } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';
import { useNavigate } from 'react-router-dom';

const containerStyle = {
  width: '100%',
  height: '100%'
};

const center = {
  lat: 8.0883,
  lng: 77.5385
};

const MapComponent = ({ stays }) => {
  const navigate = useNavigate();
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ""
  });

  const [selectedStay, setSelectedStay] = useState(null);

  const onSelect = (stay) => {
    setSelectedStay(stay);
  };

  return isLoaded ? (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={13}
      options={{
        styles: [
          {
            "featureType": "all",
            "elementType": "labels.text.fill",
            "stylers": [{"color": "#7c93a3"}]
          },
          {
            "featureType": "water",
            "elementType": "geometry",
            "stylers": [{"color": "#e9e9e9"}]
          }
        ],
        disableDefaultUI: false,
        zoomControl: true,
      }}
    >
      {stays.map((stay) => (
        <Marker
          key={stay._id}
          position={{
            lat: stay.location.coordinates[1],
            lng: stay.location.coordinates[0]
          }}
          onClick={() => onSelect(stay)}
          icon={{
            url: stay.isTribalOwned ? '/marker-tribal.svg' : '/marker-standard.svg',
            scaledSize: new window.google.maps.Size(40, 40)
          }}
        />
      ))}

      {selectedStay && (
        <InfoWindow
          position={{
            lat: selectedStay.location.coordinates[1],
            lng: selectedStay.location.coordinates[0]
          }}
          onCloseClick={() => setSelectedStay(null)}
        >
          <div className="p-2 min-w-[200px] space-y-2 cursor-pointer" onClick={() => navigate(`/accommodations/${selectedStay._id}`)}>
            <img src={selectedStay.images[0]} alt={selectedStay.name} className="w-full h-24 object-cover rounded-lg" />
            <h4 className="font-bold text-sm text-slate-800">{selectedStay.name}</h4>
            <p className="text-xs font-black text-primary">₹{selectedStay.pricePerNight} / Night</p>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  ) : <div className="w-full h-full bg-slate-100 animate-pulse" />;
};

export default MapComponent;
