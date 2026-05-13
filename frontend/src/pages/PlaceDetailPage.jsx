import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, IndianRupee, Camera, Utensils, ChevronLeft, ChevronRight, Navigation, Loader2 } from 'lucide-react';
import { getPlaceById } from '../services/placeDataService';
import { toast } from 'react-hot-toast';

const PlaceDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [place, setPlace] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [directionsLoading, setDirectionsLoading] = useState(false);
  const fromTripPlanner = location.state?.fromTripPlanner;

  useEffect(() => {
    // Parse the ID correctly and fetch data
    const placeData = getPlaceById(id);
    setPlace(placeData);
    setCurrentImageIndex(0);
  }, [id]);

  const handleBack = () => {
    if (fromTripPlanner) {
      navigate('/planner');
    } else if (location.state?.returnTo) {
      navigate(location.state.returnTo);
    } else {
      navigate(-1);
    }
  };

  const handleGetDirections = () => {
    if (directionsLoading || !place) return;
    setDirectionsLoading(true);

    const hasCoords = place.location?.lat && place.location?.lng;
    const coordsDest = hasCoords ? `${place.location.lat},${place.location.lng}` : null;
    const nameDest   = encodeURIComponent(`${place.name || 'Kanyakumari'} Kanyakumari Tamil Nadu`);

    // Open the tab synchronously (avoids popup blockers)
    const mapsTab = window.open('about:blank', '_blank');

    const openFallback = (reason) => {
      const url = hasCoords
        ? `https://www.google.com/maps/dir/?api=1&destination=${coordsDest}&travelmode=driving`
        : `https://www.google.com/maps/search/?api=1&query=${nameDest}`;
      if (mapsTab) mapsTab.location.href = url;
      else window.open(url, '_blank');
      setDirectionsLoading(false);
      if (reason === 'denied')
        toast('Location access denied — showing place on map instead.', { icon: 'ℹ️' });
      else if (reason === 'error')
        toast.error('Could not get your location. Showing place on map.');
    };

    if (!navigator.geolocation) { openFallback(null); return; }

    navigator.geolocation.getCurrentPosition(
      ({ coords: { latitude, longitude } }) => {
        const dest = coordsDest || nameDest;
        const url  = `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=${dest}&travelmode=driving`;
        if (mapsTab) mapsTab.location.href = url;
        else window.open(url, '_blank');
        setDirectionsLoading(false);
      },
      (err) => openFallback(err.code === err.PERMISSION_DENIED ? 'denied' : 'error'),
      { timeout: 8000, maximumAge: 60000 }
    );
  };

  if (!place) return (
    <div className="min-h-screen pt-32 pb-20 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pt-28 pb-20">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Back Button */}
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-orange-500 mb-6 transition font-medium"
        >
          <ArrowLeft size={20} />
          Back to {fromTripPlanner ? 'Trip Planner' : 'Places'}
        </button>

        {/* Full Place Details Card */}
        <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
          
          {/* Header Image */}
          <div className="relative h-[400px]">
            {place.images && place.images.length > 0 ? (
                <>
                    <img
                    src={place.images[currentImageIndex]}
                    alt={place.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/1200x600?text=Image+Not+Found';
                    }}
                    />
                    {place.images.length > 1 && (
                        <>
                            <button
                                onClick={() => setCurrentImageIndex((prev) => (prev - 1 + place.images.length) % place.images.length)}
                                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-sm transition z-10"
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <button
                                onClick={() => setCurrentImageIndex((prev) => (prev + 1) % place.images.length)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-sm transition z-10"
                            >
                                <ChevronRight size={24} />
                            </button>
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full z-10">
                                {currentImageIndex + 1} / {place.images.length}
                            </div>
                        </>
                    )}
                </>
            ) : (
                <img
                src={place.imageUrl || 'https://via.placeholder.com/1200x600?text=Image+Not+Found'}
                alt={place.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/1200x600?text=Image+Not+Found';
                }}
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end pointer-events-none">
              <div className="p-10 w-full">
                <span className="inline-block px-4 py-1.5 bg-orange-500 text-white text-xs font-black uppercase tracking-widest rounded-full mb-4">
                  {place.category}
                </span>
                <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-2">
                  {place.name}
                </h1>
                <p className="text-gray-200 text-lg max-w-2xl font-medium">
                  {place.shortDescription || place.description}
                </p>
              </div>
            </div>
          </div>

          <div className="p-10">
            {/* Quick Info Bar */}
            <div className="flex flex-wrap gap-6 mb-10 pb-8 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-500 rounded-2xl">
                        <Clock size={20} />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 font-bold uppercase">Timings</p>
                        <p className="text-sm font-semibold dark:text-white">{place.openingHours || place.timings}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-green-50 dark:bg-green-900/20 text-green-500 rounded-2xl">
                        <IndianRupee size={20} />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 font-bold uppercase">Entry Fee</p>
                        <p className="text-sm font-semibold dark:text-white">{place.entryFee}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-purple-50 dark:bg-purple-900/20 text-purple-500 rounded-2xl">
                        <MapPin size={20} />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 font-bold uppercase">Location</p>
                        <p className="text-sm font-semibold dark:text-white truncate max-w-[200px]">{place.location?.address || place.location || 'Kanyakumari'}</p>
                    </div>
                </div>

                {/* Get Directions button */}
                <button
                  onClick={handleGetDirections}
                  disabled={directionsLoading}
                  className="ml-auto flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-sm font-bold rounded-2xl hover:shadow-lg hover:scale-105 transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:scale-100"
                >
                  {directionsLoading
                    ? <><Loader2 size={16} className="animate-spin" /> Getting Location...</>
                    : <><Navigation size={16} /> Get Directions</>
                  }
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">About the Place</h3>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg whitespace-pre-line">
                            {place.longDescription || place.description}
                        </p>
                    </div>

                    {place.historicalSignificance && (
                        <div>
                            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Historical Significance</h3>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{place.historicalSignificance}</p>
                        </div>
                    )}

                    {place.localStories && (
                        <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl italic text-gray-600 dark:text-gray-300 border-l-4 border-slate-300 dark:border-slate-600">
                            <span className="font-bold block mb-2 not-italic text-slate-800 dark:text-white">Local Legend:</span>
                            "{place.localStories}"
                        </div>
                    )}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Pro Tips Box */}
                    {place.proTips && place.proTips.length > 0 && (
                        <div className="bg-gradient-to-br from-orange-50 to-pink-50 dark:from-orange-950/30 dark:to-pink-950/30 p-6 rounded-3xl border border-orange-100 dark:border-orange-900/50">
                            <h3 className="text-lg font-bold text-orange-600 dark:text-orange-400 mb-4 flex items-center gap-2">
                                💡 Insider Tips
                            </h3>
                            <ul className="space-y-3">
                                {place.proTips.map((tip, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                                        <span className="text-orange-500 font-black mt-0.5">•</span>
                                        {tip}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Photography Spots */}
                    {place.photographySpots && place.photographySpots.length > 0 && (
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                                <Camera size={18} className="text-blue-500" /> Best Photo Spots
                            </h3>
                            <ul className="space-y-3">
                                {place.photographySpots.map((spot, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                                        <span className="text-blue-500 font-bold mt-0.5">-</span>
                                        {spot}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Nearby Eateries */}
                    {place.nearbyEateries && place.nearbyEateries.length > 0 && (
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                                <Utensils size={18} className="text-green-500" /> Nearby Eateries
                            </h3>
                            <ul className="space-y-3">
                                {place.nearbyEateries.map((eatery, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                                        <span className="text-green-500 font-bold mt-0.5">-</span>
                                        {eatery}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceDetailPage;
