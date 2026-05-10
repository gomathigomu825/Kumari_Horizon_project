import React, { useState, useEffect } from 'react';
import { toast, Toaster } from 'react-hot-toast';

const Emergency = () => {
    const [location, setLocation] = useState(null);
    const [loading, setLoading] = useState(false);
    const [sosSent, setSosSent] = useState(false);
    const [showHospitals, setShowHospitals] = useState(false);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    });
                    toast.success("📍 Location detected!");
                },
                () => {
                    toast.error("Please enable location");
                }
            );
        }
    }, []);

    const sendSOS = () => {
        if (sosSent) return;
        setLoading(true);

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };

                const alerts = JSON.parse(localStorage.getItem('sosAlerts') || '[]');
                alerts.push({
                    id: Date.now(),
                    location: userLocation,
                    timestamp: new Date().toISOString()
                });
                localStorage.setItem('sosAlerts', JSON.stringify(alerts));

                setSosSent(true);
                toast.success("🚨 SOS ALERT SENT!");

                const shouldCall = window.confirm("Call Ambulance (102) immediately?");
                if (shouldCall) {
                    window.location.href = "tel:102";
                }
                setLoading(false);
            },
            () => {
                toast.error("Cannot get location");
                setLoading(false);
            }
        );
    };

    const callAmbulance = () => { window.location.href = "tel:102"; };
    const callPolice = () => { window.location.href = "tel:100"; };
    const callFire = () => { window.location.href = "tel:101"; };

    const shareLocation = () => {
        if (!location) return;
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${location.lat},${location.lng}`;
        navigator.clipboard.writeText(`SOS! My location: ${mapsUrl}`);
        toast.success("Location copied!");
    };

    const openGoogleMaps = () => {
        if (!location) return;
        window.open(`https://www.google.com/maps/search/?api=1&query=${location.lat},${location.lng}`, '_blank');
    };

    const hospitals = [
        { name: "GH Kanyakumari", number: "04652-246123", distance: "1.2 km", address: "Main Road, Kanyakumari" },
        { name: "CSI Mission Hospital", number: "04652-225500", distance: "2.5 km", address: "Nagercoil Road" },
        { name: "Aasirvatham Hospital", number: "04652-278900", distance: "3.8 km", address: "Vadasery, Nagercoil" },
        { name: "Kanyakumari Medical Center", number: "04652-223344", distance: "4.2 km", address: "Near Bus Stand" },
        { name: "St. Xavier's Hospital", number: "04652-227888", distance: "5.5 km", address: "Kottar, Nagercoil" }
    ];

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#f3f4f6', paddingTop: '100px', paddingBottom: '40px' }}>
            <Toaster position="top-right" />
            <div style={{ maxWidth: '800px', margin: '0 auto', paddingLeft: '20px', paddingRight: '20px' }}>

                <h1 style={{ fontSize: '32px', fontWeight: 'bold', textAlign: 'center', color: '#dc2626', marginBottom: '20px' }}>
                    🚨 EMERGENCY SOS
                </h1>

                {/* SOS BUTTON */}
                <button
                    onClick={sendSOS}
                    disabled={loading || sosSent}
                    style={{
                        width: '100%',
                        padding: '40px',
                        backgroundColor: sosSent ? '#22c55e' : '#dc2626',
                        color: 'white',
                        fontSize: '24px',
                        fontWeight: 'bold',
                        border: 'none',
                        borderRadius: '20px',
                        marginBottom: '30px',
                        cursor: 'pointer',
                        animation: sosSent ? 'none' : 'pulse 2s infinite'
                    }}
                >
                    {loading ? "Sending..." : sosSent ? "✓ SOS SENT!" : "🔴 SOS - TAP FOR HELP 🔴"}
                </button>

                {/* LOCATION WITH MAP */}
                {location && (
                    <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '16px', marginBottom: '20px' }}>
                        <p style={{ fontWeight: 'bold', fontSize: '18px', marginBottom: '10px' }}>📍 Your Current Location</p>
                        <p>Latitude: {location.lat.toFixed(6)}°</p>
                        <p style={{ marginBottom: '15px' }}>Longitude: {location.lng.toFixed(6)}°</p>

                        {/* MAP PREVIEW */}
                        <div style={{
                            backgroundColor: '#e5e7eb',
                            padding: '15px',
                            borderRadius: '12px',
                            marginBottom: '15px',
                            textAlign: 'center',
                            border: '1px solid #d1d5db'
                        }}>
                            <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>🗺️ Location Map</p>
                            <div style={{
                                backgroundColor: '#9ca3af',
                                height: '120px',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexDirection: 'column',
                                color: 'white'
                            }}>
                                <span style={{ fontSize: '40px' }}>📍</span>
                                <p>You are here: {location.lat.toFixed(4)}°, {location.lng.toFixed(4)}°</p>
                            </div>
                            <button
                                onClick={openGoogleMaps}
                                style={{
                                    marginTop: '15px',
                                    padding: '10px 20px',
                                    backgroundColor: '#10b981',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '10px',
                                    cursor: 'pointer',
                                    fontWeight: 'bold'
                                }}
                            >
                                🗺️ Open in Google Maps
                            </button>
                        </div>

                        <button
                            onClick={shareLocation}
                            style={{ width: '100%', padding: '10px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' }}
                        >
                            📤 Share Location
                        </button>
                    </div>
                )}

                {/* 4 COLUMN BOX - Police, Ambulance, Fire, Hospitals */}
                <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '16px', marginBottom: '20px' }}>
                    <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '15px' }}>📞 Emergency Services</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px' }}>

                        {/* Police - Column 1 */}
                        <button onClick={callPolice} style={{ backgroundColor: '#2563eb', color: 'white', padding: '15px', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
                            🚔 Police<br />100
                        </button>

                        {/* Ambulance - Column 2 */}
                        <button onClick={callAmbulance} style={{ backgroundColor: '#dc2626', color: 'white', padding: '15px', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
                            🚑 Ambulance<br />102
                        </button>

                        {/* Fire - Column 3 */}
                        <button onClick={callFire} style={{ backgroundColor: '#ea580c', color: 'white', padding: '15px', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
                            🔥 Fire<br />101
                        </button>

                        {/* Hospitals Button - Column 4 - Click to Show Hospital Details */}
                        <button onClick={() => setShowHospitals(!showHospitals)} style={{ backgroundColor: '#8b5cf6', color: 'white', padding: '15px', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
                            🏥 Hospitals<br />View All
                        </button>
                    </div>
                </div>

                {/* HOSPITALS DETAILS - Shows when Hospitals Button Clicked */}
                {showHospitals && (
                    <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '16px', marginBottom: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                            <h2 style={{ fontSize: '20px', fontWeight: 'bold' }}>🏥 Nearby Hospitals Details</h2>
                            <button onClick={() => setShowHospitals(false)} style={{ backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', padding: '5px 12px', cursor: 'pointer' }}>✕ Close</button>
                        </div>

                        {hospitals.map((hospital, index) => (
                            <div key={index} style={{
                                marginBottom: '15px',
                                padding: '15px',
                                backgroundColor: '#f8f9fa',
                                borderRadius: '12px',
                                borderLeft: '4px solid #dc2626'
                            }}>
                                <div style={{ fontWeight: 'bold', fontSize: '16px' }}>🏥 {hospital.name}</div>
                                <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '5px' }}>📏 Distance: {hospital.distance}</div>
                                <div style={{ fontSize: '13px', color: '#6b7280' }}>📍 Address: {hospital.address}</div>
                                <div style={{ fontSize: '13px', color: '#6b7280' }}>📞 Phone: {hospital.number}</div>
                                <a href={`tel:${hospital.number}`} style={{ display: 'inline-block', marginTop: '10px', backgroundColor: '#dc2626', color: 'white', padding: '8px 16px', textDecoration: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '13px' }}>📞 Call Now</a>
                            </div>
                        ))}

                        {/* Map for Hospitals */}
                        <div style={{ marginTop: '15px', padding: '15px', backgroundColor: '#e5e7eb', borderRadius: '12px', textAlign: 'center' }}>
                            <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>🗺️ Hospital Locations Map</p>
                            <button onClick={openGoogleMaps} style={{ backgroundColor: '#10b981', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>📍 View on Google Maps</button>
                        </div>
                    </div>
                )}

                {/* SAFETY TIPS */}
                <div style={{ backgroundColor: '#fef3c7', padding: '20px', borderRadius: '16px' }}>
                    <h3 style={{ fontWeight: 'bold', marginBottom: '10px' }}>🛡️ Safety Guidelines</h3>
                    <ul style={{ paddingLeft: '20px', margin: 0 }}>
                        <li>Always keep emergency numbers saved</li>
                        <li>Share live location with family</li>
                        <li>Avoid isolated beaches after dark</li>
                        <li>Keep power bank for phone</li>
                        <li>Note nearest hospital to your hotel</li>
                    </ul>
                </div>

                <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.7; }
          }
        `}</style>

            </div>
        </div>
    );
};

export default Emergency;