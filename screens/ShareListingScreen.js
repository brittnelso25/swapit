// ShareListingScreen.js - Share Item to Social Platforms
// Expo SDK 55

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView, Share, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Clipboard from 'expo-clipboard';

const TEAL = '#0D9488';

const PLATFORMS = [
  { id: 'instagram', name: 'Instagram', icon: 'logo-instagram', color: '#E1306C', bg: '#FDF2F8' },
  { id: 'facebook', name: 'Facebook', icon: 'logo-facebook', color: '#1877F2', bg: '#EFF6FF' },
  { id: 'twitter', name: 'Twitter/X', icon: 'logo-twitter', color: '#000000', bg: '#F8FAFC' },
  { id: 'tiktok', name: 'TikTok', icon: 'logo-tiktok', color: '#000000', bg: '#F8FAFC' },
  { id: 'whatsapp', name: 'WhatsApp', icon: 'logo-whatsapp', color: '#25D366', bg: '#F0FDF4' },
  { id: 'sms', name: 'SMS', icon: 'chatbubble-outline', color: '#6B7280', bg: '#F9FAFB' },
  { id: 'copy_link', name: 'Copy Link', icon: 'link-outline', color: TEAL, bg: '#F0FDFA' },
  { id: 'other', name: 'More', icon: 'share-outline', color: '#8B5CF6', bg: '#F5F3FF' },
];

export default function ShareListingScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const sharedItem = (route.params && route.params.item) || {
    id: 'demo', title: 'iPhone 14 Pro 256GB', price: 650,
    image_urls: ['https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=300'],
    condition: 'Like New',
  };
  const shareUrl = 'https://swapit.app/item/' + sharedItem.id;
  const shareText = 'Check out this ' + sharedItem.title + ' for $' + sharedItem.price + ' on Swap It! ' + shareUrl;
  const [shareCount, setShareCount] = useState(0);

  const handleShare = async (platform) => {
    if (platform.id === 'copy_link') {
      await Clipboard.setStringAsync(shareUrl);
      Alert.alert('Link copied!', shareUrl);
      setShareCount(function(c) { return c + 1; });
      return;
    }
    try {
      const result = await Share.share({ message: shareText, url: shareUrl });
      if (result.action === Share.sharedAction) {
        setShareCount(function(c) { return c + 1; });
        Alert.alert('Shared!', 'Your item was shared. Track clicks in Analytics.');
      }
    } catch (e) {
      Alert.alert('Could not share', e.message);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#0F172A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Share Listing</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        {/* Item Preview */}
        <View style={styles.itemCard}>
          <Image source={{ uri: sharedItem.image_urls[0] }} style={styles.itemImage} />
          <View style={{ flex: 1 }}>
            <Text style={styles.itemTitle} numberOfLines={2}>{sharedItem.title}</Text>
            <Text style={styles.itemPrice}>{'$' + sharedItem.price + '  |  ' + sharedItem.condition}</Text>
          </View>
        </View>
        {shareCount > 0 && (
          <View style={styles.shareCountBanner}>
            <Ionicons name="share-social" size={16} color={TEAL} />
            <Text style={styles.shareCountText}>{'Shared ' + shareCount + ' time' + (shareCount > 1 ? 's' : '')}</Text>
          </View>
        )}
        <Text style={styles.sectionTitle}>Share to</Text>
        <View style={styles.platformGrid}>
          {PLATFORMS.map(function(platform) {
            return (
              <TouchableOpacity key={platform.id} style={[styles.platformCard, { backgroundColor: platform.bg }]} onPress={() => handleShare(platform)}>
                <Ionicons name={platform.icon} size={28} color={platform.color} />
                <Text style={styles.platformName}>{platform.name}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <Text style={styles.sectionTitle}>Share Link</Text>
        <View style={styles.linkBox}>
          <Text style={styles.linkText} numberOfLines={1}>{shareUrl}</Text>
          <TouchableOpacity onPress={() => handleShare({ id: 'copy_link' })}>
            <Ionicons name="copy-outline" size={20} color={TEAL} />
          </TouchableOpacity>
        </View>
        <Text style={styles.disclaimer}>Every share creates a trackable link. You will see clicks and signups in your analytics.</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#0F172A' },
  itemCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 14, gap: 14, marginBottom: 20, borderWidth: 1, borderColor: '#E2E8F0' },
  itemImage: { width: 70, height: 70, borderRadius: 10 },
  itemTitle: { fontSize: 15, fontWeight: '700', color: '#0F172A', marginBottom: 4 },
  itemPrice: { fontSize: 13, color: '#64748B' },
  shareCountBanner: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#F0FDFA', borderRadius: 10, padding: 12, marginBottom: 16, borderWidth: 1, borderColor: '#CCFBF1' },
  shareCountText: { fontSize: 13, color: TEAL, fontWeight: '600' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A', marginBottom: 12 },
  platformGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
  platformCard: { width: '22%', alignItems: 'center', padding: 12, borderRadius: 14, gap: 6, borderWidth: 1, borderColor: 'rgba(0,0,0,0.06)' },
  platformName: { fontSize: 10, fontWeight: '600', color: '#475569', textAlign: 'center' },
  linkBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#E2E8F0', gap: 10, marginBottom: 16 },
  linkText: { flex: 1, fontSize: 13, color: '#64748B' },
  disclaimer: { fontSize: 12, color: '#94A3B8', textAlign: 'center', lineHeight: 18 },
});
