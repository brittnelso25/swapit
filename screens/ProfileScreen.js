// ProfileScreen.js - User Profile
// Expo SDK 55

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, StyleSheet, FlatList, Dimensions, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';

const { width } = Dimensions.get('window');
const TEAL = '#0D9488';
const CORAL = '#F97316';

const DEMO_USER = {
  id: 'user_me', display_name: 'Alex Chen', username: 'alex_trades',
  bio: 'Tech enthusiast. Trading electronics, sneakers, and vintage finds. Always fair, always fast.',
  reputation_score: 4.8, total_trades: 23, response_time_minutes: 12,
  is_verified: true, verification_badge: 'trusted', location_name: 'Austin, TX',
  profile_image_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
  level: { name: 'Pro Trader', xp: 2450, xp_next: 3000 },
};

const DEMO_LISTINGS = [
  { id: 'l1', title: 'PS5 Bundle', price: 450, image_urls: ['https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=200'], status: 'active', view_count: 89 },
  { id: 'l2', title: 'Sony WH-1000XM5', price: 230, image_urls: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200'], status: 'active', view_count: 45 },
  { id: 'l3', title: 'Nike Dunk Low', price: 140, image_urls: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200'], status: 'traded', view_count: 112 },
  { id: 'l4', title: 'Mechanical Keyboard', price: 95, image_urls: ['https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=200'], status: 'active', view_count: 67 },
];

const DEMO_REVIEWS = [
  { id: 'r1', reviewer_name: 'Jake M.', rating: 5, comment: 'Super fast response, item exactly as described. 10/10', created_at: 'May 2026' },
  { id: 'r2', reviewer_name: 'Sarah K.', rating: 5, comment: 'Great trader! Met up quickly and was very friendly.', created_at: 'April 2026' },
  { id: 'r3', reviewer_name: 'Marcus L.', rating: 4, comment: 'Good condition, honest seller.', created_at: 'March 2026' },
];

export default function ProfileScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('listings');
  const [user, setUser] = useState(DEMO_USER);
  const isOwnProfile = !route.params || !route.params.userId || route.params.userId === 'user_me';

  const handleEditAvatar = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') return;
    const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.9, allowsEditing: true, aspect: [1, 1] });
    if (!result.canceled) Alert.alert('Profile photo updated!');
  };

  const badgeColor = { trusted: '#3B82F6', superhost: TEAL, basic: '#6B7280' };
  const xpPct = (user.level.xp / user.level.xp_next) * 100;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Cover / Header */}
        <View style={styles.coverArea}>
          {isOwnProfile && (
            <TouchableOpacity style={styles.settingsBtn} onPress={() => navigation.navigate('Subscription')}>
              <Ionicons name="settings-outline" size={22} color="#fff" />
            </TouchableOpacity>
          )}
        </View>

        {/* Avatar */}
        <View style={styles.avatarArea}>
          <View style={styles.avatarWrapper}>
            <Image source={{ uri: user.profile_image_url }} style={styles.avatar} />
            {isOwnProfile && (
              <TouchableOpacity style={styles.editAvatarBtn} onPress={handleEditAvatar}>
                <Ionicons name="camera" size={14} color="#fff" />
              </TouchableOpacity>
            )}
          </View>
          {!isOwnProfile && (
            <TouchableOpacity style={styles.followBtn}>
              <Text style={styles.followBtnText}>Follow</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* User Info */}
        <View style={styles.infoArea}>
          <View style={styles.nameRow}>
            <Text style={styles.displayName}>{user.display_name}</Text>
            {user.is_verified && <Ionicons name="checkmark-circle" size={20} color={badgeColor[user.verification_badge] || TEAL} />}
          </View>
          <Text style={styles.username}>{'@' + user.username}</Text>
          {user.bio && <Text style={styles.bio}>{user.bio}</Text>}
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color="#94A3B8" />
            <Text style={styles.locationText}>{user.location_name}</Text>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{user.total_trades}</Text>
              <Text style={styles.statLabel}>Trades</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{user.reputation_score}</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{user.response_time_minutes + 'm'}</Text>
              <Text style={styles.statLabel}>Response</Text>
            </View>
          </View>

          {/* Level Bar */}
          <View style={styles.levelRow}>
            <Text style={styles.levelName}>{user.level.name}</Text>
            <Text style={styles.levelXp}>{user.level.xp + '/' + user.level.xp_next + ' XP'}</Text>
          </View>
          <View style={styles.xpBarBg}>
            <View style={[styles.xpBar, { width: xpPct + '%' }]} />
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabRow}>
          {['listings', 'reviews'].map(function(tab) {
            return (
              <TouchableOpacity key={tab} style={[styles.tab, activeTab === tab && styles.tabActive]} onPress={() => setActiveTab(tab)}>
                <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                  {tab === 'listings' ? 'Listings' : 'Reviews'}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {activeTab === 'listings' && (
          <View style={styles.grid}>
            {DEMO_LISTINGS.map(function(listing) {
              return (
                <TouchableOpacity key={listing.id} style={styles.gridItem}
                  onPress={() => navigation.navigate('ItemDetail', { item: listing })}>
                  <Image source={{ uri: listing.image_urls[0] }} style={styles.gridImage} />
                  {listing.status !== 'active' && (
                    <View style={styles.soldOverlay}><Text style={styles.soldText}>{listing.status.toUpperCase()}</Text></View>
                  )}
                  <View style={styles.gridInfo}>
                    <Text style={styles.gridTitle} numberOfLines={1}>{listing.title}</Text>
                    <Text style={styles.gridPrice}>{'$' + listing.price}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {activeTab === 'reviews' && (
          <View style={{ padding: 16 }}>
            {DEMO_REVIEWS.map(function(review) {
              return (
                <View key={review.id} style={styles.reviewCard}>
                  <View style={styles.reviewHeader}>
                    <Text style={styles.reviewerName}>{review.reviewer_name}</Text>
                    <View style={styles.starsRow}>
                      {Array(5).fill(0).map(function(_, i) {
                        return <Ionicons key={i} name={i < review.rating ? 'star' : 'star-outline'} size={13} color="#F59E0B" />;
                      })}
                    </View>
                    <Text style={styles.reviewDate}>{review.created_at}</Text>
                  </View>
                  <Text style={styles.reviewComment}>{review.comment}</Text>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  coverArea: { height: 140, backgroundColor: TEAL, justifyContent: 'flex-end', alignItems: 'flex-end', padding: 16 },
  settingsBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  avatarArea: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', paddingHorizontal: 20, marginTop: -40 },
  avatarWrapper: { position: 'relative' },
  avatar: { width: 88, height: 88, borderRadius: 44, borderWidth: 3, borderColor: '#fff', backgroundColor: '#E2E8F0' },
  editAvatarBtn: { position: 'absolute', bottom: 0, right: 0, width: 26, height: 26, borderRadius: 13, backgroundColor: TEAL, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#fff' },
  followBtn: { backgroundColor: TEAL, paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20, marginBottom: 4 },
  followBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  infoArea: { padding: 20, paddingTop: 12 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 2 },
  displayName: { fontSize: 22, fontWeight: '800', color: '#0F172A' },
  username: { fontSize: 14, color: '#94A3B8', marginBottom: 8 },
  bio: { fontSize: 14, color: '#475569', lineHeight: 21, marginBottom: 8 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 16 },
  locationText: { fontSize: 13, color: '#94A3B8' },
  statsRow: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 14, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: '#E2E8F0' },
  statItem: { flex: 1, alignItems: 'center' },
  statNumber: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  statLabel: { fontSize: 11, color: '#94A3B8', marginTop: 2 },
  statDivider: { width: 1, backgroundColor: '#E2E8F0' },
  levelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  levelName: { fontSize: 13, fontWeight: '700', color: TEAL },
  levelXp: { fontSize: 12, color: '#94A3B8' },
  xpBarBg: { height: 6, backgroundColor: '#E2E8F0', borderRadius: 3, overflow: 'hidden' },
  xpBar: { height: 6, backgroundColor: TEAL, borderRadius: 3 },
  tabRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#E2E8F0', backgroundColor: '#fff' },
  tab: { flex: 1, paddingVertical: 14, alignItems: 'center' },
  tabActive: { borderBottomWidth: 2, borderBottomColor: TEAL },
  tabText: { fontSize: 14, fontWeight: '600', color: '#94A3B8' },
  tabTextActive: { color: TEAL },
  grid: { flexDirection: 'row', flexWrap: 'wrap', padding: 10, gap: 10 },
  gridItem: { width: (width - 32) / 2, backgroundColor: '#fff', borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#E2E8F0' },
  gridImage: { width: '100%', height: 130, resizeMode: 'cover' },
  soldOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 130 - 30, justifyContent: 'flex-end', paddingBottom: 4, alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.4)' },
  soldText: { color: '#fff', fontSize: 12, fontWeight: '800' },
  gridInfo: { padding: 10 },
  gridTitle: { fontSize: 13, fontWeight: '700', color: '#0F172A', marginBottom: 2 },
  gridPrice: { fontSize: 14, fontWeight: '800', color: CORAL },
  reviewCard: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#E2E8F0' },
  reviewHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  reviewerName: { fontSize: 14, fontWeight: '700', color: '#0F172A' },
  starsRow: { flexDirection: 'row', gap: 2 },
  reviewDate: { fontSize: 11, color: '#94A3B8', marginLeft: 'auto' },
  reviewComment: { fontSize: 14, color: '#475569', lineHeight: 21 },
});
