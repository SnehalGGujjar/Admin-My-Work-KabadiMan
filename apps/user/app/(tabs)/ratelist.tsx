import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Animated, Image, ImageSourcePropType, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AnimatedPressable } from '../../components/AnimatedPressable';
import { ScreenContainer } from '../../components/ScreenContainer';
import { Header } from '../../components/ui/Header';
import { apiClient } from '../../services/apiClient';
import { theme } from '../../utils/theme';

// ── Category images ──
const CATEGORY_IMAGES: Record<string, ImageSourcePropType> = {
    paper: require('../../assets/images/scrap/paper.png'),
    plastic: require('../../assets/images/scrap/plastic.png'),
    metal: require('../../assets/images/scrap/metal.png'),
    'e-waste (kg based)': require('../../assets/images/scrap/ewaste_kg.png'),
    'e-waste (per piece)': require('../../assets/images/scrap/ewaste_piece.png'),
    'e-waste': require('../../assets/images/scrap/ewaste_kg.png'),
};

const CATEGORY_COLORS: Record<string, string> = {
    paper: '#4CAF50',
    plastic: '#2196F3',
    metal: '#FF6D00',
    'e-waste (kg based)': '#9C27B0',
    'e-waste (per piece)': '#7B1FA2',
    'e-waste': '#9C27B0',
};

// ── Local fallback data ──
type RateItem = { name: string; price: string; unit: string; image_url?: string | null };
type RateCategory = { category: string; color: string; items: RateItem[] };

const LOCAL_RATES: RateCategory[] = [
    {
        category: 'Paper',
        color: '#4CAF50',
        items: [
            { name: 'Books', price: '₹8', unit: '/kg' },
            { name: 'Carton', price: '₹7', unit: '/kg' },
            { name: 'Newspaper', price: '₹9', unit: '/kg' },
            { name: 'Magazines', price: '₹2', unit: '/kg' },
        ],
    },
    {
        category: 'Plastic',
        color: '#2196F3',
        items: [
            { name: 'Mix Plastic', price: '₹6', unit: '/kg' },
            { name: 'Hard Plastic', price: '₹2', unit: '/kg' },
        ],
    },
    {
        category: 'Metal',
        color: '#FF6D00',
        items: [
            { name: 'Iron', price: '₹22', unit: '/kg' },
            { name: 'Steel', price: '₹35', unit: '/kg' },
            { name: 'Tin', price: '₹13', unit: '/kg' },
            { name: 'Copper Wire', price: '₹250', unit: '/kg' },
            { name: 'Copper', price: '₹550', unit: '/kg' },
            { name: 'Brass', price: '₹320', unit: '/kg' },
            { name: 'Aluminium', price: '₹110', unit: '/kg' },
        ],
    },
    {
        category: 'E-Waste (KG Based)',
        color: '#9C27B0',
        items: [
            { name: 'E-waste', price: '₹20', unit: '/kg' },
            { name: 'Geyser', price: '₹25', unit: '/kg' },
            { name: 'Inverter Battery', price: '₹30–70', unit: '/kg' },
            { name: 'Printer', price: '₹13', unit: '/kg' },
        ],
    },
    {
        category: 'E-Waste (Per Piece)',
        color: '#7B1FA2',
        items: [
            { name: 'Washing Machine', price: '₹300', unit: '/piece' },
            { name: 'UPS', price: '₹80', unit: '/piece' },
            { name: 'Laptop', price: '₹100–200', unit: '/piece' },
            { name: 'TV (CRT)', price: '₹50', unit: '/piece' },
            { name: 'TV (LCD/LED)', price: '₹50', unit: '/piece' },
            { name: 'Refrigerator (Double Door)', price: '₹450', unit: '/piece' },
            { name: 'Refrigerator (Single Door)', price: '₹300', unit: '/piece' },
            { name: 'CPU', price: '₹250', unit: '/piece' },
            { name: 'Monitor (CRT)', price: '₹100', unit: '/piece' },
            { name: 'Monitor (LCD/LED)', price: '₹50', unit: '/piece' },
        ],
    },
];

