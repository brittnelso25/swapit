// ExploreScreen.js - Search and Browse
// Expo SDK 55

import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TEAL = '#0D9488';
const CORAL = '#F97316';

const CATEGORIES = [
  { id: 'electronics', name: 'Electronics', icon: 'phone-portrait-outline' },
  { id: 'clothing', name: 'Clothing', icon: 'shirt-outline' },
  { id: 'furniture', name: 'Furniture', icon: 'bed-outline' },
  { id: 'sports', name: 'Sports', icon: 'football-outline' },
  { id: 'books', name: 'Books', icon: 'book-outline' },
  { id: 'music', name: 'Music', icon: 'musical-notes-outline' },
  { id: 'games', name: 'Games', icon: 'game-controller-outline' },
  { id: 'art', name: 'Art', icon: 'color-palette-outline' },
  { id: 'tools', name: 'Tools', icon: 'construct-outline' },
  { id: 'jewelry', name: 'Jewelry', icon: 'diamond-outline' },
  { id: 'automotive', name: 'Automotive', icon: 'car-outline' },
  { id: 'other', name: 'Other', icon: 'apps-outline' },
];

const TRENDING = ['iPhone 15', 'Jordan 1', 'PlayStation 5', 'MacBook', 'Vintage Guitar', 'LEGO Sets'];

const DEMO_RESULTS = [
  { id: '1', title: 'iPhone 14 Pro', price: 650, image_urls: ['https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=200'], condition: 'Like New', distance: 2.4 },
  { id: '2', title: 'Nike Air Max', price: 95, image_urls: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200'], condition: 'Good', distance: 1.1 },
  { id: '3', title: 'Gaming Chair', price: 180, image_urls: ['https://images.unsplash.com/photo-1511412436242-6a4cb48e8ec7?w=200'], condition: 'Good', distance: 4.5 },
  { id: '4', title: 'Canon DSLR Kit', price: null, image_urls: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=200'], condition: 'Like New', distance: 7.2 },
];

export default function ExploreScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const results = DEMO_RESULTS;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={20} color="#94A3B8" />
          <TextInput style={styles.searchInput} placeholder="Search items near you..." placeholderTextColor="#94A3B8" value={search} onChangeText={setSearch} />
          {search.length > 0 && <TouchableOpacity onPress={() => setSearch('')}><Ionicons name="close-circle" size={18} color="#94A3B8" /></TouchableOpacity>}
        </View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        {!search && !selectedCategory && (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Trending Searches</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {TRENDING.map(function(t) { return (<TouchableOpacity key={t} style={styles.chip} onPress={() => setSearch(t)}><Text style={styles.chipText}>{t}</Text></TouchableOpacity>); })}
              </ScrollView>
            </View>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Browse Categories</Text>
              <View style={styles.categoryGrid}>
                {CATEGORIES.map(function(cat) {
                  return (
                    <TouchableOpacity key={cat.id} style={styles.categoryCard} onPress={() => setSelectedCategory(cat)}>
                      <Ionicons name={cat.icon} size={28} color={TEAL} />
                      <Text style={styles.categoryName}>{cat.name}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </>
        )}
        {(search.length > 0 || selectedCategory) && (
          <View style={styles.section}>
            <View style={styles.resultsHeader}>
              <Text style={styles.sectionTitle}>{results.length + ' items found'}</Text>
              {selectedCategory && <TouchableOpacity onPress={() => setSelectedCategory(null)}><Text style={styles.clearBtn}>Clear</Text></TouchableOpacity>}
            </View>
            <View style={styles.resultsGrid}>
              {results.map(function(res) {
                return (
                  <TouchableOpacity key={res.id} style={styles.itemCard} onPress={() => navigation.navigate('ItemDetail', { item: res })}>
                    <Image source={{ uri: res.image_urls[0] }} style={styles.itemImage} />
                    <View style={styles.itemInfo}>
                      <Text style={styles.itemTitle} numberOfLines={2}>{res.title}</Text>
                      <Text style={styles.itemCondition}>{res.condition}</Text>
                      <View style={styles.itemFooter}>
                        {res.price ? <Text style={styles.itemPrice}>{'$' + res.price}</Text> : <Text style={styles.tradeText}>Trade Only</Text>}
                        <Text style={styles.itemDistance}>{res.distance + ' mi'}</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  searchContainer: { padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F1F5F9', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10, gap: 10 },
  searchInput: { flex: 1, fontSize: 16, color: '#0F172A' },
  section: { padding: 16 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#0F172A', marginBottom: 12 },
  chip: { backgroundColor: '#fff', borderWidth: 1.5, borderColor: '#E2E8F0', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 7, marginRight: 8 },
  chipText: { fontSize: 13, fontWeight: '600', color: '#475569' },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  categoryCard: { width: '30%', backgroundColor: '#fff', borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 1.5, borderColor: '#E2E8F0', gap: 6 },
  categoryName: { fontSize: 11, fontWeight: '600', color: '#475569', textAlign: 'center' },
  resultsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  clearBtn: { color: TEAL, fontWeight: '600', fontSize: 14 },
  resultsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  itemCard: { width: '47%', backgroundColor: '#fff', borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#E2E8F0' },
  itemImage: { width: '100%', height: 130, resizeMode: 'cover' },
  itemInfo: { padding: 10 },
  itemTitle: { fontSize: 13, fontWeight: '700', color: '#0F172A', marginBottom: 2 },
  itemCondition: { fontSize: 11, color: '#94A3B8', marginBottom: 6 },
  itemFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemPrice: { fontSize: 14, fontWeight: '800', color: CORAL },
  tradeText: { fontSize: 11, fontWeight: '700', color: TEAL },
  itemDistance: { fontSize: 11, color: '#94A3B8' },
});
