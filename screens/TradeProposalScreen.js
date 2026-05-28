// TradeProposalScreen.js - Make a Trade or Purchase Offer
// Expo SDK 55

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Image, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TEAL = '#0D9488';
const CORAL = '#F97316';

const MY_ITEMS = [
  { id: 'a1', title: 'PS5 Console', price: 400, image_urls: ['https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=200'], condition: 'Good' },
  { id: 'a2', title: 'Sony Headphones', price: 150, image_urls: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200'], condition: 'Like New' },
  { id: 'a3', title: 'Canon Camera', price: 380, image_urls: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=200'], condition: 'Good' },
];

export default function TradeProposalScreen({ navigation, route }) {
  const targetItem = (route.params && route.params.item) || { title: 'iPhone 14 Pro', price: 650, image_urls: ['https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=200'] };
  const initialMode = (route.params && route.params.mode) || 'trade';
  const [mode, setMode] = useState(initialMode);
  const [selectedMyItem, setSelectedMyItem] = useState(null);
  const [offerPrice, setOfferPrice] = useState(targetItem.price ? String(targetItem.price) : '');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const insets = useSafeAreaInsets();

  const handleSubmit = () => {
    if (mode === 'trade' && !selectedMyItem) {
      Alert.alert('Select an item', 'Please select one of your items to offer in trade.');
      return;
    }
    if (mode === 'purchase' && !offerPrice) {
      Alert.alert('Enter amount', 'Please enter a purchase amount.');
      return;
    }
    setSubmitting(true);
    setTimeout(function() {
      setSubmitting(false);
      Alert.alert('Proposal Sent!', 'Your proposal has been sent. You will be notified when they respond.',
        [{ text: 'OK', onPress: () => navigation.goBack() }]);
    }, 1000);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#0F172A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Make a Proposal</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        {/* Target Item */}
        <View style={styles.targetCard}>
          <Image source={{ uri: targetItem.image_urls[0] }} style={styles.targetImage} />
          <View style={{ flex: 1 }}>
            <Text style={styles.targetTitle} numberOfLines={2}>{targetItem.title}</Text>
            {targetItem.price && <Text style={styles.targetPrice}>{'$' + targetItem.price}</Text>}
          </View>
        </View>

        {/* Mode Tabs */}
        <View style={styles.tabRow}>
          <TouchableOpacity style={[styles.tab, mode === 'trade' && styles.tabActive]} onPress={() => setMode('trade')}>
            <Ionicons name="swap-horizontal" size={16} color={mode === 'trade' ? '#fff' : '#64748B'} />
            <Text style={[styles.tabText, mode === 'trade' && styles.tabTextActive]}>Trade</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, mode === 'purchase' && styles.tabActive]} onPress={() => setMode('purchase')}>
            <Ionicons name="card-outline" size={16} color={mode === 'purchase' ? '#fff' : '#64748B'} />
            <Text style={[styles.tabText, mode === 'purchase' && styles.tabTextActive]}>Buy</Text>
          </TouchableOpacity>
        </View>

        {mode === 'trade' ? (
          <>
            <Text style={styles.sectionTitle}>Select one of your items to offer</Text>
            {MY_ITEMS.map(function(myItem) {
              const selected = selectedMyItem && selectedMyItem.id === myItem.id;
              return (
                <TouchableOpacity key={myItem.id} style={[styles.myItemRow, selected && styles.myItemSelected]}
                  onPress={() => setSelectedMyItem(selected ? null : myItem)}>
                  <Image source={{ uri: myItem.image_urls[0] }} style={styles.myItemImage} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.myItemTitle}>{myItem.title}</Text>
                    <Text style={styles.myItemMeta}>{myItem.condition + '  |  $' + myItem.price}</Text>
                  </View>
                  <Ionicons name={selected ? 'checkmark-circle' : 'ellipse-outline'} size={24} color={selected ? TEAL : '#CBD5E1'} />
                </TouchableOpacity>
              );
            })}
          </>
        ) : (
          <>
            <Text style={styles.sectionTitle}>Your offer price</Text>
            <View style={styles.priceRow}>
              <Text style={styles.dollar}>$</Text>
              <TextInput style={styles.priceInput} placeholder="Enter amount" placeholderTextColor="#94A3B8" keyboardType="decimal-pad" value={offerPrice} onChangeText={setOfferPrice} />
            </View>
            {targetItem.price && (
              <Text style={styles.hintText}>{'Listed at $' + targetItem.price}</Text>
            )}
          </>
        )}

        {/* Message */}
        <Text style={styles.sectionTitle}>Add a message (optional)</Text>
        <TextInput style={styles.messageInput} placeholder="Introduce yourself or explain your offer..." placeholderTextColor="#94A3B8" multiline value={message} onChangeText={setMessage} maxLength={300} />

        {/* Submit */}
        <TouchableOpacity style={[styles.submitBtn, submitting && { opacity: 0.7 }]} onPress={handleSubmit} disabled={submitting}>
          <Ionicons name={mode === 'trade' ? 'swap-horizontal' : 'card'} size={18} color="#fff" />
          <Text style={styles.submitBtnText}>{submitting ? 'Sending...' : (mode === 'trade' ? 'Send Trade Offer' : 'Send Purchase Offer')}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#0F172A' },
  targetCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 14, gap: 14, marginBottom: 20, borderWidth: 1, borderColor: '#E2E8F0' },
  targetImage: { width: 70, height: 70, borderRadius: 10 },
  targetTitle: { fontSize: 15, fontWeight: '700', color: '#0F172A', marginBottom: 4 },
  targetPrice: { fontSize: 16, fontWeight: '800', color: CORAL },
  tabRow: { flexDirection: 'row', backgroundColor: '#F1F5F9', borderRadius: 12, padding: 4, marginBottom: 20 },
  tab: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 10, borderRadius: 10, gap: 6 },
  tabActive: { backgroundColor: TEAL },
  tabText: { fontSize: 14, fontWeight: '700', color: '#64748B' },
  tabTextActive: { color: '#fff' },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#0F172A', marginBottom: 12 },
  myItemRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, padding: 12, gap: 12, marginBottom: 10, borderWidth: 1.5, borderColor: '#E2E8F0' },
  myItemSelected: { borderColor: TEAL, backgroundColor: '#F0FDFA' },
  myItemImage: { width: 60, height: 60, borderRadius: 10 },
  myItemTitle: { fontSize: 14, fontWeight: '700', color: '#0F172A', marginBottom: 2 },
  myItemMeta: { fontSize: 12, color: '#94A3B8' },
  priceRow: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderColor: '#E2E8F0', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, backgroundColor: '#fff', marginBottom: 8 },
  dollar: { fontSize: 22, fontWeight: '800', color: '#0F172A', marginRight: 6 },
  priceInput: { flex: 1, fontSize: 22, fontWeight: '700', color: '#0F172A' },
  hintText: { fontSize: 12, color: '#94A3B8', marginBottom: 16 },
  messageInput: { borderWidth: 1.5, borderColor: '#E2E8F0', borderRadius: 12, padding: 14, fontSize: 15, color: '#0F172A', backgroundColor: '#fff', height: 100, textAlignVertical: 'top', marginBottom: 24 },
  submitBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: TEAL, borderRadius: 14, paddingVertical: 16, gap: 10 },
  submitBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
