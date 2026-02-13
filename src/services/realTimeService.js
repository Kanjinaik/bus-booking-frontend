import io from 'socket.io-client';

class RealTimeService {
  constructor() {
    this.socket = null;
    this.listeners = new Map();
  }

  connect() {
    if (this.socket?.connected) return;
    
    this.socket = io('http://localhost:8000', {
      transports: ['websocket', 'polling'],
      autoConnect: true
    });

    this.socket.on('connect', () => {
      console.log('Connected to real-time server');
      this.emit('user-connected', { userId: this.getUserId() });
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from real-time server');
    });

    this.socket.on('bus-location-update', (data) => {
      this.notifyListeners('bus-location', data);
    });

    this.socket.on('seat-availability-update', (data) => {
      this.notifyListeners('seat-availability', data);
    });

    this.socket.on('booking-update', (data) => {
      this.notifyListeners('booking-update', data);
    });

    this.socket.on('notification', (data) => {
      this.notifyListeners('notification', data);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  subscribe(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event).add(callback);
  }

  unsubscribe(event, callback) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).delete(callback);
    }
  }

  notifyListeners(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => callback(data));
    }
  }

  emit(event, data) {
    if (this.socket?.connected) {
      this.socket.emit(event, data);
    }
  }

  trackBus(busId) {
    this.emit('track-bus', { busId, userId: this.getUserId() });
  }

  stopTrackingBus(busId) {
    this.emit('stop-tracking-bus', { busId, userId: this.getUserId() });
  }

  getUserId() {
    return localStorage.getItem('userId') || 'guest-' + Math.random().toString(36).substr(2, 9);
  }

  // Simulated real-time data for demo
  simulateBusLocation(busId) {
    const locations = [
      { lat: 19.0760, lng: 72.8777, city: 'Mumbai', progress: 0 },
      { lat: 18.5204, lng: 73.8567, city: 'Pune', progress: 25 },
      { lat: 18.9750, lng: 72.8258, city: 'Lonavala', progress: 50 },
      { lat: 19.0760, lng: 72.8777, city: 'Mumbai', progress: 100 }
    ];
    
    let currentIndex = 0;
    const interval = setInterval(() => {
      const location = locations[currentIndex];
      this.notifyListeners('bus-location', {
        busId,
        ...location,
        timestamp: new Date().toISOString(),
        speed: Math.floor(Math.random() * 20) + 40,
        estimatedArrival: new Date(Date.now() + (100 - location.progress) * 60000).toLocaleTimeString()
      });
      
      currentIndex = (currentIndex + 1) % locations.length;
    }, 5000);

    return () => clearInterval(interval);
  }
}

const realTimeService = new RealTimeService();
export default realTimeService;
