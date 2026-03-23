import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView from 'react-native-maps';
import { MapViewComponent } from '../components/map/MapViewComponent';
import { LocationData, locationService } from '../services/locationService';
import { theme } from '../utils/theme';

export default function TrackingScreen() {
    const router = useRouter();
    const mapRef = useRef<MapView>(null);
    const [userLocation, setUserLocation] = useState<LocationData | null>(null);
    const [partnerLocation, setPartnerLocation] = useState<LocationData | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    // Initial location setup
    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setErrorMsg('Permission to access location was denied');
                return;
            }

            try {
                let location = await Location.getCurrentPositionAsync({
                    accuracy: Location.Accuracy.Balanced,
                });
                setUserLocation({
                    latitude: location.coords.latitude,
                    longitude: location.coords.longitude,
                });
            } catch (error) {
                setErrorMsg('Could not fetch location');
            }
        })();
    }, []);

    // Partner location subscription
    useEffect(() => {
        const unsubscribe = locationService.subscribeToPartnerLocation((location) => {
            setPartnerLocation(location);
        });

        return () => unsubscribe();
    }, []);

    // Center map when locations update
    useEffect(() => {
        if (mapRef.current && userLocation && partnerLocation) {
             mapRef.current.fitToCoordinates([userLocation, partnerLocation], {
                 edgePadding: { top: 100, right: 50, bottom: 200, left: 50 },
                 animated: true,
             });
        }
    }, [userLocation, partnerLocation]);

    return (
        <View style={styles.container}>
            {/* Map */}
            <MapViewComponent 
                userLocation={userLocation} 
                partnerLocation={partnerLocation} 
                mapRef={mapRef} 
            />

            {/* Top Bar / Header */}
            <View style={styles.header}>
                <TouchableOpacity 
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <View style={styles.headerTitleContainer}>
                    <Text style={styles.headerTitle}>Live Tracking</Text>
                </View>
                <View style={{ width: 40 }} /> {/* Spacer for balance */}
            </View>

            {/* Bottom Status Card */}
            <View style={styles.statusCard}>
                 {errorMsg ? (
                     <View style={styles.errorContainer}>
                        <Ionicons name="warning" size={24} color={theme.colors.error} />
                        <Text style={styles.errorText}>{errorMsg}</Text>
                     </View>
                 ) : (
                    <>
                        <View style={styles.partnerInfo}>
                            <View style={styles.avatarPlaceholder}>
                                <Ionicons name="person" size={24} color={theme.colors.white} />
                            </View>
                            <View style={styles.partnerDetails}>
                                <Text style={styles.partnerName}>Partner is on the way</Text>
                                <Text style={styles.partnerSub}>Arriving shortly</Text>
                            </View>
                        </View>
                        <View style={styles.contactActions}>
                            <TouchableOpacity style={styles.actionBtn}>
                                <Ionicons name="call" size={20} color={theme.colors.white} />
                            </TouchableOpacity>
                        </View>
                    </>
                 )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: theme.spacing.md,
        paddingTop: 60, // approximate status bar + padding
        paddingBottom: theme.spacing.md,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: theme.colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    headerTitleContainer: {
        backgroundColor: theme.colors.surface,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    headerTitle: {
        fontSize: theme.typography.sizes.md,
        fontWeight: '700',
        color: theme.colors.text,
    },
    statusCard: {
        position: 'absolute',
        bottom: 40,
        left: 20,
        right: 20,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.xl,
        padding: theme.spacing.lg,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 8,
    },
    partnerInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.md,
    },
    avatarPlaceholder: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: theme.colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    partnerDetails: {
        justifyContent: 'center',
    },
    partnerName: {
        fontSize: theme.typography.sizes.md,
        fontWeight: '700',
        color: theme.colors.text,
        marginBottom: 2,
    },
    partnerSub: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.textSecondary,
    },
    contactActions: {
        flexDirection: 'row',
        gap: theme.spacing.sm,
    },
    actionBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: theme.colors.success,
        alignItems: 'center',
        justifyContent: 'center',
    },
    errorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.spacing.md,
    },
    errorText: {
        color: theme.colors.error,
        fontSize: theme.typography.sizes.sm,
        flex: 1,
    },
});
