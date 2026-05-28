// SubscriptionScreen.js - Subscription Plans
// Expo SDK 55

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Linking, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TEAL = '#0D9488';
const CORAL = '#F97316';

const PLANS = [
  {
    id: 'free', name: 'Free', price: 0, priceLabel: 'Free forever',
    color: '#64748B', gradient: ['#F1F5F9', '#E2E8F0'],
    features: [
      '10 item swipes per day',
      '25 mile radius',
      '10 active listings',
      'Basic search',
      'Standard support',
    ],
    cta: 'Current Plan', ctaDisabled: true,
  },
  {
    id: 'basic', name: 'Basic', price: 1.99, priceLabel: '$1.99/mo',
    trialLabel: '3-day free trial',
    color: TEAL, gradient: ['#0D9488', '#0E7490'],
    features: [
      '200 item swipes per day',
      '75 mile radius',
      '50 active listings',
      'Priority search results',
      '5 super likes per day',
      'Email support',
    ],
    cta: 'Start Free Trial', badge: 'POPULAR',
  },
  {
    id: 'premium', name: 'Premium', price: 9.99, priceLabel: '$9.99/mo',
    color: '#8B5CF6', gradient: ['#7C3AED', '#6D28D9'],
    features: [
      'Unlimited swipes',
      '200 mile radius',
      'Unlimited listings',
      'See who swiped your items',
      'Priority placement in feeds',
      'Unlimited super likes',
      'Priority support',
      'Early access to features',
    ],
    cta: 'Get Premium', badge: 'BEST VALUE',
  },
];

export default function SubscriptionScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [currentPlan] = useState('free');
  const [loading, setLoading] = useState(null);

  const handleSubscribe = (plan) => {
    if (plan.id === 'free' || plan.ctaDisabled) return;
    setLoading(plan.id);
    const checkoutUrl = plan.id === 'basic'
      ? 'https://checkout.stripe.com/c/pay/YOUR_BASIC_LINK'
      : 'https://checkout.stripe.com/c/pay/YOUR_PREMIUM_LINK';
    setTimeout(function() {
      setLoading(null);
      Linking.openURL(checkoutUrl).catch(function() {
        Alert.alert('Opening checkout...', 'You will be redirected to complete your subscription.');
      });
    }, 500);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#0F172A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Upgrade Plan</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        <Text style={styles.subheading}>Unlock your full trading potential</Text>
        <Text style={styles.subsubheading}>No platform fees ever. Revenue from subscriptions only.</Text>

        {PLANS.map(function(plan) {
          const isCurrent = currentPlan === plan.id;
          const isLoading = loading === plan.id;
          return (
            <View key={plan.id} style={[styles.planCard, isCurrent && styles.planCardCurrent]}>
              <LinearGradient colors={plan.gradient} style={styles.planHeader} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                <View style={styles.planHeaderTop}>
                  <Text style={[styles.planName, plan.id === 'free' && { color: '#475569' }]}>{plan.name}</Text>
                  {plan.badge && <View style={styles.badgePill}><Text style={styles.badgePillText}>{plan.badge}</Text></View>}
                  {isCurrent && <View style={[styles.badgePill, { backgroundColor: 'rgba(255,255,255,0.3)' }]}><Text style={styles.badgePillText}>ACTIVE</Text></View>}
                </View>
                <Text style={[styles.planPrice, plan.id === 'free' && { color: '#475569' }]}>{plan.priceLabel}</Text>
                {plan.trialLabel && <Text style={styles.trialLabel}>{plan.trialLabel}</Text>}
              </LinearGradient>

              <View style={styles.planFeatures}>
                {plan.features.map(function(feat) {
                  return (
                    <View key={feat} style={styles.featureRow}>
                      <Ionicons name="checkmark-circle" size={16} color={plan.id === 'free' ? '#94A3B8' : plan.color} />
                      <Text style={styles.featureText}>{feat}</Text>
                    </View>
                  );
                })}
              </View>

              <TouchableOpacity
                style={[styles.ctaBtn, { backgroundColor: plan.id === 'free' ? '#F1F5F9' : plan.color }, (plan.ctaDisabled || isCurrent) && styles.ctaBtnDisabled]}
                onPress={() => handleSubscribe(plan)}
                disabled={plan.ctaDisabled || isCurrent || isLoading}
              >
                {isLoading
                  ? <Text style={[styles.ctaBtnText, plan.id === 'free' && { color: '#94A3B8' }]}>Loading...</Text>
                  : <Text style={[styles.ctaBtnText, plan.id === 'free' && { color: '#94A3B8' }]}>{isCurrent ? 'Current Plan' : plan.cta}</Text>
                }
              </TouchableOpacity>
            </View>
          );
        })}

        <Text style={styles.disclaimer}>
          Cancel anytime. Subscriptions auto-renew. Basic plan starts with a 3-day free trial.
          Prices shown in USD. Your subscription helps keep Swap It free of transaction fees.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#0F172A' },
  subheading: { fontSize: 22, fontWeight: '800', color: '#0F172A', textAlign: 'center', marginBottom: 6 },
  subsubheading: { fontSize: 13, color: '#64748B', textAlign: 'center', marginBottom: 24 },
  planCard: { backgroundColor: '#fff', borderRadius: 20, overflow: 'hidden', marginBottom: 16, borderWidth: 1.5, borderColor: '#E2E8F0', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 10, elevation: 3 },
  planCardCurrent: { borderColor: TEAL },
  planHeader: { padding: 20, paddingBottom: 16 },
  planHeaderTop: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  planName: { fontSize: 22, fontWeight: '800', color: '#fff' },
  badgePill: { backgroundColor: 'rgba(255,255,255,0.25)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  badgePillText: { fontSize: 10, fontWeight: '800', color: '#fff', letterSpacing: 0.5 },
  planPrice: { fontSize: 28, fontWeight: '900', color: '#fff', marginBottom: 2 },
  trialLabel: { fontSize: 13, color: 'rgba(255,255,255,0.85)', fontWeight: '600' },
  planFeatures: { padding: 16, gap: 10 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  featureText: { fontSize: 14, color: '#475569', flex: 1 },
  ctaBtn: { margin: 16, marginTop: 4, borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  ctaBtnDisabled: { opacity: 0.6 },
  ctaBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  disclaimer: { fontSize: 11, color: '#94A3B8', textAlign: 'center', lineHeight: 17, marginTop: 8 },
});
