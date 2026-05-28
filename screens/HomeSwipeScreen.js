// HomeSwipeScreen.js - Tinder-style Swipe Cards
// Expo SDK 55 / React Native 0.76

import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, PanResponder, Animated, Dimensions,
  TouchableOpacity, Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const SWIPE_THRESHOLD = 120;
const TEAL = '#0D9488';
const CORAL = '#F97316';
const DANGER = '#EF4444';
const SUCCESS = '#10B981';
const CARD_HEIGHT = SCREEN_HEIGHT * 0.60;

const DEMO_ITEMS = [
  { id: '1', title: 'iPhone 14 Pro', price: 650, condition: 'Like New', distance: 2.4,
    image_urls: ['https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400'],
    seller: { display_name: 'Jake M.', reputation_score: 4.9, is_verified: true } },
  { id: '2', title: 'Vintage Fender Guitar', price: null, condition: 'Good', distance: 5.1,
    image_urls: ['https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400'],
    seller: { display_name: 'Sarah K.', reputation_score: 4.7, is_verified: true } },
  { id: '3', title: 'Nike Air Jordan 1', price: 180, condition: 'Good', distance: 1.2,
    image_urls: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'],
    seller: { display_name: 'Marcus L.', reputation_score: 4.5, is_verified: false } },
  { id: '4', title: 'MacBook Pro M2', price: 1400, condition: 'Like New', distance: 8.3,
    image_urls: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca4?w=400'],
    seller: { display_name: 'Priya S.', reputation_score: 5.0, is_verified: true } },
  { id: '5', title: 'IKEA Standing Desk', price: 120, condition: 'Good', distance: 3.7,
    image_urls: ['https://images.unsplash.com/photo-1593642532400-2682810df593?w=400'],
    seller: { display_name: 'Tom B.', reputation_score: 4.3, is_verified: false } },
];

