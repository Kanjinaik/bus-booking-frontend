import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Users, Navigation, Clock, AlertCircle } from 'lucide-react';
import realTimeService from '../services/realTimeService';
import { Container, Card, Button, Badge, LoadingSpinner } from '../styles/DesignSystem';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import '../styles/RealTimeTracking.css';

export default function RealTimeTracking() {
  const [bookingId, setBookingId] = useState('');
  const [trackingData, setTrackingData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isTracking, setIsTracking] = useState(false);
  const [mapCenter, setMapCenter] = useState([19.0760, 72.8777]);
  const [busIcon, setBusIcon] = useState(null);

  useEffect(() => {
    realTimeService.connect();
    realTimeService.subscribe('bus-location', updateTrackingData);
    
    // Create custom bus icon
    const customBusIcon = L.divIcon({
      html: `
        <div style="
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.3);
          border: 3px solid white;
        ">
          🚌
        </div>
      `,
      className: 'custom-bus-marker',
      iconSize: [40, 40],
      iconAnchor: [20, 20],
      popupAnchor: [0, -20]
    });
    setBusIcon(customBusIcon);
    
    return () => {
      realTimeService.disconnect();
    };
  }, []);

  const updateTrackingData = (data) => {
    setTrackingData(prev => {
      if (prev?.busId === data.busId) {
        const updatedData = { ...prev, ...data };
        // Update map center when bus location changes
        if (data.currentLocation) {
          setMapCenter([data.currentLocation.lat, data.currentLocation.lng]);
        }
        return updatedData;
      }
      return prev;
    });
  };

  const handleTrack = async () => {
    if (!bookingId) {
      alert('Please enter booking ID');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockData = {
      bookingId,
      busId: 'BUS-1234',
      busName: 'Luxury Express',
      driverName: 'Ramesh Kumar',
      driverPhone: '+91 98765 43210',
      currentLocation: { lat: 19.0760, lng: 72.8777, city: 'Mumbai' },
      destination: { lat: 18.5204, lng: 73.8567, city: 'Pune' },
      progress: 65,
      estimatedArrival: '2:30 PM',
      speed: 65,
      nextStop: 'Lonavala',
      passengers: 32,
      status: 'On Time'
    };
    
    setTrackingData(mockData);
    setIsLoading(false);
    setIsTracking(true);
    
    // Start real-time tracking
    realTimeService.simulateBusLocation(mockData.busId);
  };

  const handleStopTracking = () => {
    setIsTracking(false);
    if (trackingData) {
      realTimeService.stopTrackingBus(trackingData.busId);
    }
  };

  return (
    <div className="realtime-tracking-container">
      <div className="tracking-header">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Real-Time Bus Tracking
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Track your bus location in real-time with interactive live map
        </motion.p>
      </div>

      <Container>
        <div className="tracking-form-card">
          <div className="tracking-input-group">
            <input
              type="text"
              placeholder="Enter Booking ID (e.g., BK123456)"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              className="tracking-input"
            />
            <button
              onClick={isTracking ? handleStopTracking : handleTrack}
              disabled={isLoading}
              className="track-button"
            >
              {isLoading ? (
                <div className="loading-spinner" />
              ) : isTracking ? (
                'Stop Tracking'
              ) : (
                'Track Bus'
              )}
            </button>
          </div>
        </div>

        {/* Tracking Results */}
        {trackingData && (
          <div className="tracking-results">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Map View */}
              <div className="map-section">
                <div className="map-header">
                  <div className="map-title">
                    <Navigation size={24} />
                    Live Location
                  </div>
                  <div className="live-indicator">
                    <div className="live-dot"></div>
                    LIVE
                  </div>
                </div>
                <div className="map-container">
                  {busIcon && (
                    <MapContainer
                      center={mapCenter}
                      zoom={13}
                      style={{ height: '100%', width: '100%' }}
                    >
                      <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      />
                      <Marker
                        position={[trackingData.currentLocation.lat, trackingData.currentLocation.lng]}
                        icon={busIcon}
                      >
                        <Popup>
                          <div style={{ textAlign: 'center' }}>
                            <strong>{trackingData.busName}</strong><br />
                            {trackingData.currentLocation.city}<br />
                            Speed: {trackingData.speed} km/h<br />
                            <small>Status: {trackingData.status}</small>
                          </div>
                        </Popup>
                      </Marker>
                    </MapContainer>
                  )}
                </div>
              </div>

              {/* Info Cards Grid */}
              <div className="info-cards-grid">
                {/* Journey Details Card */}
                <div className="info-card journey-card">
                  <div className="info-card-header">
                    <div className="info-card-icon">
                      <MapPin size={20} />
                    </div>
                    <h3 className="info-card-title">Journey Details</h3>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">From</span>
                    <span className="detail-value">{trackingData.currentLocation.city}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">To</span>
                    <span className="detail-value">{trackingData.destination.city}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Progress</span>
                    <span className="detail-value">{trackingData.progress}%</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">ETA</span>
                    <span className="detail-value">{trackingData.estimatedArrival}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Next Stop</span>
                    <span className="detail-value">{trackingData.nextStop}</span>
                  </div>
                  <div className="progress-bar-container">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${trackingData.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Bus Information Card */}
                <div className="info-card bus-card">
                  <div className="info-card-header">
                    <div className="info-card-icon">
                      <AlertCircle size={20} />
                    </div>
                    <h3 className="info-card-title">Bus Information</h3>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Bus Name</span>
                    <span className="detail-value">{trackingData.busName}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Driver</span>
                    <span className="detail-value">{trackingData.driverName}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Speed</span>
                    <span className="detail-value">{trackingData.speed} km/h</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Passengers</span>
                    <span className="detail-value">{trackingData.passengers}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Status</span>
                    <span className={`status-badge ${trackingData.status.toLowerCase().replace(' ', '-')}`}>
                      {trackingData.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Driver Contact Section */}
              <div className="driver-contact-section">
                <div className="info-card-header">
                  <div className="info-card-icon">
                    <Users size={20} />
                  </div>
                  <h3 className="info-card-title">Driver Contact</h3>
                </div>
                <div className="driver-info">
                  <div className="driver-profile">
                    <div className="driver-avatar">
                      {trackingData.driverName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="driver-details">
                      <h4>{trackingData.driverName}</h4>
                      <p>{trackingData.driverPhone}</p>
                    </div>
                  </div>
                  <button className="call-button">
                    <Phone size={16} />
                    Call Driver
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </Container>
    </div>
  );
}
