export interface LocationData {
  latitude: number;
  longitude: number;
}

class LocationService {
  private listeners: ((location: LocationData) => void)[] = [];
  private intervalId: any = null;
  private currentPartnerLocation: LocationData = {
    latitude: 15.8497, 
    longitude: 74.4977,
  };

  /**
   * Subscribe to mock partner location updates.
   * Updates occur every 2 seconds.
   */
  subscribeToPartnerLocation(callback: (location: LocationData) => void) {
    this.listeners.push(callback);

    if (this.listeners.length === 1) {
      this.startSimulation();
    }

    // Return the unsubscribe function
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
      if (this.listeners.length === 0) {
        this.stopSimulation();
      }
    };
  }

  private startSimulation() {
    this.intervalId = setInterval(() => {
      // Simulate slight movement
      this.currentPartnerLocation = {
        latitude: this.currentPartnerLocation.latitude + (Math.random() - 0.5) * 0.001,
        longitude: this.currentPartnerLocation.longitude + (Math.random() - 0.5) * 0.001,
      };

      this.listeners.forEach(listener => listener(this.currentPartnerLocation));
    }, 2500); // 2.5 seconds
  }

  private stopSimulation() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  /**
   * Calculate a simple distance (in arbitrary units roughly proportional to degrees)
   * between two coordinates. Used for basic proximity checking.
   */
  getDistance(loc1: LocationData, loc2: LocationData) {
    const dLat = loc1.latitude - loc2.latitude;
    const dLon = loc1.longitude - loc2.longitude;
    return Math.sqrt(dLat * dLat + dLon * dLon);
  }
}

export const locationService = new LocationService();