export default function RateListScreen() {
    const [rates, setRates] = useState<RateCategory[]>(LOCAL_RATES);
    const [loading, setLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState('All');
    const fadeIn = useRef(new Animated.Value(0)).current;

    const FILTERS = ['All', ...rates.map(r => r.category)];

    useEffect(() => {
        loadFromBackend();
    }, []);

    const loadFromBackend = async () => {
        try {
            const data = await apiClient('/api/pricing/user/');
            if (data && Array.isArray(data) && data.length > 0) {
                const mapped: RateCategory[] = data.map((cat: any) => ({
                    category: cat.category,
                    color: CATEGORY_COLORS[cat.category.toLowerCase()] || theme.colors.primary,
                    items: cat.items.map((item: any) => ({
                        name: item.name,
                        price: item.price_type === 'range'
                            ? `₹${item.user_price_min}–${item.user_price_max}`
                            : `₹${item.user_price}`,
                        unit: item.price_type === 'piece' ? '/piece' : '/kg',
                        image_url: item.image_url || null,
                    })),
                }));
                setRates(mapped);
            }
        } catch (err) {
            // Fallback to local rates (already set)
        } finally {
            setLoading(false);
            Animated.timing(fadeIn, { toValue: 1, duration: 500, useNativeDriver: true }).start();
        }
    };

    const getCategoryImage = (catName: string): ImageSourcePropType | null => {
        return CATEGORY_IMAGES[catName.toLowerCase()] || null;
    };

    const filteredRates = activeFilter === 'All' ? rates : rates.filter(r => r.category === activeFilter);

    return (
        <>
            <Header title="Rate List" />
            <ScreenContainer scrollable contentContainerStyle={styles.container}>
                {/* Info Banner */}
                <LinearGradient
                    colors={['#E8F5E9', '#C8E6C9']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.infoBanner}
                >
                    <Ionicons name="information-circle" size={22} color={theme.colors.primary} />
                    <View style={styles.infoTextWrap}>
                        <Text style={styles.infoTitle}>Current Market Rates</Text>
                        <Text style={styles.infoSub}>Prices may vary based on quality & location</Text>
                    </View>
                </LinearGradient>

                {/* Category Filters */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll} contentContainerStyle={styles.filterContent}>
                    {FILTERS.map((f) => (
                        <TouchableOpacity
                            key={f}
                            onPress={() => setActiveFilter(f)}
                            style={[styles.filterChip, activeFilter === f && styles.filterChipActive]}
                            activeOpacity={0.7}
                        >
                            <Text style={[styles.filterText, activeFilter === f && styles.filterTextActive]}>{f}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {loading ? (
                    <ActivityIndicator size="large" color={theme.colors.primary} style={{ marginTop: 60 }} />
                ) : (
                    <Animated.View style={{ opacity: fadeIn }}>
                        {filteredRates.map((cat, catIdx) => {
                            const catImage = getCategoryImage(cat.category);
                            return (
                                <View key={catIdx} style={styles.categoryCard}>
                                    {/* Category Header */}
                                    <View style={styles.categoryHeader}>
                                        {catImage && (
                                            <Image source={catImage} style={styles.categoryImage} resizeMode="cover" />
                                        )}
                                        <View style={styles.categoryInfo}>
                                            <View style={styles.categoryTitleRow}>
                                                <View style={[styles.categoryDot, { backgroundColor: cat.color }]} />
                                                <Text style={styles.categoryTitle}>{cat.category}</Text>
                                            </View>
                                            <View style={[styles.categoryBadge, { backgroundColor: cat.color + '15' }]}>
                                                <Text style={[styles.categoryCount, { color: cat.color }]}>
                                                    {cat.items.length} items
                                                </Text>
                                            </View>
                                        </View>
                                    </View>

                                    {/* Items */}
                                    {cat.items.map((item, idx) => (
                                        <View
                                            key={idx}
                                            style={[
                                                styles.itemRow,
                                                idx < cat.items.length - 1 && styles.itemBorder,
                                            ]}
                                        >
                                            {item.image_url ? (
                                                <Image source={{ uri: item.image_url }} style={styles.itemImageUrl} resizeMode="cover" />
                                            ) : (
                                                <View style={[styles.itemIcon, { backgroundColor: cat.color + '12' }]}>
                                                    <Text style={[styles.itemInitial, { color: cat.color }]}>
                                                        {item.name.charAt(0)}
                                                    </Text>
                                                </View>
                                            )}
                                            <View style={styles.itemInfo}>
                                                <Text style={styles.itemName}>{item.name}</Text>
                                            </View>
                                            <View style={styles.priceWrap}>
                                                <Text style={[styles.price, { color: cat.color }]}>{item.price}</Text>
                                                <Text style={styles.priceUnit}>{item.unit}</Text>
                                            </View>
                                        </View>
                                    ))}
                                </View>
                            );
                        })}
                    </Animated.View>
                )}

                <View style={{ height: theme.layout.tabBarHeight + theme.layout.tabBarMargin + 20 }} />
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: '#FAFAFA',
    },
    infoBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 14,
        padding: 14,
        marginBottom: 20,
        gap: 12,
    },
    infoTextWrap: { flex: 1 },
    infoTitle: { fontSize: 15, fontWeight: '700', color: '#1B5E20' },
    infoSub: { fontSize: 12, color: '#388E3C', marginTop: 2 },

    categoryCard: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        marginBottom: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    categoryHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    categoryImage: {
        width: 80,
        height: 80,
        borderTopLeftRadius: 16,
    },
    categoryInfo: {
        flex: 1,
        paddingHorizontal: 14,
        paddingVertical: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    categoryTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        flex: 1,
    },
    categoryDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    categoryTitle: {
        fontSize: 17,
        fontWeight: '800',
        color: '#111',
        letterSpacing: -0.2,
    },
    categoryBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },
    categoryCount: {
        fontSize: 11,
        fontWeight: '700',
    },

    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 12,
        gap: 12,
    },
    itemBorder: {
        borderBottomWidth: 1,
        borderBottomColor: '#F5F5F5',
    },
    itemIcon: {
        width: 38,
        height: 38,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    itemInitial: {
        fontSize: 16,
        fontWeight: '800',
    },
    itemInfo: { flex: 1 },
    itemName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
    },
    priceWrap: {
        alignItems: 'flex-end',
    },
    price: {
        fontSize: 16,
        fontWeight: '800',
    },
    priceUnit: {
        fontSize: 11,
        color: '#999',
        marginTop: 1,
    },
    itemImageUrl: {
        width: 38,
        height: 38,
        borderRadius: 10,
    },
    filterScroll: {
        marginBottom: 16,
    },
    filterContent: {
        gap: 8,
    },
    filterChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        backgroundColor: '#FFF',
    },
    filterChipActive: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
    filterText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#666',
    },
    filterTextActive: {
        color: '#FFF',
    },
});
