import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { AppButton } from '../../components/AppButton';
import { AppHeader } from '../../components/AppHeader';
import { ScreenContainer } from '../../components/ScreenContainer';
import { orderService } from '../../services/orderService';
import { theme } from '../../utils/theme';

const SCRAP_TYPES = [
    { id: 'plastic', name: 'Plastic', icon: 'water-outline' as const, color: theme.colors.scrapPlastic },
    { id: 'paper', name: 'Paper', icon: 'document-text-outline' as const, color: theme.colors.scrapPaper },
    { id: 'metal', name: 'Metal', icon: 'hardware-chip-outline' as const, color: theme.colors.scrapMetal },
    { id: 'e-waste', name: 'E-waste', icon: 'laptop-outline' as const, color: theme.colors.scrapEwaste },
    { id: 'other', name: 'Other', icon: 'ellipsis-horizontal-outline' as const, color: theme.colors.scrapOther },
];

const TIME_SLOTS = [
    '09:00 - 10:00', '10:00 - 11:00', '11:00 - 12:00',
    '12:00 - 13:00', '13:00 - 14:00', '14:00 - 15:00',
    '15:00 - 16:00', '16:00 - 17:00', '17:00 - 18:00'
];

export default function CreatePickupScreen() {
    const router = useRouter();
    const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
    const [description, setDescription] = useState('');
    const [imageUri, setImageUri] = useState<string | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date>(new Date(Date.now() + 86400000));
    const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState(false);

    // Address State
    const [coordinates, setCoordinates] = useState<{ latitude: number, longitude: number } | null>(null);
    const [flatNo, setFlatNo] = useState('');
    const [street, setStreet] = useState('');
    const [landmark, setLandmark] = useState('');
    const [locationLoading, setLocationLoading] = useState(false);

    const toggleType = (id: string) => {
        setSelectedTypes(prev =>
            prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
        );
    };
   //old
    // const pickImage = async () => {
    //     const result = await ImagePicker.launchImageLibraryAsync({
    //         mediaTypes: ImagePicker.MediaTypeOptions.Images,
    //         allowsEditing: true,
    //         aspect: [4, 3],
    //         quality: 0.8,
    //     });
    //     if (!result.canceled) setImageUri(result.assets[0].uri);
    // };

    const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
        // 🔥 FIX: deprecated → updated
        mediaTypes: ['images'],  // ✅ CHANGED (was MediaTypeOptions.Images)

        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
    });

    if (!result.canceled) setImageUri(result.assets[0].uri);
};

    const getLocation = async () => {
        setLocationLoading(true);
        setError('');
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setError('Location permission is required to capture your address.');
                return;
            }

            const loc = await Location.getCurrentPositionAsync({});
            const lat = loc.coords.latitude;
            const lng = loc.coords.longitude;
            setCoordinates({ latitude: lat, longitude: lng });

            // Reverse geocode
            const geocode = await Location.reverseGeocodeAsync({ latitude: lat, longitude: lng });
            if (geocode.length > 0) {
                const place = geocode[0];
                const area = [place.name, place.street, place.district, place.city].filter(Boolean).join(', ');
                if (area && !street) {
                    setStreet(area);
                }
            }
        } catch (e) {
            setError('Failed to fetch location. Please enter details manually.');
        } finally {
            setLocationLoading(false);
        }
    };

   //old code 

    // const handleSubmit = async () => {
    //     setError('');
    //     if (selectedTypes.length === 0) { setError('Select at least one scrap type.'); return; }
    //     if (!description.trim()) { setError('Provide a description of the scrap.'); return; }
    //     if (!selectedTimeSlot) { setError('Select a preferred time slot.'); return; }

    //     setLoading(true);
    //     try {
    //         const typesNames = selectedTypes.map(id => SCRAP_TYPES.find(t => t.id === id)?.name || id);
    //         const newOrder = await orderService.createOrder({
    //             scrapTypes: typesNames,
    //             description,
    //             imageUri,
    //             date: selectedDate.toISOString(),
    //             timeSlot: selectedTimeSlot
    //         });

    //         await AsyncStorage.setItem('current_pickup', JSON.stringify({
    //             types: newOrder.scrapTypes,
    //             date: newOrder.date,
    //             timeSlot: newOrder.timeSlot,
    //             orderId: newOrder.id,
    //             description: newOrder.description,
    //         }));

    //         router.push('/pickup/confirmation');
    //     } catch (e) {
    //         setError('Failed to book pickup. Please try again.');
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    //new code 
      const handleSubmit = async () => {
    setError('');

    if (selectedTypes.length === 0) {
        setError('Select at least one scrap type.');
        return;
    }

    if (!flatNo.trim() || !street.trim()) {
        setError('Provide complete pickup address (Flat & Street).');
        return;
    }

    if (!coordinates) {
        setError('Please capture your location using the GPS button.');
        return;
    }

    if (!description.trim()) {
        setError('Provide a description of the scrap.');
        return;
    }

    if (!selectedTimeSlot) {
        setError('Select a preferred time slot.');
        return;
    }

    setLoading(true);

    try {
        // ✅ Convert IDs → Names (NO CHANGE)
        const typesNames = selectedTypes.map(
            id => SCRAP_TYPES.find(t => t.id === id)?.name || id
        );

        // ==========================
        // 🔥 NEW: GET USER DATA
        // ==========================
        const userData = await AsyncStorage.getItem('user'); // 🔥 CHANGE
        const parsedUser = userData ? JSON.parse(userData) : null;

        // ==========================
        // 🔥 FIX: CORRECT FIELD NAMES
        // ==========================
        const newOrder = await orderService.createOrder({

            // 🔥 ADDED (was missing → caused undefined)
            customer_name: parsedUser?.name || "Soumya",
            phone: parsedUser?.phone || "9999999999",

            // 🔥 FIXED (camelCase → snake_case)
            scrap_types: typesNames,

            // ✅ same
            description: description,

            // 🔥 FIXED (imageUri → image)
            image: imageUri,

            // 🔥 FIXED (date → pickup_date + correct format)
            pickup_date: selectedDate.toISOString().split('T')[0],

            // 🔥 FIXED (timeSlot → time_slot)
            time_slot: selectedTimeSlot,

            // 🔥 NEW FIELDS
            latitude: coordinates.latitude,
            longitude: coordinates.longitude,
            flat_no: flatNo,
            street: street,
            landmark: landmark
        });

        // ==========================
        // 🔥 FIX STORAGE KEYS (optional but cleaner)
        // ==========================
        await AsyncStorage.setItem('current_pickup', JSON.stringify({
            types: newOrder.scrap_types,  // 🔥 FIXED
            date: newOrder.pickup_date,   // 🔥 FIXED
            timeSlot: newOrder.time_slot, // 🔥 FIXED
            orderId: newOrder.id,
            description: newOrder.description,
        }));

        router.push('/pickup/confirmation');

    } catch (e) {
        setError('Failed to book pickup. Please try again.');
    } finally {
        setLoading(false);
    }
};

    const next7Days = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + i + 1);
        return d;
    });

    const stepsCompleted = [
        selectedTypes.length > 0,
        flatNo.trim().length > 0 && street.trim().length > 0 && coordinates !== null,
        description.trim().length > 0,
        true,
        true,
        selectedTimeSlot.length > 0,
    ].filter(Boolean).length;

    return (
        <>
            <AppHeader title="Schedule Pickup" showBack />
            <ScreenContainer contentContainerStyle={styles.container}>
                {/* Progress */}
                <View style={styles.progressRow}>
                    {[1, 2, 3, 4, 5, 6].map((step) => (
                        <View key={step} style={styles.progressItem}>
                            <View style={[styles.progressDot, step <= stepsCompleted && styles.progressDotActive]} />
                            {step < 6 && <View style={[styles.progressLine, step < stepsCompleted && styles.progressLineActive]} />}
                        </View>
                    ))}
                </View>

                {!!error && (
                    <View style={styles.errorBox}>
                        <Ionicons name="alert-circle" size={18} color={theme.colors.error} />
                        <Text style={styles.errorText}>{error}</Text>
                    </View>
                )}

                {/* Step 1 */}
                <View style={styles.section}>
                    <View style={styles.stepHeader}>
                        <View style={styles.stepBadge}><Text style={styles.stepNum}>1</Text></View>
                        <Text style={styles.sectionTitle}>What are you recycling?</Text>
                    </View>
                    <View style={styles.typeGrid}>
                        {SCRAP_TYPES.map((type) => {
                            const sel = selectedTypes.includes(type.id);
                            return (
                                <TouchableOpacity
                                    key={type.id}
                                    style={[styles.typeCard, sel && { borderColor: type.color, backgroundColor: type.color + '10' }]}
                                    onPress={() => toggleType(type.id)}
                                    activeOpacity={0.8}
                                >
                                    <View style={[styles.typeIconBg, { backgroundColor: type.color + '20' }]}>
                                        <Ionicons name={type.icon} size={24} color={type.color} />
                                    </View>
                                    <Text style={[styles.typeText, sel && { color: type.color, fontWeight: '700' }]}>
                                        {type.name}
                                    </Text>
                                    {sel && (
                                        <View style={[styles.checkBadge, { backgroundColor: type.color }]}>
                                            <Ionicons name="checkmark" size={12} color={theme.colors.white} />
                                        </View>
                                    )}
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>

                {/* Step 2: Pickup Address */}
                <View style={styles.section}>
                    <View style={styles.stepHeader}>
                        <View style={styles.stepBadge}><Text style={styles.stepNum}>2</Text></View>
                        <Text style={styles.sectionTitle}>Pickup Address</Text>
                    </View>
                    
                    <AppButton
                        title={coordinates ? "Location Captured ✓" : "Use Current Location"}
                        onPress={getLocation}
                        loading={locationLoading}
                        variant={coordinates ? "primary" : "outline"}
                        icon={coordinates ? "checkmark-circle" : "navigate"}
                        style={{ marginBottom: theme.spacing.md }}
                    />

                    {coordinates && (
                        <Text style={{ color: theme.colors.success, fontSize: 12, marginBottom: theme.spacing.md, textAlign: 'center' }}>
                            Lat: {coordinates.latitude.toFixed(4)}, Lng: {coordinates.longitude.toFixed(4)}
                        </Text>
                    )}

                    <TextInput
                        style={styles.input}
                        placeholder="Flat / House No. / Building *"
                        placeholderTextColor={theme.colors.textTertiary}
                        value={flatNo}
                        onChangeText={setFlatNo}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Street / Colony / Area *"
                        placeholderTextColor={theme.colors.textTertiary}
                        value={street}
                        onChangeText={setStreet}
                    />
                    <TextInput
                        style={[styles.input, { marginBottom: 0 }]}
                        placeholder="Landmark (Optional)"
                        placeholderTextColor={theme.colors.textTertiary}
                        value={landmark}
                        onChangeText={setLandmark}
                    />
                </View>

                {/* Step 3 */}
                <View style={styles.section}>
                    <View style={styles.stepHeader}>
                        <View style={styles.stepBadge}><Text style={styles.stepNum}>3</Text></View>
                        <Text style={styles.sectionTitle}>Weight & details</Text>
                    </View>
                    <TextInput
                        style={styles.textArea}
                        placeholder="E.g., 5kg of old newspapers, 2 broken chairs..."
                        placeholderTextColor={theme.colors.textTertiary}
                        multiline
                        numberOfLines={4}
                        value={description}
                        onChangeText={setDescription}
                    />
                </View>

                {/* Step 4 */}
                <View style={styles.section}>
                    <View style={styles.stepHeader}>
                        <View style={styles.stepBadge}><Text style={styles.stepNum}>4</Text></View>
                        <Text style={styles.sectionTitle}>Photo (Optional)</Text>
                    </View>
                    <TouchableOpacity style={styles.imagePicker} onPress={pickImage} activeOpacity={0.8}>
                        {imageUri ? (
                            <Image source={{ uri: imageUri }} style={styles.preview} />
                        ) : (
                            <>
                                <View style={styles.cameraBtn}>
                                    <Ionicons name="camera-outline" size={28} color={theme.colors.primary} />
                                </View>
                                <Text style={styles.imagePickerText}>Tap to add a photo</Text>
                            </>
                        )}
                    </TouchableOpacity>
                </View>

                {/* Step 5 */}
                <View style={styles.section}>
                    <View style={styles.stepHeader}>
                        <View style={styles.stepBadge}><Text style={styles.stepNum}>5</Text></View>
                        <Text style={styles.sectionTitle}>Pick-up date</Text>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        {next7Days.map((date, idx) => {
                            const sel = selectedDate.toDateString() === date.toDateString();
                            return (
                                <TouchableOpacity key={idx} onPress={() => setSelectedDate(date)} activeOpacity={0.8}>
                                    {sel ? (
                                        <LinearGradient
                                            colors={theme.gradients.primary as any}
                                            style={[styles.dateCard, { borderColor: 'transparent' }]}
                                        >
                                            <Text style={[styles.dateDayText, styles.dateWhite]}>{date.toLocaleDateString('en-US', { weekday: 'short' })}</Text>
                                            <Text style={[styles.dateNumText, styles.dateWhite]}>{date.getDate()}</Text>
                                            <Text style={[styles.dateMonthText, styles.dateWhite]}>{date.toLocaleDateString('en-US', { month: 'short' })}</Text>
                                        </LinearGradient>
                                    ) : (
                                        <View style={styles.dateCard}>
                                            <Text style={styles.dateDayText}>{date.toLocaleDateString('en-US', { weekday: 'short' })}</Text>
                                            <Text style={styles.dateNumText}>{date.getDate()}</Text>
                                            <Text style={styles.dateMonthText}>{date.toLocaleDateString('en-US', { month: 'short' })}</Text>
                                        </View>
                                    )}
                                </TouchableOpacity>
                            );
                        })}
                    </ScrollView>
                </View>

                {/* Step 6 */}
                <View style={styles.section}>
                    <View style={styles.stepHeader}>
                        <View style={styles.stepBadge}><Text style={styles.stepNum}>6</Text></View>
                        <Text style={styles.sectionTitle}>Preferred time</Text>
                    </View>
                    <View style={styles.timeGrid}>
                        {TIME_SLOTS.map((slot) => {
                            const sel = selectedTimeSlot === slot;
                            return sel ? (
                                <LinearGradient key={slot} colors={theme.gradients.primary as any} style={styles.timeSlot}>
                                    <TouchableOpacity onPress={() => setSelectedTimeSlot(slot)}>
                                        <Text style={[styles.timeText, styles.dateWhite]}>{slot}</Text>
                                    </TouchableOpacity>
                                </LinearGradient>
                            ) : (
                                <TouchableOpacity key={slot} style={styles.timeSlot} onPress={() => setSelectedTimeSlot(slot)} activeOpacity={0.8}>
                                    <Text style={styles.timeText}>{slot}</Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>

                <AppButton
                    title="Review & Confirm"
                    onPress={handleSubmit}
                    loading={loading}
                    size="lg"
                    icon="checkmark-circle"
                    iconPosition="right"
                    fullWidth
                    style={styles.submitBtn}
                />
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: theme.layout.screenPadding,
        paddingBottom: theme.spacing.xxxl,
    },
    progressRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.layout.sectionGap,
        paddingHorizontal: theme.spacing.xl,
    },
    progressItem: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    progressDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: theme.colors.border,
    },
    progressDotActive: {
        backgroundColor: theme.colors.primary,
    },
    progressLine: {
        flex: 1,
        height: 2,
        backgroundColor: theme.colors.border,
        marginHorizontal: 2,
    },
    progressLineActive: {
        backgroundColor: theme.colors.primary,
    },
    errorBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.errorLight,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.lg,
        gap: theme.spacing.sm,
    },
    errorText: {
        flex: 1,
        color: theme.colors.error,
        fontSize: theme.typography.sizes.sm,
        fontWeight: '500',
    },
    section: {
        marginBottom: theme.layout.sectionGap,
    },
    stepHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.md,
        gap: theme.spacing.sm,
    },
    stepBadge: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: theme.colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    stepNum: {
        fontSize: theme.typography.sizes.xs,
        fontWeight: '800',
        color: theme.colors.white,
    },
    sectionTitle: {
        fontSize: theme.typography.sizes.lg,
        fontWeight: '700',
        color: theme.colors.text,
    },
    typeGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: theme.spacing.sm,
    },
    typeCard: {
        width: '48%',
        backgroundColor: theme.colors.surface,
        borderWidth: 1.5,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.lg,
        padding: theme.layout.cardPadding,
        alignItems: 'center',
        position: 'relative',
        ...(theme.shadows.sm as any),
    },
    typeIconBg: {
        width: 48,
        height: 48,
        borderRadius: theme.borderRadius.lg,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.spacing.sm,
    },
    typeText: {
        fontSize: theme.typography.sizes.sm,
        fontWeight: '500',
        color: theme.colors.textSecondary,
    },
    checkBadge: {
        position: 'absolute',
        top: 8,
        right: 8,
        borderRadius: 10,
        width: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    textArea: {
        backgroundColor: theme.colors.surface,
        borderWidth: 1.5,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.md,
        padding: theme.layout.cardPadding,
        fontSize: theme.typography.sizes.md,
        color: theme.colors.text,
        textAlignVertical: 'top',
        minHeight: 100,
    },
    input: {
        backgroundColor: theme.colors.surface,
        borderWidth: 1.5,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.md,
        padding: theme.layout.cardPadding,
        fontSize: theme.typography.sizes.md,
        color: theme.colors.text,
        marginBottom: theme.spacing.sm,
    },
    imagePicker: {
        borderWidth: 1.5,
        borderStyle: 'dashed',
        borderColor: theme.colors.primary,
        borderRadius: theme.borderRadius.lg,
        height: 140,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.colors.primaryLight,
        overflow: 'hidden',
    },
    preview: {
        width: '100%',
        height: '100%',
    },
    cameraBtn: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: theme.colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: theme.spacing.sm,
        ...(theme.shadows.sm as any),
    },
    imagePickerText: {
        color: theme.colors.primary,
        fontWeight: '600',
        fontSize: theme.typography.sizes.sm,
    },
    dateCard: {
        width: 68,
        borderWidth: 1.5,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.sm,
        alignItems: 'center',
        marginRight: theme.spacing.sm,
        backgroundColor: theme.colors.surface,
    },
    dateDayText: {
        fontSize: theme.typography.sizes.xs,
        color: theme.colors.textSecondary,
        textTransform: 'uppercase',
        fontWeight: '600',
    },
    dateNumText: {
        fontSize: theme.typography.sizes.xl,
        fontWeight: '800',
        color: theme.colors.text,
        marginVertical: 2,
    },
    dateMonthText: {
        fontSize: theme.typography.sizes.xs,
        color: theme.colors.textSecondary,
    },
    dateWhite: {
        color: theme.colors.white,
    },
    timeGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: theme.spacing.sm,
    },
    timeSlot: {
        width: '31%',
        paddingVertical: theme.spacing.md,
        borderWidth: 1.5,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.sm,
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
    },
    timeText: {
        fontSize: theme.typography.sizes.xs,
        fontWeight: '600',
        color: theme.colors.textSecondary,
    },
    submitBtn: {
        marginTop: theme.spacing.lg,
    },
});
