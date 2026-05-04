import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, Image, Platform } from 'react-native';

export default function DonateKabadScreen() {
    const router = useRouter();
    const [donationAmount, setDonationAmount] = useState(30);

    const DONATION_AMOUNTS = [
        { value: 20, label: '₹20' },
        { value: 30, label: '₹30', tag: 'Most Donated' },
        { value: 0, label: 'Full' },
        { value: -1, label: 'Other' },
    ];

    return (
        <View style={s.screen}>
            {/* Top Bar (Transparent) */}
            <View style={s.header}>
                <TouchableOpacity onPress={() => router.back()} style={s.backBtn}>
                    <Ionicons name="chevron-back" size={24} color="#FFF" />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Hero Section */}
                <LinearGradient colors={['#E61E63', '#C2185B']} style={s.hero}>
                    <View style={s.heroContent}>
                        <Text style={s.heroTitle}>Change lives of the most ignored section of society</Text>
                        <Text style={s.heroText}>Ever thought about where that plastic bottle you threw on the street went?</Text>
                        <Text style={s.heroText}>Thankfully, it didn't reach a landfill because someone carried it on their back. Now it's your turn to help carry them forward.</Text>
                    </View>
                    {/* Placeholder for the hero image in the screenshot */}
                    <View style={s.heroImagePlaceholder}>
                        <Ionicons name="people" size={120} color="rgba(255,255,255,0.2)" />
                    </View>
                </LinearGradient>

                {/* Info Cards */}
                <View style={s.contentPad}>
                    <View style={s.card}>
                        <View style={s.cardTextContainer}>
                            <Text style={s.cardTitle}>Protecting those who protect our environment</Text>
                            <Text style={s.cardText}>Waste pickers work tirelessly to keep our communities clean, often without proper safety equipment. Your support can change their lives.</Text>
                        </View>
                        <View style={s.iconCircle}><Ionicons name="heart" size={28} color="#FF5252" /></View>
                    </View>

                    <View style={s.card}>
                        <View style={s.iconCircle}><Ionicons name="gift" size={28} color="#FF9800" /></View>
                        <View style={s.cardTextContainer}>
                            <Text style={s.cardTitle}>Change Lives Today</Text>
                            <Text style={s.cardText}>Every donation provides essential safety equipment to waste pickers who work tirelessly to keep our communities clean</Text>
                        </View>
                    </View>

                    {/* How your donation helps */}
                    <Text style={s.sectionTitle}>How your donation helps</Text>
                    <View style={s.grid}>
                        <View style={s.gridCard}>
                            <View style={s.gridIconWrap}><Ionicons name="hand-right" size={24} color="#2196F3" /></View>
                            <Text style={s.gridTitle}>Safety Gloves</Text>
                            <Text style={s.gridText}>Protect hands from sharp objects and harmful materials</Text>
                        </View>
                        <View style={s.gridCard}>
                            <View style={s.gridIconWrap}><Ionicons name="medkit" size={24} color="#4CAF50" /></View>
                            <Text style={s.gridTitle}>Face Masks</Text>
                            <Text style={s.gridText}>Shield from dust, fumes, and airborne particles</Text>
                        </View>
                        <View style={s.gridCard}>
                            <View style={s.gridIconWrap}><Ionicons name="water" size={24} color="#00BCD4" /></View>
                            <Text style={s.gridTitle}>Sanitizers</Text>
                            <Text style={s.gridText}>Keep hands clean and prevent infections</Text>
                        </View>
                        <View style={s.gridCard}>
                            <View style={s.gridIconWrap}><Ionicons name="shirt" size={24} color="#FFEB3B" /></View>
                            <Text style={s.gridTitle}>Safety Vests</Text>
                            <Text style={s.gridText}>Increase visibility and prevent accidents</Text>
                        </View>
                    </View>

                    {/* Quote */}
                    <View style={s.quoteCard}>
                        <Text style={[s.quoteIconLeft, { fontSize: 40, color: '#8BC34A', fontWeight: '800', lineHeight: 40 }]}>"</Text>
                        <Text style={s.quoteText}>Thanks to your support, I now have gloves and a mask. I feel safer and my family worries less about me.</Text>
                        <Text style={s.quoteAuthor}>-Rajesh, Waste Picker from Bhopal</Text>
                        <Text style={[s.quoteIconRight, { fontSize: 40, color: '#8BC34A', fontWeight: '800', lineHeight: 40 }]}>"</Text>
                    </View>

                    {/* Bottom CTA Block */}
                    <View style={s.bottomCtaCard}>
                        <LinearGradient colors={['#E61E63', '#D81B60']} style={s.bottomCtaGradient}>
                            <Text style={s.bottomCtaTitle}>Let's make a change today</Text>
                            <Text style={s.bottomCtaText}>Donate now and help them in their journey.</Text>
                        </LinearGradient>
                        <View style={s.donationAmounts}>
                            {DONATION_AMOUNTS.map((item, i) => (
                                <TouchableOpacity key={i} style={[s.chip, donationAmount === item.value && s.chipActive]} onPress={() => setDonationAmount(item.value)}>
                                    <Text style={[s.chipText, donationAmount === item.value && s.chipTextActive]}>{item.label}</Text>
                                    {item.tag && (
                                        <View style={s.chipTag}>
                                            <Text style={s.chipTagText}>{item.tag}</Text>
                                        </View>
                                    )}
                                </TouchableOpacity>
                            ))}
                        </View>
                        <Text style={s.deductionText}>You don't have to pay anything extra. We'll simply deduct your chosen amount from your bill.</Text>
                    </View>
                </View>

                <View style={{ height: 40 }} />
            </ScrollView>
        </View>
    );
}

