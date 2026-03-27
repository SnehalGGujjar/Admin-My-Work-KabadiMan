import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    Platform
} from 'react-native';
import { LocationData, locationService } from '../services/locationService';
import { orderService } from '../services/orderService';
import { theme } from '../utils/theme';

export default function TrackingScreen() {
    const { orderId } = useLocalSearchParams<{ orderId: string }>();
    const router = useRouter();
    const [userLocation, setUserLocation] = useState<LocationData | null>(null);
    const [partnerLocation, setPartnerLocation] = useState<LocationData | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [orderStatus, setOrderStatus] = useState<string | null>(null);

    // Fetch user location and partner location from backend via polling
    useEffect(() => {
        let intervalId: any;

        const fetchOrderData = async () => {
            try {
                let currentOrder: any = null;
                
                if (orderId) {
                    currentOrder = await orderService.getOrderById(orderId);
                } else {
                    const orders = await orderService.getOrders();
                    currentOrder = Array.isArray(orders) ? orders[0] : orders;
                }

                if (!currentOrder) {
                    setErrorMsg('No active order found.');
                    setIsLoading(false);
                    return;
                }

                const status = String(currentOrder.status).toLowerCase();
                setOrderStatus(status);

                if (status !== 'assigned' && status !== 'on_the_way') {
                    setIsLoading(false);
                    return;
                }

                if (!currentOrder.latitude || !currentOrder.longitude) {
                    console.log("ORDER COORDS MISSING:", currentOrder.latitude, currentOrder.longitude);
                    setErrorMsg('Tracking unavailable: Coordinates missing from order.');
                    setIsLoading(false);
                    return;
                }

                const lat = Number(currentOrder.latitude);
                const lng = Number(currentOrder.longitude);

                if (isNaN(lat) || isNaN(lng)) {
                    setErrorMsg('Tracking unavailable: Invalid coordinates in order.');
                    setIsLoading(false);
                    return;
                }

                const userCoords: LocationData = {
                    latitude: lat,
                    longitude: lng,
                };
                setUserLocation(userCoords);

                if (currentOrder.partner_latitude && currentOrder.partner_longitude) {
                    setPartnerLocation({
                        latitude: Number(currentOrder.partner_latitude),
                        longitude: Number(currentOrder.partner_longitude)
                    });
                } else {
                    setPartnerLocation(null);
                }
            } catch (error) {
                console.error("Error fetching order location:", error);
                setErrorMsg('Could not fetch tracking data');
            } finally {
                setIsLoading(false);
            }
        };

        fetchOrderData();
        intervalId = setInterval(fetchOrderData, 8000);

        return () => {
            if (intervalId) clearInterval(intervalId);
        };
    }, [orderId]);

    return (
        <View style={styles.container}>
            {/* Loading state */}
            {isLoading && (
                <View style={styles.loadingOverlay}>
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                    <Text style={styles.loadingText}>Fetching location…</Text>
                </View>
            )}

            {/* Main Content */}
            {!isLoading && (
                (orderStatus === 'assigned' || orderStatus === 'on_the_way') ? (
                    userLocation && partnerLocation ? (
                        <View style={styles.trackingFeedContainer}>
                            <Ionicons name="bicycle-outline" size={80} color={theme.colors.primary} />
                            <Text style={styles.waitingTitle}>Partner is on the way!</Text>
                            <Text style={styles.waitingSub}>They will arrive at your address shortly.</Text>
                            
                            <View style={styles.etaBox}>
                                <Ionicons name="time" size={20} color={theme.colors.primaryDark} />
                                <Text style={styles.etaText}>Estimated arrival: 15-20 mins</Text>
                            </View>
                        </View>
                    ) : (
                        <View style={styles.waitingContainer}>
                            <Ionicons name="map-outline" size={64} color={theme.colors.primary} />
                            <Text style={styles.waitingTitle}>Tracking not started</Text>
                            <Text style={styles.waitingSub}>Partner location is currently unavailable</Text>
                        </View>
                    )
                ) : (
                    <View style={styles.waitingContainer}>
                        <Ionicons name="time-outline" size={64} color={theme.colors.primary} />
                        <Text style={styles.waitingTitle}>Waiting for partner assignment...</Text>
                        <Text style={styles.waitingSub}>We'll notify you once a partner is assigned</Text>
                    </View>
                )
            )}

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
                <View style={{ width: 40 }} />
            </View>

            {/* Bottom Status Card */}
            <View style={styles.statusCard}>
                {errorMsg && (
                    <View style={styles.errorContainer}>
                        <Ionicons name="warning" size={24} color={theme.colors.error} />
                        <Text style={styles.errorText}>{errorMsg}</Text>
                    </View>
                )}
                
                {!errorMsg && (orderStatus === 'assigned' || orderStatus === 'on_the_way') && (
                    <>
                        <View style={styles.partnerInfo}>
                            <View style={styles.avatarPlaceholder}>
                                <Ionicons
                                    name="person"
                                    size={24}
                                    color={theme.colors.white}
                                />
                            </View>
                            <View style={styles.partnerDetails}>
                                <Text style={styles.partnerName}>
                                    Partner is on the way
                                </Text>
                                <Text style={styles.partnerSub}>Arriving shortly</Text>
                            </View>
                        </View>
                        <View style={styles.contactActions}>
                            <TouchableOpacity style={styles.actionBtn}>
                                <Ionicons
                                    name="call"
                                    size={20}
                                    color={theme.colors.white}
                                />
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
    loadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.colors.background,
        zIndex: 10,
    },
    loadingText: {
        marginTop: theme.spacing.md,
        fontSize: theme.typography.sizes.md,
        color: theme.colors.textSecondary,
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
        paddingTop: 60,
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
    waitingContainer: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: theme.colors.background,
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.spacing.xl,
    },
    waitingTitle: {
        fontSize: theme.typography.sizes.lg,
        fontWeight: '700',
        color: theme.colors.text,
        marginTop: theme.spacing.md,
        textAlign: 'center',
    },
    waitingSub: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.sm,
        textAlign: 'center',
    },
    trackingFeedContainer: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: theme.colors.background,
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.spacing.xl,
    },
    etaBox: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 20,
        backgroundColor: theme.colors.primaryLight,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
    },
    etaText: {
        fontSize: theme.typography.sizes.md,
        fontWeight: '600',
        color: theme.colors.primaryDark,
    }
});
