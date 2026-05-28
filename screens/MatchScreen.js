// MatchScreen.js - Match Celebration
// Expo SDK 55

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity, Dimensions, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');
const TEAL = '#0D9488';

export default function MatchScreen({ navigation, route }) {
  const matchedItem = (route.params && route.params.item) || {
    title: 'iPhone 14 Pro',
    image_urls: ['https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=300'],
    seller: { display_name: 'Jake M.' }
  };
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const titleAnim = useRef(new Animated.Value(0)).current;

  useEffect(function() {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: true }),
        Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      ]),
      Animated.spring(titleAnim, { toValue: 1, friction: 5, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <LinearGradient colors={['#0D9488', '#065F4E', '#0F172A']} style={styles.container}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <Animated.View style={{ transform: [{ scale: titleAnim }] }}>
          <Text style={styles.matchTitle}>Its a Match!</Text>
          <Text style={styles.matchSubtitle}>{'You and ' + matchedItem.seller.display_name + ' both like this item'}</Text>
        </Animated.View>
        <Animated.View style={[styles.itemCard, { transform: [{ scale: scaleAnim }] }]}>
          <Image source={{ uri: matchedItem.image_urls[0] }} style={styles.itemImage} />
          <View style={styles.itemInfoBox}><Text style={styles.itemTitle}>{matchedItem.title}</Text></View>
        </Animated.View>
        <View style={styles.actions}>
          <TouchableOpacity style={styles.messageBtn} onPress={() => navigation.navigate('Messages')}>
            <Ionicons name="chatbubble" size={20} color="#fff" />
            <Text style={styles.messageBtnText}>Send a Message</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.proposalBtn} onPress={() => navigation.navigate('TradeProposal', { item: matchedItem })}>
            <Ionicons name="swap-horizontal" size={20} color={TEAL} />
            <Text style={styles.proposalBtnText}>Make a Proposal</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.skipBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.skipBtnText}>Keep Swiping</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  content: { alignItems: 'center', width: '100%' },
  matchTitle: { fontSize: 42, fontWeight: '900', color: '#fff', textAlign: 'center', marginBottom: 8 },
  matchSubtitle: { fontSize: 16, color: 'rgba(255,255,255,0.8)', textAlign: 'center', marginBottom: 40 },
  itemCard: { backgroundColor: '#fff', borderRadius: 20, overflow: 'hidden', width: width - 80, marginBottom: 40, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 20, elevation: 10 },
  itemImage: { width: '100%', height: 220, resizeMode: 'cover' },
  itemInfoBox: { padding: 16 },
  itemTitle: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  actions: { width: '100%', gap: 12 },
  messageBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: TEAL, borderRadius: 14, paddingVertical: 16, gap: 10 },
  messageBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  proposalBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', borderRadius: 14, paddingVertical: 16, gap: 10 },
  proposalBtnText: { color: TEAL, fontSize: 16, fontWeight: '700' },
  skipBtn: { alignItems: 'center', paddingVertical: 14 },
  skipBtnText: { color: 'rgba(255,255,255,0.7)', fontSize: 15, fontWeight: '600' },
});