const s = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#FAFAFA' },
    header: { position: 'absolute', top: Platform.OS === 'ios' ? 50 : 30, left: 10, zIndex: 10 },
    backBtn: { padding: 10 },
    scrollContent: { paddingBottom: 20 },
    hero: { paddingTop: 90, paddingBottom: 80, paddingHorizontal: 20, position: 'relative', overflow: 'hidden' },
    heroContent: { width: '70%', zIndex: 2 },
    heroTitle: { fontSize: 26, fontWeight: '800', color: '#FFF', marginBottom: 16, lineHeight: 32 },
    heroText: { fontSize: 13, color: 'rgba(255,255,255,0.9)', marginBottom: 16, lineHeight: 20 },
    heroImagePlaceholder: { position: 'absolute', bottom: -20, right: -20, zIndex: 1 },
    contentPad: { paddingHorizontal: 16, marginTop: -40, zIndex: 3 },
    card: { backgroundColor: '#FFF', borderRadius: 16, padding: 20, marginBottom: 16, flexDirection: 'row', alignItems: 'center', borderColor: '#F0F0F0', borderWidth: 1, elevation: 1 },
    cardTextContainer: { flex: 1 },
    cardTitle: { fontSize: 16, fontWeight: '800', color: '#222', marginBottom: 8 },
    cardText: { fontSize: 12, color: '#666', lineHeight: 18 },
    iconCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#FFF4E5', alignItems: 'center', justifyContent: 'center', marginHorizontal: 10 },
    sectionTitle: { fontSize: 18, fontWeight: '800', color: '#222', textAlign: 'center', marginTop: 10, marginBottom: 16 },
    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    gridCard: { width: '48%', backgroundColor: '#FFF', borderRadius: 16, padding: 16, marginBottom: 16, alignItems: 'center', borderColor: '#FDE4E4', borderWidth: 1 },
    gridIconWrap: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#F0F8FF', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
    gridTitle: { fontSize: 14, fontWeight: '800', color: '#222', marginBottom: 6 },
    gridText: { fontSize: 11, color: '#666', textAlign: 'center', lineHeight: 16 },
    quoteCard: { backgroundColor: '#FFF', borderRadius: 16, padding: 24, marginVertical: 10, borderColor: '#FDE4E4', borderWidth: 1 },
    quoteIconLeft: { position: 'absolute', top: 16, left: 16 },
    quoteIconRight: { position: 'absolute', bottom: 16, right: 16 },
    quoteText: { fontSize: 15, fontWeight: '700', color: '#E61E63', textAlign: 'center', marginTop: 10, marginBottom: 16, lineHeight: 22, paddingHorizontal: 10 },
    quoteAuthor: { fontSize: 12, color: '#999', textAlign: 'center' },
    bottomCtaCard: { backgroundColor: '#FFF', borderRadius: 16, overflow: 'hidden', marginTop: 20, borderColor: '#FDE4E4', borderWidth: 1 },
    bottomCtaGradient: { padding: 24 },
    bottomCtaTitle: { fontSize: 20, fontWeight: '800', color: '#FFF', marginBottom: 6 },
    bottomCtaText: { fontSize: 13, color: '#FFF' },
    donationAmounts: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, paddingBottom: 10 },
    chip: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 14, borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 10, marginHorizontal: 4 },
    chipActive: { borderColor: '#E61E63' },
    chipText: { fontSize: 14, fontWeight: '800', color: '#333' },
    chipTextActive: { color: '#E61E63' },
    chipTag: { position: 'absolute', bottom: -10, backgroundColor: '#E61E63', paddingHorizontal: 6, paddingVertical: 4, borderRadius: 10 },
    chipTagText: { fontSize: 9, color: '#FFF', fontWeight: '800' },
    deductionText: { fontSize: 11, color: '#888', textAlign: 'center', paddingHorizontal: 20, paddingBottom: 24, paddingTop: 10, lineHeight: 16 },
});