function SwipeCard({ cardData, onSwipeLeft, onSwipeRight, isTop, navigation }) {
  const position = useRef(new Animated.ValueXY()).current;
  const rotate = position.x.interpolate({
    inputRange: [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
    outputRange: ['-15deg', '0deg', '15deg'],
    extrapolate: 'clamp',
  });
  const likeOpacity = position.x.interpolate({ inputRange: [0, SCREEN_WIDTH / 4], outputRange: [0, 1], extrapolate: 'clamp' });
  const nopeOpacity = position.x.interpolate({ inputRange: [-SCREEN_WIDTH / 4, 0], outputRange: [1, 0], extrapolate: 'clamp' });

  const panResponder = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 5,
    onPanResponderMove: (_, g) => position.setValue({ x: g.dx, y: g.dy }),
    onPanResponderRelease: (_, g) => {
      if (g.dx > SWIPE_THRESHOLD || g.vx > 0.3) {
        Animated.spring(position, { toValue: { x: SCREEN_WIDTH + 100, y: g.dy }, useNativeDriver: false })
          .start(() => { position.setValue({ x: 0, y: 0 }); onSwipeRight(cardData); });
      } else if (g.dx < -SWIPE_THRESHOLD || g.vx < -0.3) {
        Animated.spring(position, { toValue: { x: -SCREEN_WIDTH - 100, y: g.dy }, useNativeDriver: false })
          .start(() => { position.setValue({ x: 0, y: 0 }); onSwipeLeft(cardData); });
      } else {
        Animated.spring(position, { toValue: { x: 0, y: 0 }, friction: 5, useNativeDriver: false }).start();
      }
    },
  })).current;

  const cardStyle = isTop
    ? { transform: [{ translateX: position.x }, { translateY: position.y }, { rotate }] }
    : { transform: [{ scale: 0.95 }], top: 10 };

  return (
    <Animated.View style={[styles.card, cardStyle]} {...(isTop ? panResponder.panHandlers : {})}>
      <TouchableOpacity activeOpacity={0.95} onPress={() => navigation.navigate('ItemDetail', { item: cardData })}>
        <Image source={{ uri: cardData.image_urls[0] }} style={styles.cardImage} />
        {isTop && (
          <>
            <Animated.View style={[styles.likeLabel, { opacity: likeOpacity }]}>
              <Text style={styles.likeLabelText}>LIKE</Text>
            </Animated.View>
            <Animated.View style={[styles.nopeLabel, { opacity: nopeOpacity }]}>
              <Text style={styles.nopeLabelText}>PASS</Text>
            </Animated.View>
          </>
        )}
        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.85)']} style={styles.cardGradient}>
          <Text style={styles.cardTitle} numberOfLines={1}>{cardData.title}</Text>
          {cardData.price
            ? <Text style={styles.cardPrice}>{'$' + cardData.price}</Text>
            : <Text style={styles.tradeOnly}>TRADE ONLY</Text>
          }
          <Text style={styles.cardMeta}>{cardData.condition + '  |  ' + cardData.distance + ' mi away'}</Text>
          <Text style={styles.sellerName}>{cardData.seller.display_name + '  ' + cardData.seller.reputation_score + '/5'}</Text>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function HomeSwipeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [items, setItems] = useState(DEMO_ITEMS);
  const [radius, setRadius] = useState(25);

  const handleSwipeRight = (swiped) => setItems(prev => prev.filter(x => x.id !== swiped.id));
  const handleSwipeLeft = (swiped) => setItems(prev => prev.filter(x => x.id !== swiped.id));
  const handleSuperLike = () => items.length > 0 && setItems(prev => prev.slice(1));

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Swap It</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Notifications')}>
          <Ionicons name="notifications-outline" size={24} color={TEAL} />
        </TouchableOpacity>
      </View>
      <View style={styles.radiusRow}>
        <Ionicons name="location-outline" size={16} color={TEAL} />
        <Text style={styles.radiusLabel}>{'Within ' + radius + ' miles'}</Text>
        {[10, 25, 50, 100].map(r => (
          <TouchableOpacity key={r} style={[styles.radiusBtn, radius === r && styles.radiusBtnActive]} onPress={() => setRadius(r)}>
            <Text style={[styles.radiusBtnText, radius === r && styles.radiusBtnTextActive]}>{r}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.cardStack}>
        {items.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>You have seen everything nearby!</Text>
            <TouchableOpacity style={styles.refreshBtn} onPress={() => setItems(DEMO_ITEMS)}>
              <Text style={styles.refreshBtnText}>Refresh</Text>
            </TouchableOpacity>
          </View>
        ) : (
          [...items].reverse().map((cardData, index) => (
            <SwipeCard key={cardData.id} cardData={cardData} isTop={index === items.length - 1}
              onSwipeLeft={handleSwipeLeft} onSwipeRight={handleSwipeRight} navigation={navigation} />
          ))
        )}
      </View>
      {items.length > 0 && (
        <View style={styles.actionRow}>
          <TouchableOpacity style={[styles.actionBtn, { borderColor: DANGER }]} onPress={() => handleSwipeLeft(items[0])}>
            <Ionicons name="close" size={28} color={DANGER} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, { borderColor: '#3B82F6' }]} onPress={handleSuperLike}>
            <Ionicons name="star" size={22} color="#3B82F6" />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, { borderColor: SUCCESS, width: 68, height: 68, borderRadius: 34 }]} onPress={() => handleSwipeRight(items[0])}>
            <Ionicons name="heart" size={28} color={SUCCESS} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 12 },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#0F172A' },
  radiusRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 8, gap: 8, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  radiusLabel: { flex: 1, fontSize: 13, color: '#475569', fontWeight: '600' },
  radiusBtn: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, borderWidth: 1.5, borderColor: '#E2E8F0' },
  radiusBtnActive: { backgroundColor: TEAL, borderColor: TEAL },
  radiusBtnText: { fontSize: 12, fontWeight: '600', color: '#64748B' },
  radiusBtnTextActive: { color: '#fff' },
  cardStack: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: { position: 'absolute', width: SCREEN_WIDTH - 32, height: CARD_HEIGHT, borderRadius: 20, overflow: 'hidden', backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 20, elevation: 8 },
  cardImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  cardGradient: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, paddingTop: 60 },
  cardTitle: { fontSize: 22, fontWeight: '800', color: '#fff', marginBottom: 4 },
  cardPrice: { fontSize: 20, fontWeight: '800', color: CORAL, marginBottom: 4 },
  tradeOnly: { fontSize: 13, fontWeight: '800', color: '#FDE047', marginBottom: 4 },
  cardMeta: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginBottom: 4 },
  sellerName: { fontSize: 13, color: 'rgba(255,255,255,0.85)' },
  likeLabel: { position: 'absolute', top: 40, left: 20, backgroundColor: SUCCESS, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  likeLabelText: { color: '#fff', fontSize: 22, fontWeight: '800' },
  nopeLabel: { position: 'absolute', top: 40, right: 20, backgroundColor: DANGER, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  nopeLabelText: { color: '#fff', fontSize: 22, fontWeight: '800' },
  actionRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 20, paddingBottom: 24, paddingTop: 8 },
  actionBtn: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', borderWidth: 2, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
  emptyState: { alignItems: 'center', gap: 16 },
  emptyTitle: { fontSize: 22, fontWeight: '800', color: '#0F172A' },
  refreshBtn: { backgroundColor: TEAL, paddingHorizontal: 32, paddingVertical: 14, borderRadius: 12 },
  refreshBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
