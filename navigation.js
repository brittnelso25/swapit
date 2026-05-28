// AppNavigator.js - Main Navigation for Swap It
// React Navigation v6 with Expo SDK 55

import React, { useContext } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';

// Auth Screens
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import OnboardingScreen from '../screens/OnboardingScreen';

// Main Screens
import HomeSwipeScreen from '../screens/HomeSwipeScreen';
import ExploreScreen from '../screens/ExploreScreen';
import MatchScreen from '../screens/MatchScreen';
import ListItemScreen from '../screens/ListItemScreen';
import ItemDetailScreen from '../screens/ItemDetailScreen';
import TradeProposalScreen from '../screens/TradeProposalScreen';
import MessagesScreen from '../screens/MessagesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import SubscriptionScreen from '../screens/SubscriptionScreen';
import ReferralScreen from '../screens/ReferralScreen';
import ShareListingScreen from '../screens/ShareListingScreen';
import SwapStoriesScreen from '../screens/SwapStoriesScreen';
import CreatorProgramScreen from '../screens/CreatorProgramScreen';
import LeaderboardScreen from '../screens/LeaderboardScreen';
import ImportFromURLScreen from '../screens/ImportFromURLScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const TEAL = '#0D9488';
const CORAL = '#F97316';
const DARK = '#0F172A';
const LIGHT_BG = '#F8FAFC';

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = focused ? 'layers' : 'layers-outline';
          else if (route.name === 'Explore') iconName = focused ? 'search' : 'search-outline';
          else if (route.name === 'List') iconName = focused ? 'add-circle' : 'add-circle-outline';
          else if (route.name === 'Messages') iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
          else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: TEAL,
        tabBarInactiveTintColor: '#94A3B8',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E2E8F0',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeSwipeScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="List" component={ListItemScreen} />
      <Tab.Screen name="Messages" component={MessagesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { user, loading } = useContext(AuthContext);

  if (loading) return null;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!user ? (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Signup" component={SignupScreen} />
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="ItemDetail" component={ItemDetailScreen} />
          <Stack.Screen name="TradeProposal" component={TradeProposalScreen} />
          <Stack.Screen name="Notifications" component={NotificationsScreen} />
          <Stack.Screen name="Subscription" component={SubscriptionScreen} />
          <Stack.Screen name="Referral" component={ReferralScreen} />
          <Stack.Screen name="ShareListing" component={ShareListingScreen} />
          <Stack.Screen name="SwapStories" component={SwapStoriesScreen} />
          <Stack.Screen name="CreatorProgram" component={CreatorProgramScreen} />
          <Stack.Screen name="Leaderboard" component={LeaderboardScreen} />
          <Stack.Screen name="ImportFromURL" component={ImportFromURLScreen} />
          <Stack.Screen name="Match" component={MatchScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
