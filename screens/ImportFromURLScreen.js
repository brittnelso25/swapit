// ImportFromURLScreen.js - Import Listing from External URL
// Expo SDK 55

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Image, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TEAL = '#0D9488';
const CORAL = '#F97316';

const SUPPORTED_PLATFORMS = [
  { name: 'Facebook Marketplace', pattern: 'facebook.com/marketplace', icon: 'logo-facebook', color: '#1877F2' },
  { name: 'Craigslist', pattern: 'craigslist.org', icon: 'globe-outline', color: '#6B21A8' },
  { name: 'OfferUp', pattern: 'offerup.com', icon: 'pricetag-outline', color: '#F97316' },
  { name: 'Mercari', pattern: 'mercari.com', icon: 'storefront-outline', color: '#EF4444' },
  { name: 'eBay', pattern: 'ebay.com', icon: 'cart-outline', color: '#0064D2' },
];

const DEMO_SCRAPED = {
  title: 'Sony WH-1000XM5 Wireless Headphones',
  description: 'Excellent noise cancellation. Barely used, bought 3 months ago. Includes all original accessories and box.',
  price: 220,
  condition: 'Like New',
  category: 'Electronics',
  image_urls: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'],
  location_name: 'Austin, TX',
  source_platform: 'Facebook Marketplace',
};

export default function ImportFromURLScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [scraped, setScraped] = useState(null);
  const [edited, setEdited] = useState(null);

  const handleScrape = () => {
    if (!url.trim()) {
      Alert.alert('Enter a URL', 'Paste a listing URL from Facebook Marketplace, Craigslist, OfferUp, Mercari, or eBay.');
      return;
    }
    setLoading(true);
    // Simulate scraping
    setTimeout(function() {
      setLoading(false);
      setScraped(DEMO_SCRAPED);
      setEdited(Object.assign({}, DEMO_SCRAPED));
    }, 1500);
  };

  const handlePublish = () => {
    Alert.alert('Item Imported!', 'Your listing is now live on Swap It.',
      [{ text: 'View Listing', onPress: function() { navigation.navigate('Home'); } }]);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#0F172A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Import from URL</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
        {!scraped && (
          <>
            <Text style={styles.sectionTitle}>Paste a listing URL</Text>
            <Text style={styles.subtitle}>Import any listing from Facebook Marketplace, Craigslist, OfferUp, Mercari, or eBay. We auto-fill all the details.</Text>
            <View style={styles.inputRow}>
              <Ionicons name="link-outline" size={20} color="#94A3B8" />
              <TextInput style={styles.urlInput} placeholder='https://www.facebook.com/marketplace/item/...' placeholderTextColor='#94A3B8' value={url} onChangeText={setUrl} autoCapitalize='none' keyboardType='url' />
              {url.length > 0 && <TouchableOpacity onPress={() => setUrl('')}><Ionicons name="close-circle" size={18} color="#94A3B8" /></TouchableOpacity>}
            </View>
            <TouchableOpacity style={[styles.scrapeBtn, loading && styles.scrapeBtnLoading]} onPress={handleScrape} disabled={loading}>
              {loading
                ? <ActivityIndicator color="#fff" />
                : <><Ionicons name='download-outline' size={18} color='#fff' /><Text style={styles.scrapeBtnText}>Import Listing</Text></>
              }
            </TouchableOpacity>
            <Text style={styles.supportedTitle}>Supported Platforms</Text>
            <View style={styles.platformsList}>
              {SUPPORTED_PLATFORMS.map(function(p) {
                return (
                  <View key={p.name} style={styles.platformRow}>
                    <Ionicons name={p.icon} size={20} color={p.color} />
                    <Text style={styles.platformName}>{p.name}</Text>
                    <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                  </View>
                );
              })}
            </View>
          </>
        )}
        {scraped && edited && (
          <>
            <View style={styles.reviewHeader}>
              <Ionicons name='checkmark-circle' size={24} color='#10B981' />
              <Text style={styles.reviewTitle}>Details Imported!</Text>
            </View>
            <Text style={styles.reviewSubtitle}>Review and edit before publishing.</Text>
            <Image source={{ uri: edited.image_urls[0] }} style={styles.previewImage} />
            {[
              { label: 'Title', key: 'title' },
              { label: 'Description', key: 'description', multiline: true },
              { label: 'Price', key: 'price' },
              { label: 'Condition', key: 'condition' },
            ].map(function(field) {
              return (
                <View key={field.key} style={{ marginBottom: 14 }}>
                  <Text style={styles.fieldLabel}>{field.label}</Text>
                  <TextInput
                    style={[styles.fieldInput, field.multiline && { height: 80, textAlignVertical: 'top' }]}
                    value={String(edited[field.key] || '')}
                    onChangeText={function(text) { setEdited(prev => Object.assign({}, prev, { [field.key]: text })); }}
                    multiline={field.multiline}
                  />
                </View>
              );
            })}
            <TouchableOpacity style={styles.publishBtn} onPress={handlePublish}>
              <Ionicons name="rocket-outline" size={18} color="#fff" />
              <Text style={styles.publishBtnText}>Publish to Swap It</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.resetBtn} onPress={() => { setScraped(null); setEdited(null); setUrl(''); }}>
              <Text style={styles.resetBtnText}>Import Different URL</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#0F172A' },
  sectionTitle: { fontSize: 20, fontWeight: '800', color: '#0F172A', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#64748B', lineHeight: 21, marginBottom: 20 },
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, borderWidth: 1.5, borderColor: '#E2E8F0', paddingHorizontal: 14, paddingVertical: 12, gap: 10, marginBottom: 14 },
  urlInput: { flex: 1, fontSize: 14, color: '#0F172A' },
  scrapeBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: TEAL, borderRadius: 14, paddingVertical: 15, gap: 10, marginBottom: 28 },
  scrapeBtnLoading: { opacity: 0.7 },
  scrapeBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  supportedTitle: { fontSize: 14, fontWeight: '700', color: '#0F172A', marginBottom: 12 },
  platformsList: { gap: 10 },
  platformRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, padding: 14, gap: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  platformName: { flex: 1, fontSize: 14, fontWeight: '600', color: '#0F172A' },
  reviewHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 },
  reviewTitle: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  reviewSubtitle: { fontSize: 14, color: '#64748B', marginBottom: 16 },
  previewImage: { width: '100%', height: 200, borderRadius: 14, resizeMode: 'cover', marginBottom: 20 },
  fieldLabel: { fontSize: 13, fontWeight: '700', color: '#0F172A', marginBottom: 6 },
  fieldInput: { borderWidth: 1.5, borderColor: '#E2E8F0', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 15, color: '#0F172A', backgroundColor: '#fff' },
  publishBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: TEAL, borderRadius: 14, paddingVertical: 15, gap: 10, marginBottom: 12 },
  publishBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  resetBtn: { alignItems: 'center', paddingVertical: 12 },
  resetBtnText: { color: '#64748B', fontSize: 14, fontWeight: '600' },
});