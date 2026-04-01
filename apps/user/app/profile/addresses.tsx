import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    Modal,
    KeyboardAvoidingView,
    ScrollView,
    RefreshControl,
} from 'react-native';
import { AppHeader } from '../../components/AppHeader';
import { ScreenContainer } from '../../components/ScreenContainer';
import { orderService, AddressData } from '../../services/orderService';
import { theme } from '../../utils/theme';

export default function AddressesScreen() {
    const router = useRouter();
    const [addresses, setAddresses] = useState<AddressData[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingAddress, setEditingAddress] = useState<AddressData | null>(null);
    const [saving, setSaving] = useState(false);

    // Edit form state
    const [editAddress, setEditAddress] = useState('');
    const [editLandmark, setEditLandmark] = useState('');
    const [editPincode, setEditPincode] = useState('');
    const [editCity, setEditCity] = useState('');

    const loadAddresses = useCallback(async () => {
        try {
            const data = await orderService.getAddresses();
            setAddresses(data);
        } catch (error) {
            console.error('Failed to load addresses:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadAddresses();
    }, [loadAddresses]);

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        await loadAddresses();
        setRefreshing(false);
    }, [loadAddresses]);

    const openEdit = (addr: AddressData) => {
        setEditingAddress(addr);
        setEditAddress(addr.address || '');
        setEditLandmark(addr.landmark || '');
        setEditPincode(addr.pincode || '');
        setEditCity(addr.city || '');
        setShowEditModal(true);
    };

    const handleSaveEdit = async () => {
        if (!editingAddress || !editAddress.trim()) {
            Alert.alert('Error', 'Address is required');
            return;
        }

        setSaving(true);
        try {
            await orderService.updateAddress(editingAddress.id, {
                full_address: editAddress,
                landmark: editLandmark,
                pincode: editPincode,
                city: editCity,
                is_default: editingAddress.is_default,
            });
            Alert.alert('Success', 'Address updated successfully');
            setShowEditModal(false);
            loadAddresses();
        } catch (error) {
            Alert.alert('Error', 'Failed to update address');
        } finally {
            setSaving(false);
        }
    };

    const handleSetDefault = async (addr: AddressData) => {
        try {
            await orderService.updateAddress(addr.id, { is_default: true });
            loadAddresses();
        } catch (error) {
            Alert.alert('Error', 'Failed to set default address');
        }
    };

    if (loading) {
        return (
            <>
                <AppHeader title="Saved Addresses" showBack />
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                </View>
            </>
        );
    }

    return (
        <>
            <AppHeader title="Saved Addresses" showBack />
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.container}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
                {addresses.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Ionicons name="location-outline" size={64} color={theme.colors.textTertiary} />
                        <Text style={styles.emptyTitle}>No addresses saved</Text>
                        <Text style={styles.emptySub}>
                            Your address will be saved automatically when you place an order.
                        </Text>
                    </View>
                ) : (
                    addresses.map((addr) => (
                        <View key={addr.id} style={styles.addressCard}>
                            <View style={styles.addressHeader}>
                                <View style={styles.iconBg}>
                                    <Ionicons
                                        name={addr.is_default ? 'home' : 'location-outline'}
                                        size={20}
                                        color={addr.is_default ? theme.colors.primary : theme.colors.textSecondary}
                                    />
                                </View>
                                <View style={{ flex: 1 }}>
                                    <View style={styles.labelRow}>
                                        <Text style={styles.addressLabel}>
                                            {addr.is_default ? 'Default Address' : 'Saved Address'}
                                        </Text>
                                        {addr.is_default && (
                                            <View style={styles.defaultBadge}>
                                                <Text style={styles.defaultBadgeText}>Default</Text>
                                            </View>
                                        )}
                                    </View>
                                    <Text style={styles.addressText}>{addr.address}</Text>
                                    {addr.landmark && (
                                        <Text style={styles.addressSub}>📍 {addr.landmark}</Text>
                                    )}
                                    {addr.city && (
                                        <Text style={styles.addressSub}>{addr.city}{addr.pincode ? ` - ${addr.pincode}` : ''}</Text>
                                    )}
                                </View>
                            </View>

                            <View style={styles.addressActions}>
                                <TouchableOpacity
                                    style={styles.editBtn}
                                    onPress={() => openEdit(addr)}
                                >
                                    <Ionicons name="create-outline" size={16} color={theme.colors.primary} />
                                    <Text style={styles.editBtnText}>Edit</Text>
                                </TouchableOpacity>

                                {!addr.is_default && (
                                    <TouchableOpacity
                                        style={styles.defaultBtn}
                                        onPress={() => handleSetDefault(addr)}
                                    >
                                        <Ionicons name="star-outline" size={16} color={theme.colors.warning} />
                                        <Text style={styles.defaultBtnText}>Set Default</Text>
                                    </TouchableOpacity>
                                )}
                            </View>
                        </View>
                    ))
                )}

                <View style={{ height: 30 }} />
            </ScrollView>

            {/* Edit Address Modal */}
            <Modal visible={showEditModal} transparent animationType="slide">
                <KeyboardAvoidingView
                    style={styles.modalOverlay}
                    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                >
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Edit Address</Text>

                        <Text style={styles.fieldLabel}>Address *</Text>
                        <TextInput
                            style={[styles.input, { height: 80 }]}
                            value={editAddress}
                            onChangeText={setEditAddress}
                            placeholder="Enter full address"
                            multiline
                            textAlignVertical="top"
                        />

                        <Text style={styles.fieldLabel}>Landmark</Text>
                        <TextInput
                            style={styles.input}
                            value={editLandmark}
                            onChangeText={setEditLandmark}
                            placeholder="Nearby landmark"
                        />

                        <Text style={styles.fieldLabel}>Pincode</Text>
                        <TextInput
                            style={styles.input}
                            value={editPincode}
                            onChangeText={setEditPincode}
                            placeholder="Pincode"
                            keyboardType="number-pad"
                            maxLength={6}
                        />

                        <Text style={styles.fieldLabel}>City</Text>
                        <TextInput
                            style={styles.input}
                            value={editCity}
                            onChangeText={setEditCity}
                            placeholder="City"
                        />

                        <View style={styles.modalActions}>
                            <TouchableOpacity
                                style={styles.cancelBtn}
                                onPress={() => setShowEditModal(false)}
                            >
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.saveBtn, saving && { opacity: 0.5 }]}
                                onPress={handleSaveEdit}
                                disabled={saving}
                            >
                                {saving ? (
                                    <ActivityIndicator color="#fff" size="small" />
                                ) : (
                                    <Text style={styles.saveText}>Save</Text>
                                )}
                            </TouchableOpacity>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </Modal>
        </>
    );
}

