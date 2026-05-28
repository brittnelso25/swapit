// OnboardingScreen.js - Swap It Onboarding
// Expo SDK 55 / React Native 0.76

import React, { useState, useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Dimensions,
  FlatList, Animated, Image
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';

const { width, height } = Dimensions.get('window');
const TEAL = '#0D9488';
const CORAL = '#F97316';

const SLIDES = [
  {
    id: '1',
    title: 'Swipe to Discover',
    subtitle: 'Browse thousands of items near you. Swipe right on what you love, left to pass.',
    icon: 'layers',
    color: '#0D9488',
    bg: ['#0D9488', '#065F4E'],
  },
  {
    id: '2',
    title: 'Trade or Buy',
    subtitle: 'Got something to swap? Offer your items in trade, or make a cash offer.',
    icon: 'swap-horizontal',
    color: '#F97316',
    bg: ['#F97316', '#C2410C'],
  },
  {
    id: '3',
    title: 'Build Your Rep',
    subtitle: 'Complete trades, earn 5-star reviews, and climb the leaderboard.',
    icon: 'star',
    color: '#8B5CF6',
    bg: ['#8B5CF6', '#5B21B6'],
  },
  {
    id: '4',
    title: 'Items Near You',
    subtitle: 'We use your location to show items within your chosen radius. Change it anytime.',
    icon: 'location',
    color: '#10B981',
    bg: ['#10B981', '#047857'],
  },
];

export default function OnboardingScreen({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const requestLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    return status === 'granted';
  };

  const handleNext = async () => {
    if (currentIndex === SLIDES.length - 1) {
      await requestLocation();
      navigation.replace('MainTabs');
      return;
    }
    const nextIndex = currentIndex + 1;
    flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    setCurrentIndex(nextIndex);
  };

  const handleSkip = () => navigation.replace('MainTabs');

  const renderSlide = ({ item }) => (
    <LinearGradient colors={item.bg} style={styles.slide}>
      <View style={styles.iconContainer}>
        <Ionicons name={item.icon} size={80} color="rgba(255,255,255,0.9)" />
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtitle}>{item.subtitle}</Text>
    </LinearGradient>
  );

  const slide = SLIDES[currentIndex];

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        ref={flatListRef}
        data={SLIDES}
        renderItem={renderSlide}
        horizontal
        pagingEnabled
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id}
        onScrollToIndexFailed={() => {}}
      />

      {/* Controls overlay */}
      <View style={styles.overlay}>
        {/* Skip */}
        <TouchableOpacity onPress={handleSkip} style={styles.skipBtn}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>

        {/* Dots */}
        <View style={styles.dotsContainer}>
          {SLIDES.map((_, i) => (
            <View key={i} style={[styles.dot, i === currentIndex && styles.dotActive]} />
          ))}
        </View>

        {/* Next / Get Started */}
        <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
          <Text style={styles.nextText}>
            {currentIndex === SLIDES.length - 1 ? "Let's Go!" : 'Next'}
          </Text>
          <Ionicons name="arrow-forward" size={18} color="#fff" style={{ marginLeft: 6 }} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  slide: { width, height, alignItems: 'center', justifyContent: 'center', padding: 40 },
  iconContainer: { width: 160, height: 160, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 80, alignItems: 'center', justifyContent: 'center', marginBottom: 40 },
  title: { fontSize: 32, fontWeight: '800', color: '#fff', textAlign: 'center', marginBottom: 16 },
  subtitle: { fontSize: 16, color: 'rgba(255,255,255,0.85)', textAlign: 'center', lineHeight: 24 },
  overlay: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 32, paddingBottom: 50 },
  skipBtn: { alignSelf: 'flex-end', paddingVertical: 8, paddingHorizontal: 16, backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 20, marginBottom: 20 },
  skipText: { color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: '600' },
  dotsContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 24, gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.4)' },
  dotActive: { width: 24, backgroundColor: '#fff' },
  nextBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 14, paddingVertical: 16, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.4)' },
  nextText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
