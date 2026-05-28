// LeaderboardScreen.js - Rankings and XP
// Expo SDK 55

import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const TEAL = '#0D9488';
const CORAL = '#F97316';

const CATEGORIES = ['trades', 'reputation', 'listings', 'xp'];
const PERIODS = ['weekly', 'monthly', 'alltime'];

const DEMO_LEADERS = [
  { rank: 1, user: { display_name: 'TradeMaster99', profile_image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80', location_name: 'Austin, TX' }, value: 187, badge: 'Elite Swapper', isMe: false },
  { rank: 2, user: { display_name: 'SwapKing_LA', profile_image_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80', location_name: 'Los Angeles, CA' }, value: 142, badge: 'Master Trader', isMe: false },
  { rank: 3, user: { display_name: 'DealFinder_NYC', profile_image_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80', location_name: 'New York, NY' }, value: 128, badge: 'Pro Trader', isMe: false },
  { rank: 7, user: { display_name: 'Alex Chen (You)', profile_image_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80', location_name: 'Austin, TX' }, value: 23, badge: 'Pro Trader', isMe: true },
  { rank: 8, user: { display_name: 'TechSwapper22', profile_image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80', location_name: 'Seattle, WA' }, value: 21, badge: 'Trader', isMe: false },
];

const RANK_COLORS = { 1: '#F59E0B', 2: '#94A3B8', 3: '#CD7F32' };
const RANK_ICONS = { 1: 'trophy', 2: 'medal', 3: 'ribbon' };
const PERIOD_LABELS = { weekly: 'This Week', monthly: 'This Month', alltime: 'All Time' };
const CATEGORY_LABELS = { trades: 'Most Trades', reputation: 'Top Rated', listings: 'Most Listings', xp: 'Top XP' };

export default function LeaderboardScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [category, setCategory] = useState('trades');
  const [period, setPeriod] = useState('monthly');
  const myEntry = DEMO_LEADERS.find(function(l) { return l.isMe; });

  const renderItem = function({ item: leader }) {
    const isTop3 = leader.rank <= 3;
    const rankColor = RANK_COLORS[leader.rank] || '#64748B';
    return (
      <View style={[styles.row, leader.isMe && styles.rowMe]}>
        <View style={[styles.rankBadge, isTop3 && { backgroundColor: rankColor + '20' }]}>
          {isTop3
            ? <Ionicons name={RANK_ICONS[leader.rank]} size={20} color={rankColor} />
            : <Text style={[styles.rankText, { color: rankColor }]}>{leader.rank}</Text>
          }
        </View>
        <Image source={{ uri: leader.user.profile_image_url }} style={styles.avatar} />
        <View style={{ flex: 1 }}>
          <Text style={[styles.name, leader.isMe && styles.nameMe]}>{leader.user.display_name}</Text>
          <Text style={styles.location}>{leader.user.location_name}</Text>
        </View>
        <View style={styles.valueBox}>
          <Text style={[styles.valueText, isTop3 && { color: rankColor }]}>{leader.value}</Text>
          <Text style={styles.valueSub}>{category}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#0F172A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Leaderboard</Text>
        <View style={{ width: 24 }} />
      </View>
      <View style={styles.catRow}>
        {CATEGORIES.map(function(cat) {
          return (
            <TouchableOpacity key={cat} style={[styles.catTab, category === cat && styles.catTabActive]} onPress={() => setCategory(cat)}>
              <Text style={[styles.catText, category === cat && styles.catTextActive]}>{cat.toUpperCase()}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <View style={styles.periodRow}>
        {PERIODS.map(function(p) {
          return (
            <TouchableOpacity key={p} style={[styles.periodBtn, period === p && styles.periodBtnActive]} onPress={() => setPeriod(p)}>
              <Text style={[styles.periodText, period === p && styles.periodTextActive]}>{PERIOD_LABELS[p]}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      {myEntry && (
        <LinearGradient colors={[TEAL, '#0E7490']} style={styles.myRankBanner}>
          <Text style={styles.myRankLabel}>{'Your rank: #' + myEntry.rank}</Text>
          <Text style={styles.myRankValue}>{myEntry.value + ' ' + category}</Text>
          <Text style={styles.myRankBadge}>{myEntry.badge}</Text>
        </LinearGradient>
      )}
      <FlatList
        data={DEMO_LEADERS}
        keyExtractor={function(l) { return String(l.rank); }}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#0F172A' },
  catRow: { flexDirection: 'row', backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 8, gap: 8, borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  catTab: { flex: 1, paddingVertical: 6, alignItems: 'center', borderRadius: 8 },
  catTabActive: { backgroundColor: TEAL },
  catText: { fontSize: 10, fontWeight: '700', color: '#94A3B8', letterSpacing: 0.5 },
  catTextActive: { color: '#fff' },
  periodRow: { flexDirection: 'row', paddingHorizontal: 20, paddingVertical: 12, gap: 8 },
  periodBtn: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16, borderWidth: 1.5, borderColor: '#E2E8F0', backgroundColor: '#fff' },
  periodBtnActive: { backgroundColor: TEAL, borderColor: TEAL },
  periodText: { fontSize: 12, fontWeight: '600', color: '#64748B' },
  periodTextActive: { color: '#fff' },
  myRankBanner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 20, borderRadius: 14, padding: 14, marginBottom: 8 },
  myRankLabel: { fontSize: 16, fontWeight: '800', color: '#fff' },
  myRankValue: { fontSize: 13, color: 'rgba(255,255,255,0.85)' },
  myRankBadge: { fontSize: 11, color: 'rgba(255,255,255,0.8)', fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', padding: 14, paddingHorizontal: 20, backgroundColor: '#fff', gap: 12 },
  rowMe: { backgroundColor: '#F0FDFA' },
  rankBadge: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F1F5F9' },
  rankText: { fontSize: 15, fontWeight: '800' },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#E2E8F0' },
  name: { fontSize: 15, fontWeight: '700', color: '#0F172A', marginBottom: 2 },
  nameMe: { color: TEAL },
  location: { fontSize: 12, color: '#94A3B8' },
  valueBox: { alignItems: 'center' },
  valueText: { fontSize: 18, fontWeight: '900', color: '#0F172A' },
  valueSub: { fontSize: 10, color: '#94A3B8', textTransform: 'capitalize' },
  separator: { height: 1, backgroundColor: '#F1F5F9', marginLeft: 72 },
});