const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    container: {
        padding: theme.layout.screenPadding,
    },
    loadingContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.colors.background,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyTitle: {
        fontSize: theme.typography.sizes.lg,
        fontWeight: '700',
        color: theme.colors.text,
        marginTop: theme.spacing.lg,
    },
    emptySub: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.sm,
        textAlign: 'center',
    },
    addressCard: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        padding: theme.layout.cardPadding,
        marginBottom: theme.spacing.md,
        borderWidth: 1,
        borderColor: theme.colors.borderLight,
    },
    addressHeader: {
        flexDirection: 'row',
        gap: theme.spacing.md,
    },
    iconBg: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: theme.colors.primaryLight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    labelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 4,
    },
    addressLabel: {
        fontSize: theme.typography.sizes.md,
        fontWeight: '600',
        color: theme.colors.text,
    },
    defaultBadge: {
        backgroundColor: theme.colors.primaryLight,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
    },
    defaultBadgeText: {
        fontSize: 10,
        fontWeight: '700',
        color: theme.colors.primary,
    },
    addressText: {
        fontSize: theme.typography.sizes.sm,
        color: theme.colors.text,
        lineHeight: 20,
    },
    addressSub: {
        fontSize: theme.typography.sizes.xs,
        color: theme.colors.textSecondary,
        marginTop: 2,
    },
    addressActions: {
        flexDirection: 'row',
        gap: 10,
        marginTop: theme.spacing.md,
        paddingTop: theme.spacing.md,
        borderTopWidth: 1,
        borderTopColor: theme.colors.divider,
    },
    editBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        backgroundColor: theme.colors.primaryLight,
    },
    editBtnText: {
        fontSize: 13,
        fontWeight: '600',
        color: theme.colors.primary,
    },
    defaultBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        backgroundColor: theme.colors.warningLight,
    },
    defaultBtnText: {
        fontSize: 13,
        fontWeight: '600',
        color: theme.colors.warning,
    },
    // Modal
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 24,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 20,
        color: theme.colors.text,
    },
    fieldLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: theme.colors.textSecondary,
        marginBottom: 6,
        marginTop: 8,
    },
    input: {
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: 10,
        padding: 12,
        fontSize: 15,
        color: theme.colors.text,
    },
    modalActions: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 16,
    },
    cancelBtn: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 10,
        backgroundColor: '#F3F4F6',
        alignItems: 'center',
    },
    cancelText: {
        fontWeight: '600',
        color: '#374151',
    },
    saveBtn: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 10,
        backgroundColor: theme.colors.primary,
        alignItems: 'center',
    },
    saveText: {
        fontWeight: '700',
        color: '#fff',
        fontSize: 16,
    },
});
