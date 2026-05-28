// SwapStoriesScreen.js - Viral Swap Stories
// Expo SDK 55

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, StyleSheet, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const TEAL = '#0D9488';
const CORAL = '#F97316';

const DEMO_STORIES = [
  {
    id: 's1', title: 'From Xbox to MacBook in 4 Swaps', slug: 'xbox-to-macbook',
    views: 12400, likes: 847, shares: 203, is_featured: true,
    author: { display_name: 'Jake M.', profile_image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80' },
    steps: 4, start_item: 'Xbox Series X', end_item: 'MacBook Pro M2',
    cover_url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?w=400',
  },
  {
    id: 's2', title: 'Old iPhone to Brand New PS5 - 3 Trades', slug: 'iphone-to-ps5',
    views: 8900, likes: 542, shares: 98, is_featured: false,
    author: { display_name: 'Sarah K.', profile_image_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80' },
    steps: 3, start_item: 'iPhone 11', end_item: 'PlayStation 5',
    cover_url: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400',
  },
  {
    id: 's3', title: 'Sneaker to Surfboard: A California Trading Adventure', slug: 'sneaker-to-surfboard',
    views: 5600, likes: 389, shares: 67,
    author: { display_name: 'Marcus L.', profile_image_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80' },
    steps: 6, start_item: 'Jordan 1s', end_item: 'Surfboard',
    cover_url: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=400',
  },
];

export default function SwapStoriesScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const featured = DEMO_STORIES.find(function(s) { return s.is_featured; }) || DEMO_STORIES[0];
  const others = DEMO_STORIES.filter(function(s) { return !s.is_featured; });

  const renderStory = function(story, isFeatured) {
    return (
      <TouchableOpacity key={story.id} style={isFeatured ? styles.featuredCard : styles.storyCard}>
        <Image source={{ uri: story.cover_url }} style={isFeatured ? styles.featuredImage : styles.storyImage} />
        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.85)']} style={isFeatured ? styles.featuredGradient : styles.storyGradient}>
          {isFeatured && <View style={styles.featuredBadge}><Text style={styles.featuredBadgeText}>FEATURED</Text></View>}
          <Text style={styles.storyTitle} numberOfLines={2}>{story.title}</Text>
          <View style={styles.storyMeta}>
            <Image source={{ uri: story.author.profile_image_url }} style={styles.authorAvatar} />
            <Text style={styles.authorName}>{story.author.display_name}</Text>
            <Text style={styles.storySteps}>{story.steps + ' swaps'}</Text>
          </View>
          <View style={styles.storyStats}>
            <View style={styles.statPill}><Ionicons name="eye-outline" size={12} color="rgba(255,255,255,0.8)" /><Text style={styles.statPillText}>{(story.views / 1000).toFixed(1) + 'k'}</Text></View>
            <View style={styles.statPill}><Ionicons name="heart-outline" size={12} color="rgba(255,255,255,0.8)" /><Text style={styles.statPillText}>{story.likes}</Text></View>
            <View style={styles.statPill}><Ionicons name="share-outline" size={12} color="rgba(255,255,255,0.8)" /><Text style={styles.statPillText}>{story.shares}</Text></View>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#0F172A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Swap Stories</Text>
        <TouchableOpacity style={styles.createBtn}>
          <Ionicons name="add" size={20} color={TEAL} />
          <Text style={styles.createBtnText}>Create</Text>
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        <Text style={styles.sectionTitle}>Featured Story</Text>
        {renderStory(featured, true)}
        <Text style={styles.sectionTitle}>More Stories</Text>
        {others.map(function(story) { return renderStory(story, false); })}
        <View style={styles.ctaBanner}>
          <Text style={styles.ctaTitle}>Share Your Trading Journey</Text>
          <Text style={styles.ctaSubtitle}>Document your swaps, inspire others, and go viral on TikTok and Instagram.</Text>
          <TouchableOpacity style={styles.ctaBtn}><Text style={styles.ctaBtnText}>Start Your Story</Text></TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#0F172A' },
  createBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  createBtnText: { color: TEAL, fontWeight: '700', fontSize: 15 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A', marginBottom: 12, marginTop: 8 },
  featuredCard: { borderRadius: 20, overflow: 'hidden', marginBottom: 20, height: 280 },
  featuredImage: { width: '100%', height: '100%', position: 'absolute', resizeMode: 'cover' },
  featuredGradient: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, paddingTop: 60 },
  featuredBadge: { backgroundColor: CORAL, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, alignSelf: 'flex-start', marginBottom: 8 },
  featuredBadgeText: { color: '#fff', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  storyCard: { borderRadius: 16, overflow: 'hidden', marginBottom: 12, height: 180 },
  storyImage: { width: '100%', height: '100%', position: 'absolute', resizeMode: 'cover' },
  storyGradient: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 14, paddingTop: 40 },
  storyTitle: { fontSize: 15, fontWeight: '700', color: '#fff', marginBottom: 8 },
  storyMeta: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  authorAvatar: { width: 20, height: 20, borderRadius: 10 },
  authorName: { fontSize: 12, color: 'rgba(255,255,255,0.85)', fontWeight: '600' },
  storySteps: { fontSize: 11, color: 'rgba(255,255,255,0.7)', marginLeft: 'auto' },
  storyStats: { flexDirection: 'row', gap: 8 },
  statPill: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  statPillText: { fontSize: 11, color: 'rgba(255,255,255,0.85)' },
  ctaBanner: { backgroundColor: TEAL, borderRadius: 20, padding: 24, alignItems: 'center', marginTop: 8 },
  ctaTitle: { fontSize: 20, fontWeight: '800', color: '#fff', marginBottom: 8, textAlign: 'center' },
  ctaSubtitle: { fontSize: 13, color: 'rgba(255,255,255,0.85)', textAlign: 'center', lineHeight: 20, marginBottom: 16 },
  ctaBtn: { backgroundColor: '#fff', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  ctaBtnText: { color: TEAL, fontWeight: '700', fontSize: 15 },
});
