import React from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import { PartnerMarker } from './PartnerMarker';
import { UserMarker } from './UserMarker';

interface Location {
  latitude: number;
  longitude: number;
}

interface MapViewComponentProps {
  userLocation: Location | null;
  partnerLocation: Location | null;
  mapRef?: React.RefObject<MapView | null>;
}

export const MapViewComponent = ({ userLocation, partnerLocation, mapRef }: MapViewComponentProps) => {
  const initialRegion = userLocation
    ? {
        ...userLocation,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      }
    : {
        latitude: 15.8497,   // Default approx location (Belagavi)
        longitude: 74.4977,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={initialRegion}
        showsUserLocation={false} 
        showsMyLocationButton={false}
      >
        {userLocation && <UserMarker coordinate={userLocation} />}
        {partnerLocation && <PartnerMarker coordinate={partnerLocation} />}
        {userLocation && partnerLocation && (
          <Polyline
            coordinates={[userLocation, partnerLocation]}
            strokeColor="#25671E" // Brand primary color
            strokeWidth={3}
            lineDashPattern={[10, 10]}
          />
        )}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});
