import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { theme } from '../utils/theme';

interface ImagePickerGridProps {
    images: string[];
    onImagesChange: (images: string[]) => void;
    maxImages?: number;
}

export function ImagePickerGrid({ images, onImagesChange, maxImages = 5 }: ImagePickerGridProps) {
    const pickImage = async (fromCamera = false) => {
        let result;
        if (fromCamera) {
            const permission = await ImagePicker.requestCameraPermissionsAsync();
            if (!permission.granted) return;
            result = await ImagePicker.launchCameraAsync({
                mediaTypes: ['images'],
                allowsEditing: true, aspect: [4, 3], quality: 0.8,
            });
        } else {
            result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
                allowsMultipleSelection: true,
                selectionLimit: maxImages - images.length, quality: 0.8,
            });
        }
        if (!result.canceled && result.assets) {
            onImagesChange([...images, ...result.assets.map(a => a.uri)].slice(0, maxImages));
        }
    };

    const removeImage = (index: number) => {
        const updated = [...images];
        updated.splice(index, 1);
        onImagesChange(updated);
    };

    const remaining = maxImages - images.length;

    return (
        <View style={s.container}>
            {/* Uploaded images grid */}
            {images.length > 0 && (
                <View style={s.grid}>
                    {images.map((uri, i) => (
                        <View key={i} style={s.imgWrap}>
                            <Image source={{ uri }} style={s.img} />
                            <TouchableOpacity style={s.removeBtn} onPress={() => removeImage(i)}>
                                <Ionicons name="close" size={12} color="#FFF" />
                            </TouchableOpacity>
                            <View style={s.imgIndex}><Text style={s.imgIndexText}>{i + 1}</Text></View>
                        </View>
                    ))}
                </View>
            )}

            {/* Action buttons - full width */}
            {remaining > 0 && (
                <View style={s.btnRow}>
                    <TouchableOpacity style={s.pickBtn} onPress={() => pickImage(false)} activeOpacity={0.7}>
                        <View style={s.pickIconWrap}>
                            <Ionicons name="images" size={22} color={theme.colors.primary} />
                        </View>
                        <View>
                            <Text style={s.pickTitle}>Choose from Gallery</Text>
                            <Text style={s.pickSub}>Select up to {remaining} photo{remaining > 1 ? 's' : ''}</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={s.pickBtn} onPress={() => pickImage(true)} activeOpacity={0.7}>
                        <View style={s.pickIconWrap}>
                            <Ionicons name="camera" size={22} color={theme.colors.primary} />
                        </View>
                        <View>
                            <Text style={s.pickTitle}>Take a Photo</Text>
                            <Text style={s.pickSub}>Use your camera</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            )}

            {/* Status bar */}
            <View style={s.statusBar}>
                <View style={s.progressTrack}>
                    <View style={[s.progressFill, { width: `${(images.length / maxImages) * 100}%` }]} />
                </View>
                <Text style={s.statusText}>
                    {images.length}/{maxImages} photos
                    {images.length === 0 && <Text style={s.required}> • min 1 required</Text>}
                </Text>
            </View>
        </View>
    );
}

const s = StyleSheet.create({
    container: {},

    // Image grid
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 14 },
    imgWrap: { width: 80, height: 80, borderRadius: 12, overflow: 'hidden', position: 'relative', borderWidth: 2, borderColor: '#E8F5E9' },
    img: { width: '100%', height: '100%' },
    removeBtn: { position: 'absolute', top: 4, right: 4, width: 20, height: 20, borderRadius: 10, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' },
    imgIndex: { position: 'absolute', bottom: 4, left: 4, width: 18, height: 18, borderRadius: 9, backgroundColor: theme.colors.primary, alignItems: 'center', justifyContent: 'center' },
    imgIndexText: { fontSize: 10, fontWeight: '700', color: '#FFF' },

    // Buttons
    btnRow: { gap: 8 },
    pickBtn: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        backgroundColor: 'rgba(37, 103, 30, 0.06)', borderRadius: 14,
        padding: 14, borderWidth: 1.5, borderColor: 'rgba(37, 103, 30, 0.15)',
    },
    pickIconWrap: { width: 44, height: 44, borderRadius: 12, backgroundColor: 'rgba(37, 103, 30, 0.1)', alignItems: 'center', justifyContent: 'center' },
    pickTitle: { fontSize: 14, fontWeight: '700', color: '#333' },
    pickSub: { fontSize: 11, color: '#888', marginTop: 1 },

    // Status
    statusBar: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12 },
    progressTrack: { flex: 1, height: 4, backgroundColor: '#E8E8E8', borderRadius: 2, overflow: 'hidden' },
    progressFill: { height: '100%', backgroundColor: theme.colors.primary, borderRadius: 2 },
    statusText: { fontSize: 11, color: '#999', fontWeight: '500' },
    required: { color: theme.colors.error, fontWeight: '600' },
});
