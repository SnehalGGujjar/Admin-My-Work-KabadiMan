import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { theme } from '../../utils/theme';

const STORAGE_KEY = 'kabadiman_payment_methods';

interface UpiData {
    upiId: string;
}
interface BankData {
    bankName: string;
    accountNumber: string;
    ifscCode: string;
}
interface PaymentStore {
    selected: 'upi' | 'cash' | 'bank' | null;
    upi: UpiData | null;
    bank: BankData | null;
}

const EMPTY_STORE: PaymentStore = { selected: null, upi: null, bank: null };

export default function PaymentMethodsScreen() {
    const router = useRouter();
    const [store, setStore] = useState<PaymentStore>(EMPTY_STORE);
    const [loading, setLoading] = useState(true);
    const [expandedCard, setExpandedCard] = useState<string | null>(null);

    // Temp form state
    const [upiId, setUpiId] = useState('');
    const [bankName, setBankName] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [ifscCode, setIfscCode] = useState('');

    useEffect(() => {
        loadStore();
    }, []);

    const loadStore = async () => {
        try {
            const raw = await AsyncStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed: PaymentStore = JSON.parse(raw);
                setStore(parsed);
                if (parsed.upi) setUpiId(parsed.upi.upiId);
                if (parsed.bank) {
                    setBankName(parsed.bank.bankName);
                    setAccountNumber(parsed.bank.accountNumber);
                    setIfscCode(parsed.bank.ifscCode);
                }
            }
        } catch (e) {
            console.error('Failed to load payment methods:', e);
        } finally {
            setLoading(false);
        }
    };

    const persist = async (newStore: PaymentStore) => {
        setStore(newStore);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newStore));
    };

    // ── UPI Save ──
    const handleSaveUpi = async () => {
        const trimmed = upiId.trim();
        if (!trimmed || !trimmed.includes('@')) {
            Alert.alert('Invalid UPI ID', 'Please enter a valid UPI ID (e.g. name@upi)');
            return;
        }
        await persist({ ...store, selected: 'upi', upi: { upiId: trimmed } });
        setExpandedCard(null);
        Alert.alert('Saved', 'UPI payment method saved successfully.');
    };

    // ── Bank Save ──
    const handleSaveBank = async () => {
        if (!bankName.trim()) { Alert.alert('Missing', 'Please enter bank name.'); return; }
        if (!accountNumber.trim() || accountNumber.trim().length < 8) { Alert.alert('Missing', 'Please enter a valid account number.'); return; }
        if (!ifscCode.trim() || ifscCode.trim().length < 8) { Alert.alert('Missing', 'Please enter a valid IFSC code.'); return; }
        await persist({
            ...store,
            selected: 'bank',
            bank: { bankName: bankName.trim(), accountNumber: accountNumber.trim(), ifscCode: ifscCode.trim().toUpperCase() },
        });
        setExpandedCard(null);
        Alert.alert('Saved', 'Bank transfer details saved successfully.');
    };

    // ── Cash Select ──
    const handleSelectCash = async () => {
        await persist({ ...store, selected: 'cash' });
        setExpandedCard(null);
    };

    // ── Remove ──
    const handleRemove = async (type: 'upi' | 'bank') => {
        Alert.alert('Remove', `Remove ${type === 'upi' ? 'UPI' : 'Bank Transfer'} details?`, [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Remove', style: 'destructive', onPress: async () => {
                    const updated = { ...store };
                    if (type === 'upi') { updated.upi = null; setUpiId(''); }
                    else { updated.bank = null; setBankName(''); setAccountNumber(''); setIfscCode(''); }
                    if (updated.selected === type) updated.selected = null;
                    await persist(updated);
                },
            },
        ]);
    };

    const isSelected = (type: string) => store.selected === type;

    if (loading) {
        return (
            <View style={[styles.screen, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }

    return (
        <View style={styles.screen}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                    <Ionicons name="chevron-back" size={24} color="#111" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Payment Methods</Text>
                <View style={{ width: 40 }} />
            </View>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                    <Text style={styles.pageSubtitle}>Choose how you'd like to receive payment for your scrap.</Text>

                    {/* ═══════ UPI ═══════ */}
                    <TouchableOpacity
                        style={[styles.methodCard, isSelected('upi') && styles.methodCardActive]}
                        onPress={() => setExpandedCard(expandedCard === 'upi' ? null : 'upi')}
                        activeOpacity={0.7}
                    >
                        <View style={styles.methodRow}>
                            <View style={[styles.methodIcon, { backgroundColor: '#E8F5E9' }]}>
                                <Text style={styles.methodEmoji}>📱</Text>
                            </View>
                            <View style={styles.methodInfo}>
                                <Text style={styles.methodTitle}>UPI</Text>
                                {store.upi ? (
                                    <Text style={styles.methodSaved}>{store.upi.upiId}</Text>
                                ) : (
                                    <Text style={styles.methodHint}>Add your UPI ID</Text>
                                )}
                            </View>
                            {isSelected('upi') && (
                                <View style={styles.checkCircle}>
                                    <Ionicons name="checkmark" size={14} color="#FFF" />
                                </View>
                            )}
                            <Ionicons name={expandedCard === 'upi' ? 'chevron-up' : 'chevron-down'} size={20} color="#999" />
                        </View>
                    </TouchableOpacity>

                    {expandedCard === 'upi' && (
                        <View style={styles.expandedForm}>
                            <Text style={styles.fieldLabel}>UPI ID</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="e.g. yourname@upi"
                                placeholderTextColor="#BBB"
                                value={upiId}
                                onChangeText={setUpiId}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                            <View style={styles.formBtnRow}>
                                {store.upi && (
                                    <TouchableOpacity style={styles.removeBtn} onPress={() => handleRemove('upi')}>
                                        <Text style={styles.removeBtnText}>Remove</Text>
                                    </TouchableOpacity>
                                )}
                                <TouchableOpacity style={styles.saveBtn} onPress={handleSaveUpi}>
                                    <Text style={styles.saveBtnText}>Save UPI</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}

                    {/* ═══════ CASH ═══════ */}
                    <TouchableOpacity
                        style={[styles.methodCard, isSelected('cash') && styles.methodCardActive]}
                        onPress={handleSelectCash}
                        activeOpacity={0.7}
                    >
                        <View style={styles.methodRow}>
                            <View style={[styles.methodIcon, { backgroundColor: '#FFF8E1' }]}>
                                <Text style={styles.methodEmoji}>💵</Text>
                            </View>
                            <View style={styles.methodInfo}>
                                <Text style={styles.methodTitle}>Cash</Text>
                                <Text style={styles.methodHint}>Receive cash on pickup</Text>
                            </View>
                            {isSelected('cash') && (
                                <View style={styles.checkCircle}>
                                    <Ionicons name="checkmark" size={14} color="#FFF" />
                                </View>
                            )}
                        </View>
                    </TouchableOpacity>

                    {/* ═══════ BANK TRANSFER ═══════ */}
                    <TouchableOpacity
                        style={[styles.methodCard, isSelected('bank') && styles.methodCardActive]}
                        onPress={() => setExpandedCard(expandedCard === 'bank' ? null : 'bank')}
                        activeOpacity={0.7}
                    >
                        <View style={styles.methodRow}>
                            <View style={[styles.methodIcon, { backgroundColor: '#E3F2FD' }]}>
                                <Text style={styles.methodEmoji}>🏦</Text>
                            </View>
                            <View style={styles.methodInfo}>
                                <Text style={styles.methodTitle}>Bank Transfer</Text>
                                {store.bank ? (
                                    <Text style={styles.methodSaved}>{store.bank.bankName} •••{store.bank.accountNumber.slice(-4)}</Text>
                                ) : (
                                    <Text style={styles.methodHint}>Add bank account details</Text>
                                )}
                            </View>
                            {isSelected('bank') && (
                                <View style={styles.checkCircle}>
                                    <Ionicons name="checkmark" size={14} color="#FFF" />
                                </View>
                            )}
                            <Ionicons name={expandedCard === 'bank' ? 'chevron-up' : 'chevron-down'} size={20} color="#999" />
                        </View>
                    </TouchableOpacity>

                    {expandedCard === 'bank' && (
                        <View style={styles.expandedForm}>
                            <Text style={styles.fieldLabel}>Bank Name</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="e.g. State Bank of India"
                                placeholderTextColor="#BBB"
                                value={bankName}
                                onChangeText={setBankName}
                            />

                            <Text style={styles.fieldLabel}>Account Number</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="e.g. 1234567890123"
                                placeholderTextColor="#BBB"
                                value={accountNumber}
                                onChangeText={setAccountNumber}
                                keyboardType="number-pad"
                            />

                            <Text style={styles.fieldLabel}>IFSC Code</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="e.g. SBIN0001234"
                                placeholderTextColor="#BBB"
                                value={ifscCode}
                                onChangeText={setIfscCode}
                                autoCapitalize="characters"
                            />

                            <View style={styles.formBtnRow}>
                                {store.bank && (
                                    <TouchableOpacity style={styles.removeBtn} onPress={() => handleRemove('bank')}>
                                        <Text style={styles.removeBtnText}>Remove</Text>
                                    </TouchableOpacity>
                                )}
                                <TouchableOpacity style={styles.saveBtn} onPress={handleSaveBank}>
                                    <Text style={styles.saveBtnText}>Save Bank</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}

                    {/* Info Note */}
                    <View style={styles.infoNote}>
                        <Ionicons name="information-circle-outline" size={18} color="#999" />
                        <Text style={styles.infoNoteText}>
                            Your payment details are stored securely on your device and used only during pickups.
                        </Text>
                    </View>

                    <View style={{ height: 40 }} />
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#FAFAFA' },

    // Header
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: Platform.OS === 'ios' ? 56 : 44,
        paddingBottom: 12,
        paddingHorizontal: 16,
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#111' },

    scrollContent: { padding: 20 },
    pageSubtitle: { fontSize: 14, color: '#888', marginBottom: 20, lineHeight: 20 },

    // Method Cards
    methodCard: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        borderWidth: 1.5,
        borderColor: '#F0F0F0',
        padding: 16,
        marginBottom: 12,
    },
    methodCardActive: {
        borderColor: theme.colors.primary,
        backgroundColor: '#F5FFF4',
    },
    methodRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    methodIcon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
    methodEmoji: { fontSize: 22 },
    methodInfo: { flex: 1 },
    methodTitle: { fontSize: 16, fontWeight: '700', color: '#111' },
    methodHint: { fontSize: 12, color: '#999', marginTop: 2 },
    methodSaved: { fontSize: 12, color: theme.colors.primary, fontWeight: '600', marginTop: 2 },
    checkCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: theme.colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 4,
    },

    // Expanded Form
    expandedForm: {
        backgroundColor: '#FFF',
        borderRadius: 14,
        padding: 18,
        marginTop: -6,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    fieldLabel: { fontSize: 12, fontWeight: '600', color: '#555', marginBottom: 6, marginTop: 12 },
    input: {
        backgroundColor: '#F8F8F8',
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 14,
        fontSize: 15,
        color: '#111',
        borderWidth: 1,
        borderColor: '#ECECEC',
    },
    formBtnRow: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 18 },
    saveBtn: {
        backgroundColor: theme.colors.primary,
        borderRadius: 12,
        paddingHorizontal: 24,
        paddingVertical: 12,
    },
    saveBtnText: { fontSize: 14, fontWeight: '700', color: '#FFF' },
    removeBtn: {
        borderWidth: 1.5,
        borderColor: '#E0E0E0',
        borderRadius: 12,
        paddingHorizontal: 18,
        paddingVertical: 12,
    },
    removeBtnText: { fontSize: 14, fontWeight: '600', color: '#D32F2F' },

    // Info note
    infoNote: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 8,
        marginTop: 8,
        paddingHorizontal: 4,
    },
    infoNoteText: { flex: 1, fontSize: 12, color: '#AAA', lineHeight: 18 },
});
