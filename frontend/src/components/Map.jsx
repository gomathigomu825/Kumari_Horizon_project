import React, { useState } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';

const center = {
  lat: 8.0883,
  lng: 77.5385
};

const Map = ({ accommodations }) => {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: "YOUR_GOOGLE_MAPS_API_KEY" // Placeholder
  });

  const [selected, setSelected] = useState(null);

  const containerStyle = {
    width: '100%',
    height: '500px',
    borderRadius: '1rem'
  };

  if (!isLoaded) return <div className="h-[500px] w-full bg-slate-200 animate-pulse rounded-2xl flex items-center justify-center">Loading Maps...</div>;

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={11}
    >
      {accommodations?.map((acc) => (
        <Marker
          key={acc._id}
          position={{
            lat: acc.location.coordinates[1],
            lng: acc.location.coordinates[0]
          }}
          onClick={() => setSelected(acc)}
        />
      ))}

      {selected && (
        <InfoWindow
          position={{
            lat: selected.location.coordinates[1],
            lng: selected.location.coordinates[0]
          }}
          onCloseClick={() => setSelected(null)}
        >
          <div className="p-2 min-w-[150px]">
            <h3 className="font-bold text-slate-800">{selected.name}</h3>
            <p className="text-sm text-slate-600">₹{selected.pricePerNight} / night</p>
            {selected.isTribalOwned && (
              <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded-full mt-1 inline-block">
                Tribal Owned
              </span>
            )}
            <button 
              onClick={() => window.location.href = `/booking/${selected._id}`}
              className="mt-2 w-full bg-primary text-white text-[10px] py-1 rounded"
            >
              Book Now
            </button>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export default React.memo(Map);
