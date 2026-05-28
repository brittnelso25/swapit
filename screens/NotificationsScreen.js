// NotificationsScreen.js - Notification Feed and Preferences
// Expo SDK 55

import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Switch, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TEAL = '#0D9488';
const CORAL = '#F97316';

const DEMO_NOTIFICATIONS = [
  { id: 'n1', type: 'new_match', title: 'New Match!', body: 'Jake M. is interested in your iPhone 14 Pro', is_read: false, created_at: '2 min ago', icon: 'heart', color: '#EF4444' },
  { id: 'n2', type: 'trade_proposal', title: 'Trade Proposal Received', body: 'Sarah K. wants to trade a Fender Guitar for your MacBook', is_read: false, created_at: '15 min ago', icon: 'swap-horizontal', color: TEAL },
  { id: 'n3', type: 'message', title: 'New Message', body: 'Marcus: "Is it still available? I can meet today"', is_read: false, created_at: '1 hr ago', icon: 'chatbubble', color: '#3B82F6' },
  { id: 'n4', type: 'price_drop', title: 'Price Drop!', body: 'MacBook Pro M2 you saved dropped from $1,500 to $1,400', is_read: true, created_at: '3 hrs ago', icon: 'trending-down', color: '#10B981' },
  { id: 'n5', type: 'item_nearby', title: 'New Item Nearby', body: 'PS5 Console listed 1.2 miles away - $400', is_read: true, created_at: '5 hrs ago', icon: 'location', color: CORAL },
  { id: 'n6', type: 'review_received', title: 'New Review', body: 'Jake M. left you a 5-star review! "Fast and honest trader"', is_read: true, created_at: 'Yesterday', icon: 'star', color: '#F59E0B' },
  { id: 'n7', type: 'trade_proposal', title: 'Proposal Accepted!', body: 'Priya S. accepted your trade proposal', is_read: true, created_at: '2 days ago', icon: 'checkmark-circle', color: '#10B981' },
];

const DEFAULT_PREFS = {
  new_matches: true,
  trade_proposals: true,
  messages: true,
  price_drops: true,
  nearby_items: true,
  reviews: true,
  favorites_sold: true,
  payment_updates: true,
  marketing_promos: false,
  email_notifications: true,
  sms_notifications: false,
};

const PREF_LABELS = [
  { key: 'new_matches', label: 'New Matches', icon: 'heart-outline' },
  { key: 'trade_proposals', label: 'Trade Proposals', icon: 'swap-horizontal-outline' },
  { key: 'messages', label: 'Messages', icon: 'chatbubble-outline' },
  { key: 'price_drops', label: 'Price Drops', icon: 'trending-down-outline' },
  { key: 'nearby_items', label: 'Nearby Items', icon: 'location-outline' },
  { key: 'reviews', label: 'Reviews', icon: 'star-outline' },
  { key: 'payment_updates', label: 'Payment Updates', icon: 'card-outline' },
  { key: 'marketing_promos', label: 'Promotions', icon: 'megaphone-outline' },
  { key: 'email_notifications', label: 'Email Notifications', icon: 'mail-outline' },
  { key: 'sms_notifications', label: 'SMS Notifications', icon: 'phone-portrait-outline' },
];

