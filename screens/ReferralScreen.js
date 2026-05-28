// ReferralScreen.js - Referral Program
// Expo SDK 55

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Share, ScrollView, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Clipboard from 'expo-clipboard';

const TEAL = '#0D9488';
const CORAL = '#F97316';

const MY_CODE = 'SWAP-ALEX23';
const MY_LINK = 'https://swapit.app/join/SWAP-ALEX23';

const DEMO_REFERRALS = [
  { id: 'ref1', name: 'Jake M.', status: 'completed_trade', reward: 5.00, date: 'May 2026' },
  { id: 'ref2', name: 'Sarah K.', status: 'listed_item', reward: 0, date: 'May 2026' },
  { id: 'ref3', name: 'Marcus L.', status: 'signed_up', reward: 0, date: 'April 2026' },
];

const STATUS_STEPS = ['signed_up', 'listed_item', 'completed_trade', 'rewarded'];
const STATUS_LABELS = { signed_up: 'Signed Up', listed_item: 'Listed First Item', completed_trade: 'Completed Trade', rewarded: 'Rewarded' };
const STATUS_COLORS = { signed_up: '#F59E0B', listed_item: '#3B82F6', completed_trade: TEAL, rewarded: '#10B981' };

export default function ReferralScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [copied, setCopied] = useState(false);
  const totalEarned = DEMO_REFERRALS.filter(function(r) { return r.status === 'completed_trade' || r.status === 'rewarded'; }).reduce(function(sum, r) { return sum + r.reward; }, 0);

  const copyCode = async () => {
    await Clipboard.setStringAsync(MY_CODE);
    setCopied(true);
    setTimeout(function() { setCopied(false); }, 2000);
  };

  const shareLink = async () => {
    await Share.share({
      message: 'Join me on Swap It - the trading app where you can swap your stuff for things you actually want! Use my code ' + MY_CODE + ' for a special signup bonus. \n' + MY_LINK,
      url: MY_LINK,
    });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#0F172A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Refer Friends</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        {/* Hero */}
        <View style={styles.heroCard}>
          <Text style={styles.heroEmoji}>$5</Text>
          <Text style={styles.heroTitle}>Give $5, Get $5</Text>
          <Text style={styles.heroSubtitle}>When your friend completes their first trade, you both get $5 credit toward subscriptions.</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{DEMO_REFERRALS.length}</Text>
            <Text style={styles.statLbl}>Referred</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{DEMO_REFERRALS.filter(function(r) { return r.status === 'completed_trade'; }).length}</Text>
            <Text style={styles.statLbl}>Qualified</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statNum, { color: '#10B981' }]}>{'$' + totalEarned.toFixed(2)}</Text>
            <Text style={styles.statLbl}>Earned</Text>
          </View>
        </View>

        {/* Code */}
        <Text style={styles.sectionTitle}>Your Referral Code</Text>
        <View style={styles.codeBox}>
          <Text style={styles.codeText}>{MY_CODE}</Text>
          <TouchableOpacity style={[styles.copyBtn, copied && { backgroundColor: '#10B981' }]} onPress={copyCode}>
            <Ionicons name={copied ? 'checkmark' : 'copy-outline'} size={16} color="#fff" />
            <Text style={styles.copyBtnText}>{copied ? 'Copied!' : 'Copy'}</Text>
          </TouchableOpacity>
        </View>

        {/* Share */}
        <TouchableOpacity style={styles.shareBtn} onPress={shareLink}>
          <Ionicons name="share-social-outline" size={20} color="#fff" />
          <Text style={styles.shareBtnText}>Share Your Link</Text>
        </TouchableOpacity>

        {/* How it works */}
        <Text style={styles.sectionTitle}>How It Works</Text>
        <View style={styles.stepsList}>
          {[
            { num: '1', text: 'Share your code or link with friends' },
            { num: '2', text: 'Friend signs up using your code' },
            { num: '3', text: 'Friend lists their first item' },
            { num: '4', text: 'Friend completes their first trade' },
            { num: '5', text: 'You both get $5 credit instantly!' },
          ].map(function(step) {
            return (
              <View key={step.num} style={styles.stepRow}>
                <View style={styles.stepNum}><Text style={styles.stepNumText}>{step.num}</Text></View>
                <Text style={styles.stepText}>{step.text}</Text>
              </View>
            );
          })}
        </View>

        {/* Referral History */}
        <Text style={styles.sectionTitle}>Your Referrals</Text>
        {DEMO_REFERRALS.map(function(ref) {
          return (
            <View key={ref.id} style={styles.refRow}>
              <View style={styles.refAvatar}><Text style={styles.refAvatarText}>{ref.name.charAt(0)}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.refName}>{ref.name}</Text>
                <Text style={[styles.refStatus, { color: STATUS_COLORS[ref.status] }]}>{STATUS_LABELS[ref.status]}</Text>
              </View>
              {ref.reward > 0 && <Text style={styles.refReward}>{'$' + ref.reward + ' earned'}</Text>}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#0F172A' },
  heroCard: { backgroundColor: TEAL, borderRadius: 20, padding: 28, alignItems: 'center', marginBottom: 20 },
  heroEmoji: { fontSize: 48, fontWeight: '900', color: '#fff', marginBottom: 8 },
  heroTitle: { fontSize: 26, fontWeight: '800', color: '#fff', marginBottom: 8 },
  heroSubtitle: { fontSize: 14, color: 'rgba(255,255,255,0.85)', textAlign: 'center', lineHeight: 21 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  statBox: { flex: 1, backgroundColor: '#fff', borderRadius: 14, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0' },
  statNum: { fontSize: 24, fontWeight: '800', color: '#0F172A' },
  statLbl: { fontSize: 11, color: '#94A3B8', marginTop: 2 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A', marginBottom: 12, marginTop: 8 },
  codeBox: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#fff', borderRadius: 14, padding: 16, borderWidth: 2, borderColor: TEAL, marginBottom: 12, borderStyle: 'dashed' },
  codeText: { fontSize: 22, fontWeight: '900', color: TEAL, letterSpacing: 2 },
  copyBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: TEAL, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  copyBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  shareBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: CORAL, borderRadius: 14, paddingVertical: 14, gap: 10, marginBottom: 24 },
  shareBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  stepsList: { gap: 12, marginBottom: 24 },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  stepNum: { width: 28, height: 28, borderRadius: 14, backgroundColor: TEAL, alignItems: 'center', justifyContent: 'center' },
  stepNumText: { color: '#fff', fontWeight: '800', fontSize: 13 },
  stepText: { fontSize: 14, color: '#475569', flex: 1 },
  refRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, padding: 14, gap: 12, marginBottom: 8, borderWidth: 1, borderColor: '#E2E8F0' },
  refAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: TEAL, alignItems: 'center', justifyContent: 'center' },
  refAvatarText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  refName: { fontSize: 15, fontWeight: '700', color: '#0F172A', marginBottom: 2 },
  refStatus: { fontSize: 12, fontWeight: '600' },
  refReward: { fontSize: 13, fontWeight: '700', color: '#10B981' },
});
