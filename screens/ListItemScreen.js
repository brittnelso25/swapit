// ListItemScreen.js - Create New Listing
// Expo SDK 55 / React Native 0.76

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Image, Alert, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TEAL = '#0D9488';
const CORAL = '#F97316';

const CATEGORIES = ['Electronics','Clothing','Furniture','Sports','Books','Music','Games','Collectibles','Home & Garden','Automotive','Toys','Art','Jewelry','Tools','Other'];
const CONDITIONS = ['New','Like New','Good','Fair','Poor'];

export default function ListItemScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [condition, setCondition] = useState('');
  const [price, setPrice] = useState('');
  const [isTradeOnly, setIsTradeOnly] = useState(false);
  const [isNegotiable, setIsNegotiable] = useState(true);
  const [tags, setTags] = useState('');
  const [images, setImages] = useState([]);
  const [step, setStep] = useState(1);

  const pickImages = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') { Alert.alert('Permission needed', 'Please allow photo access.'); return; }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 0.85,
      selectionLimit: 10,
    });
    if (!result.canceled) {
      setImages(prev => [...prev, ...result.assets.map(a => a.uri)].slice(0, 10));
    }
  };

  const handleSubmit = () => {
    if (!title.trim()) { Alert.alert('Required', 'Please add a title.'); return; }
    if (!category) { Alert.alert('Required', 'Please select a category.'); return; }
    if (!condition) { Alert.alert('Required', 'Please select a condition.'); return; }
    if (images.length === 0) { Alert.alert('Required', 'Please add at least one photo.'); return; }
    Alert.alert('Success!', 'Your item is now live.', [{ text: 'OK', onPress: () => navigation.navigate('Home') }]);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#0F172A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>List an Item</Text>
        <TouchableOpacity onPress={handleSubmit}>
          <Text style={styles.publishBtn}>Publish</Text>
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
        {/* Photos */}
        <Text style={styles.sectionLabel}>Photos <Text style={styles.required}>*</Text></Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
          {images.map(function(uri, index) {
            return (
              <View key={index} style={{ marginRight: 10 }}>
                <Image source={{ uri: uri }} style={styles.thumbImg} />
                <TouchableOpacity style={styles.removeImg} onPress={() => setImages(prev => prev.filter((_, i) => i !== index))}>
                  <Ionicons name="close-circle" size={20} color="#EF4444" />
                </TouchableOpacity>
              </View>
            );
          })}
          {images.length < 10 && (
            <TouchableOpacity style={styles.addPhotoBtn} onPress={pickImages}>
              <Ionicons name="camera-outline" size={30} color={TEAL} />
              <Text style={styles.addPhotoText}>{'Add Photo\n' + images.length + '/10'}</Text>
            </TouchableOpacity>
          )}
        </ScrollView>
        {/* Title */}
        <Text style={styles.sectionLabel}>Title <Text style={styles.required}>*</Text></Text>
        <TextInput style={styles.input} placeholder="What are you selling or trading?" placeholderTextColor="#94A3B8" value={title} onChangeText={setTitle} maxLength={80} />
        {/* Description */}
        <Text style={styles.sectionLabel}>Description</Text>
        <TextInput style={[styles.input, { height: 100, textAlignVertical: 'top' }]} placeholder="Describe your item, include brand, size, flaws..." placeholderTextColor="#94A3B8" value={description} onChangeText={setDescription} multiline maxLength={1000} />
        {/* Category */}
        <Text style={styles.sectionLabel}>Category <Text style={styles.required}>*</Text></Text>
        <View style={styles.chipGrid}>
          {CATEGORIES.map(function(cat) {
            return (
              <TouchableOpacity key={cat} style={[styles.chip, category === cat && styles.chipActive]} onPress={() => setCategory(cat)}>
                <Text style={[styles.chipText, category === cat && styles.chipTextActive]}>{cat}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
        {/* Condition */}
        <Text style={styles.sectionLabel}>Condition <Text style={styles.required}>*</Text></Text>
        <View style={styles.chipRow}>
          {CONDITIONS.map(function(cond) {
            return (
              <TouchableOpacity key={cond} style={[styles.chip, condition === cond && styles.chipActive]} onPress={() => setCondition(cond)}>
                <Text style={[styles.chipText, condition === cond && styles.chipTextActive]}>{cond}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
        {/* Price */}
        <View style={styles.row}>
          <Text style={styles.sectionLabel}>Trade Only</Text>
          <Switch value={isTradeOnly} onValueChange={setIsTradeOnly} trackColor={{ true: TEAL }} />
        </View>
        {!isTradeOnly && (
          <>
            <Text style={styles.sectionLabel}>Price</Text>
            <View style={styles.priceInput}>
              <Text style={styles.dollar}>$</Text>
              <TextInput style={{ flex: 1, fontSize: 18, color: '#0F172A', fontWeight: '700' }} placeholder="0.00" placeholderTextColor="#94A3B8" keyboardType="decimal-pad" value={price} onChangeText={setPrice} />
            </View>
            <View style={styles.row}>
              <Text style={styles.sectionLabel}>Price is negotiable</Text>
              <Switch value={isNegotiable} onValueChange={setIsNegotiable} trackColor={{ true: TEAL }} />
            </View>
          </>
        )}
        {/* Tags */}
        <Text style={styles.sectionLabel}>Tags (comma separated)</Text>
        <TextInput style={styles.input} placeholder="vintage, leather, rare..." placeholderTextColor="#94A3B8" value={tags} onChangeText={setTags} />
        {/* Publish Button */}
        <TouchableOpacity style={styles.publishLargeBtn} onPress={handleSubmit}>
          <Ionicons name="rocket-outline" size={20} color="#fff" />
          <Text style={styles.publishLargeBtnText}>Publish Listing</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#0F172A' },
  publishBtn: { color: TEAL, fontWeight: '700', fontSize: 16 },
  sectionLabel: { fontSize: 14, fontWeight: '700', color: '#0F172A', marginBottom: 8, marginTop: 16 },
  required: { color: '#EF4444' },
  input: { borderWidth: 1.5, borderColor: '#E2E8F0', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16, color: '#0F172A', backgroundColor: '#fff' },
  addPhotoBtn: { width: 100, height: 100, borderRadius: 12, borderWidth: 2, borderColor: TEAL, borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F0FDF4' },
  addPhotoText: { fontSize: 11, color: TEAL, textAlign: 'center', marginTop: 4 },
  thumbImg: { width: 100, height: 100, borderRadius: 12 },
  removeImg: { position: 'absolute', top: -6, right: -6 },
  chipGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1.5, borderColor: '#E2E8F0', backgroundColor: '#fff' },
  chipActive: { backgroundColor: TEAL, borderColor: TEAL },
  chipText: { fontSize: 13, fontWeight: '600', color: '#475569' },
  chipTextActive: { color: '#fff' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 },
  priceInput: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderColor: '#E2E8F0', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, backgroundColor: '#fff' },
  dollar: { fontSize: 18, fontWeight: '700', color: '#0F172A', marginRight: 4 },
  publishLargeBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: TEAL, borderRadius: 14, paddingVertical: 16, marginTop: 32, gap: 10 },
  publishLargeBtnText: { color: '#fff', fontSize: 17, fontWeight: '700' },
});