export default function NotificationsScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('feed');
  const [notifs, setNotifs] = useState(DEMO_NOTIFICATIONS);
  const [prefs, setPrefs] = useState(DEFAULT_PREFS);
  const unreadCount = notifs.filter(function(n) { return !n.is_read; }).length;

  const markAllRead = () => setNotifs(prev => prev.map(function(n) { return Object.assign({}, n, { is_read: true }); }));
  const markRead = (id) => setNotifs(prev => prev.map(function(n) { return n.id === id ? Object.assign({}, n, { is_read: true }) : n; }));
  const togglePref = (key) => setPrefs(prev => Object.assign({}, prev, { [key]: !prev[key] }));

  const renderNotif = function({ item: notif }) {
    return (
      <TouchableOpacity style={[styles.notifRow, !notif.is_read && styles.notifUnread]} onPress={() => markRead(notif.id)}>
        <View style={[styles.notifIcon, { backgroundColor: notif.color + '20' }]}>
          <Ionicons name={notif.icon} size={20} color={notif.color} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.notifTitle, !notif.is_read && styles.notifTitleUnread]}>{notif.title}</Text>
          <Text style={styles.notifBody} numberOfLines={2}>{notif.body}</Text>
          <Text style={styles.notifTime}>{notif.created_at}</Text>
        </View>
        {!notif.is_read && <View style={styles.unreadDot} />}
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#0F172A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        {unreadCount > 0 && activeTab === 'feed' && (
          <TouchableOpacity onPress={markAllRead}>
            <Text style={styles.markAllText}>Mark all read</Text>
          </TouchableOpacity>
        )}
        {activeTab !== 'feed' && <View style={{ width: 80 }} />}
      </View>

      <View style={styles.tabRow}>
        <TouchableOpacity style={[styles.tab, activeTab === 'feed' && styles.tabActive]} onPress={() => setActiveTab('feed')}>
          <Text style={[styles.tabText, activeTab === 'feed' && styles.tabTextActive]}>
            {unreadCount > 0 ? 'Activity (' + unreadCount + ')' : 'Activity'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, activeTab === 'prefs' && styles.tabActive]} onPress={() => setActiveTab('prefs')}>
          <Text style={[styles.tabText, activeTab === 'prefs' && styles.tabTextActive]}>Preferences</Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'feed' ? (
        <FlatList
          data={notifs}
          keyExtractor={function(n) { return n.id; }}
          renderItem={renderNotif}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      ) : (
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
          <Text style={styles.prefsSectionTitle}>Notification Types</Text>
          {PREF_LABELS.map(function(pref) {
            return (
              <View key={pref.key} style={styles.prefRow}>
                <Ionicons name={pref.icon} size={18} color="#64748B" style={{ marginRight: 12 }} />
                <Text style={styles.prefLabel}>{pref.label}</Text>
                <Switch
                  value={prefs[pref.key]}
                  onValueChange={() => togglePref(pref.key)}
                  trackColor={{ true: TEAL, false: '#E2E8F0' }}
                  thumbColor={'#fff'}
                />
              </View>
            );
          })}
          <Text style={[styles.prefsSectionTitle, { marginTop: 24 }]}>Quiet Hours</Text>
          <View style={styles.quietCard}>
            <Ionicons name="moon-outline" size={20} color={TEAL} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.quietTitle}>Quiet Hours</Text>
              <Text style={styles.quietDesc}>10:00 PM - 8:00 AM - no notifications</Text>
            </View>
            <TouchableOpacity><Text style={styles.editBtn}>Edit</Text></TouchableOpacity>
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#0F172A' },
  markAllText: { color: TEAL, fontSize: 13, fontWeight: '600' },
  tabRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#E2E8F0', backgroundColor: '#fff' },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  tabActive: { borderBottomWidth: 2, borderBottomColor: TEAL },
  tabText: { fontSize: 14, fontWeight: '600', color: '#94A3B8' },
  tabTextActive: { color: TEAL },
  notifRow: { flexDirection: 'row', alignItems: 'flex-start', padding: 16, backgroundColor: '#fff', gap: 12 },
  notifUnread: { backgroundColor: '#F0FDFA' },
  notifIcon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  notifTitle: { fontSize: 14, fontWeight: '600', color: '#475569', marginBottom: 2 },
  notifTitleUnread: { color: '#0F172A', fontWeight: '700' },
  notifBody: { fontSize: 13, color: '#64748B', lineHeight: 18, marginBottom: 4 },
  notifTime: { fontSize: 11, color: '#94A3B8' },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: TEAL, marginTop: 6 },
  separator: { height: 1, backgroundColor: '#F1F5F9' },
  prefsSectionTitle: { fontSize: 15, fontWeight: '700', color: '#0F172A', marginBottom: 12 },
  prefRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: '#E2E8F0' },
  prefLabel: { flex: 1, fontSize: 15, color: '#0F172A', fontWeight: '500' },
  quietCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#E2E8F0' },
  quietTitle: { fontSize: 15, fontWeight: '700', color: '#0F172A', marginBottom: 2 },
  quietDesc: { fontSize: 13, color: '#94A3B8' },
  editBtn: { color: TEAL, fontWeight: '600', fontSize: 14 },
});
