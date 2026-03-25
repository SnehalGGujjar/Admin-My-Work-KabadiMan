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
  private destination: LocationData | null = null;
  private stepProgress: number = 0;

  /**
   * Set the destination (customer location) so the partner
   * moves toward it instead of wandering randomly.
   * Also resets the partner's starting position to an offset from the destination.
   */
  setDestination(target: LocationData) {
    this.destination = target;
    this.stepProgress = 0;

    // Place partner ~0.01° away (roughly 1 km) to the northeast
    this.currentPartnerLocation = {
      latitude: target.latitude + 0.008,
      longitude: target.longitude + 0.006,
    };
  }

  /**
   * Subscribe to mock partner location updates.
   * Updates occur every 2.5 seconds.
   */
  subscribeToPartnerLocation(callback: (location: LocationData) => void) {
    this.listeners.push(callback);

    // Emit current position immediately so map shows partner right away
    callback(this.currentPartnerLocation);

    if (this.listeners.length === 1) {
      this.startSimulation();
    }

    // Return the unsubscribe function
    return () => {
      this.listeners = this.listeners.filter((l) => l !== callback);
      if (this.listeners.length === 0) {
        this.stopSimulation();
      }
    };
  }

  private startSimulation() {
    this.intervalId = setInterval(() => {
      if (this.destination && this.stepProgress < 1) {
        // Move ~1.5% closer to destination each tick (smooth linear interpolation)
        this.stepProgress = Math.min(this.stepProgress + 0.015, 1);

        const startLat = this.currentPartnerLocation.latitude;
        const startLon = this.currentPartnerLocation.longitude;
        const endLat = this.destination.latitude;
        const endLon = this.destination.longitude;

        this.currentPartnerLocation = {
          latitude: startLat + (endLat - startLat) * 0.06,
          longitude: startLon + (endLon - startLon) * 0.06,
        };
      } else if (!this.destination) {
        // Fallback: gentle drift if no destination set (legacy behavior)
        this.currentPartnerLocation = {
          latitude:
            this.currentPartnerLocation.latitude +
            (Math.random() - 0.5) * 0.0003,
          longitude:
            this.currentPartnerLocation.longitude +
            (Math.random() - 0.5) * 0.0003,
        };
      }

      this.listeners.forEach((listener) =>
        listener(this.currentPartnerLocation)
      );
    }, 2500);
  }

  private stopSimulation() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    // Reset progress for next session
    this.stepProgress = 0;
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
