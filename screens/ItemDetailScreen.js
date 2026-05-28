// ItemDetailScreen.js - Item Detail View
// Expo SDK 55

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, StyleSheet, Dimensions, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const TEAL = '#0D9488';
const CORAL = '#F97316';

const DEMO_ITEM = {
  id: '1', title: 'iPhone 14 Pro 256GB', price: 650, condition: 'Like New',
  description: 'Perfect condition iPhone 14 Pro in Space Black. 256GB storage. No scratches, always had a case. Battery health 98%. Includes original box, charger, and cable. Serious buyers only.',
  category: 'Electronics', location_name: 'Austin, TX', distance: 2.4,
  view_count: 143, favorite_count: 12, is_negotiable: true, is_trade_only: false,
  tags: ['apple', 'smartphone', 'unlocked'],
  image_urls: [
    'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=600',
    'https://images.unsplash.com/photo-1656502829274-a53042d49bc9?w=600',
  ],
  seller: {
    id: 'user_1', display_name: 'Jake Martinez', username: 'jake_trades',
    reputation_score: 4.9, total_trades: 47, is_verified: true,
    response_time_minutes: 15, verification_badge: 'trusted',
    profile_image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
  },
};

export default function ItemDetailScreen({ navigation, route }) {
  const itemData = (route.params && route.params.item) || DEMO_ITEM;
  const [isFavorited, setIsFavorited] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const insets = useSafeAreaInsets();

  const handleFavorite = () => {
    setIsFavorited(!isFavorited);
    Alert.alert(isFavorited ? 'Removed from saved' : 'Saved!', isFavorited ? '' : 'You will get notified if the price drops.');
  };

  const renderStars = (score) => {
    const full = Math.floor(score);
    return Array(5).fill(0).map(function(_, i) {
      return <Ionicons key={i} name={i < full ? 'star' : 'star-outline'} size={14} color="#F59E0B" />;
    });
  };

  const badgeColor = { trusted: '#3B82F6', superhost: '#0D9488', basic: '#6B7280' };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header Overlay */}
      <View style={styles.headerOverlay}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconBtn} onPress={handleFavorite}>
            <Ionicons name={isFavorited ? 'heart' : 'heart-outline'} size={22} color={isFavorited ? '#EF4444' : '#fff'} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="share-outline" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        {/* Photo Gallery */}
        <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}
          onScroll={(e) => setCurrentImage(Math.round(e.nativeEvent.contentOffset.x / width))}
          scrollEventThrottle={16}>
          {itemData.image_urls.map(function(uri, i) {
            return <Image key={i} source={{ uri: uri }} style={{ width: width, height: 340, resizeMode: 'cover' }} />;
          })}
        </ScrollView>
        {/* Image Dots */}
        {itemData.image_urls.length > 1 && (
          <View style={styles.imageDots}>
            {itemData.image_urls.map(function(_, i) {
              return <View key={i} style={[styles.dot, i === currentImage && styles.dotActive]} />;
            })}
          </View>
        )}

        <View style={styles.content}>
          {/* Price and Title */}
          <View style={styles.priceRow}>
            {itemData.price
              ? <Text style={styles.price}>{'$' + itemData.price}</Text>
              : <Text style={styles.tradeOnly}>TRADE ONLY</Text>
            }
            {itemData.is_negotiable && <Text style={styles.negotiable}>Negotiable</Text>}
          </View>
          <Text style={styles.title}>{itemData.title}</Text>

          {/* Meta Row */}
          <View style={styles.metaRow}>
            <View style={styles.badge}><Text style={styles.badgeText}>{itemData.condition}</Text></View>
            <View style={styles.badge}><Text style={styles.badgeText}>{itemData.category}</Text></View>
            <Ionicons name="location-outline" size={14} color="#94A3B8" />
            <Text style={styles.metaText}>{itemData.distance + ' mi  |  ' + itemData.view_count + ' views'}</Text>
          </View>

          {/* Description */}
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{itemData.description}</Text>

          {/* Tags */}
          {itemData.tags && itemData.tags.length > 0 && (
            <View style={styles.tagsRow}>
              {itemData.tags.map(function(tag) {
                return <View key={tag} style={styles.tag}><Text style={styles.tagText}>{'#' + tag}</Text></View>;
              })}
            </View>
          )}

          {/* Seller Card */}
          <Text style={styles.sectionTitle}>About the Seller</Text>
          <TouchableOpacity style={styles.sellerCard} onPress={() => navigation.navigate('Profile', { userId: itemData.seller.id })}>
            <Image source={{ uri: itemData.seller.profile_image_url }} style={styles.avatar} />
            <View style={{ flex: 1 }}>
              <View style={styles.sellerNameRow}>
                <Text style={styles.sellerName}>{itemData.seller.display_name}</Text>
                {itemData.seller.is_verified && <Ionicons name="checkmark-circle" size={16} color={badgeColor[itemData.seller.verification_badge] || TEAL} />}
              </View>
              <View style={styles.starsRow}>{renderStars(itemData.seller.reputation_score)}
                <Text style={styles.ratingText}>{itemData.seller.reputation_score + ' (' + itemData.seller.total_trades + ' trades)'}</Text>
              </View>
              <Text style={styles.responseTime}>{'Usually responds in ' + itemData.seller.response_time_minutes + ' min'}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Action Bar */}
      <View style={[styles.actionBar, { paddingBottom: insets.bottom + 12 }]}>
        <TouchableOpacity style={styles.tradeBtn} onPress={() => navigation.navigate('TradeProposal', { item: itemData, mode: 'trade' })}>
          <Ionicons name="swap-horizontal-outline" size={18} color={TEAL} />
          <Text style={styles.tradeBtnText}>Offer Trade</Text>
        </TouchableOpacity>
        {!itemData.is_trade_only && (
          <TouchableOpacity style={styles.buyBtn} onPress={() => navigation.navigate('TradeProposal', { item: itemData, mode: 'purchase' })}>
            <Ionicons name="cart-outline" size={18} color="#fff" />
            <Text style={styles.buyBtnText}>{'Buy for $' + itemData.price}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  headerOverlay: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingTop: 52 },
  backBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center' },
  headerRight: { flexDirection: 'row', gap: 8 },
  iconBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center' },
  imageDots: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 10 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#CBD5E1' },
  dotActive: { backgroundColor: TEAL, width: 18 },
  content: { padding: 20 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 4 },
  price: { fontSize: 32, fontWeight: '900', color: CORAL },
  tradeOnly: { fontSize: 18, fontWeight: '800', color: TEAL },
  negotiable: { fontSize: 12, color: '#10B981', fontWeight: '600', backgroundColor: '#D1FAE5', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  title: { fontSize: 22, fontWeight: '800', color: '#0F172A', marginBottom: 12 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 20 },
  badge: { backgroundColor: '#F1F5F9', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeText: { fontSize: 12, fontWeight: '600', color: '#475569' },
  metaText: { fontSize: 13, color: '#94A3B8' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A', marginBottom: 10, marginTop: 16 },
  description: { fontSize: 15, color: '#475569', lineHeight: 24 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  tag: { backgroundColor: '#EFF6FF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  tagText: { fontSize: 12, color: '#3B82F6', fontWeight: '600' },
  sellerCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 16, padding: 16, gap: 14, borderWidth: 1, borderColor: '#E2E8F0', marginTop: 4 },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#E2E8F0' },
  sellerNameRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  sellerName: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  starsRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 },
  ratingText: { fontSize: 12, color: '#64748B' },
  responseTime: { fontSize: 12, color: '#94A3B8' },
  actionBar: { flexDirection: 'row', gap: 12, padding: 16, paddingTop: 12, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#E2E8F0' },
  tradeBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: TEAL, borderRadius: 12, paddingVertical: 14, gap: 8 },
  tradeBtnText: { color: TEAL, fontSize: 15, fontWeight: '700' },
  buyBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: CORAL, borderRadius: 12, paddingVertical: 14, gap: 8 },
  buyBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
