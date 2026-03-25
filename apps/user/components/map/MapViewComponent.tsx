import React from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Polyline } from 'react-native-maps';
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
  const lat = userLocation?.latitude || 15.3647;
  const lng = userLocation?.longitude || 75.1240;

  const initialRegion = {
    latitude: lat,
    longitude: lng,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  };

  return (
    <View style={{ flex: 1 }}>
      <MapView
        ref={mapRef}
        style={{ flex: 1 }}
        initialRegion={initialRegion}
        showsUserLocation={false} 
        showsMyLocationButton={false}
      >
        <UserMarker coordinate={{ latitude: lat, longitude: lng }} />
        {partnerLocation && <PartnerMarker coordinate={partnerLocation} />}
        {partnerLocation && (
          <Polyline
            coordinates={[{ latitude: lat, longitude: lng }, partnerLocation]}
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
