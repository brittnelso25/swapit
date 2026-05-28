// MessagesScreen.js - Chat List and Conversation View
// Expo SDK 55

import React, { useState, useRef, useEffect } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TEAL = '#0D9488';

const DEMO_MATCHES = [
  { id: 'm1', user: { display_name: 'Jake Martinez', profile_image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80' }, item: { title: 'iPhone 14 Pro', image_urls: ['https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=80'] }, lastMessage: 'Is it still available?', lastMessageTime: '2 min ago', unreadCount: 2, status: 'pending' },
  { id: 'm2', user: { display_name: 'Sarah Kim', profile_image_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80' }, item: { title: 'Fender Guitar', image_urls: ['https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=80'] }, lastMessage: 'Deal! When can we meet?', lastMessageTime: '1 hr ago', unreadCount: 0, status: 'accepted' },
  { id: 'm3', user: { display_name: 'Marcus Lee', profile_image_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80' }, item: { title: 'Nike Jordan 1', image_urls: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80'] }, lastMessage: 'Would you take $160?', lastMessageTime: '3 hrs ago', unreadCount: 1, status: 'pending' },
  { id: 'm4', user: { display_name: 'Priya Sharma', profile_image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80' }, item: { title: 'MacBook Pro M2', image_urls: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca4?w=80'] }, lastMessage: 'Trade accepted! Thanks', lastMessageTime: 'Yesterday', unreadCount: 0, status: 'completed' },
];

const DEMO_MESSAGES = [
  { id: '1', sender_user_id: 'other', content: 'Hi! Is the iPhone still available?', created_at: '10:30 AM' },
  { id: '2', sender_user_id: 'me', content: 'Yes it is! Great condition, just listed it.', created_at: '10:31 AM' },
  { id: '3', sender_user_id: 'other', content: 'Would you take $600? I can meet today.', created_at: '10:32 AM' },
  { id: '4', sender_user_id: 'me', content: 'Hmm, I listed it at $650 but I could do $620. It really is perfect condition.', created_at: '10:35 AM' },
  { id: '5', sender_user_id: 'other', content: 'Deal at $620! Where would you like to meet?', created_at: '10:36 AM' },
  { id: '6', sender_user_id: 'me', content: 'Starbucks on Congress Ave work for you? Around 3pm?', created_at: '10:38 AM' },
  { id: '7', sender_user_id: 'other', content: 'Perfect. See you there!', created_at: '10:39 AM' },
];

const MY_USER_ID = 'me';

function ChatList({ onSelectMatch }) {
  const statusColor = { pending: '#F59E0B', accepted: TEAL, completed: '#10B981', declined: '#EF4444' };

  return (
    <FlatList
      data={DEMO_MATCHES}
      keyExtractor={function(m) { return m.id; }}
      contentContainerStyle={{ paddingTop: 8 }}
      renderItem={function({ item: match }) {
        return (
          <TouchableOpacity style={styles.matchRow} onPress={() => onSelectMatch(match)}>
            <Image source={{ uri: match.user.profile_image_url }} style={styles.matchAvatar} />
            <View style={{ flex: 1 }}>
              <View style={styles.matchMeta}>
                <Text style={styles.matchName}>{match.user.display_name}</Text>
                <Text style={styles.matchTime}>{match.lastMessageTime}</Text>
              </View>
              <Text style={styles.matchItem} numberOfLines={1}>{'Re: ' + match.item.title}</Text>
              <Text style={[styles.lastMsg, match.unreadCount > 0 && styles.lastMsgUnread]} numberOfLines={1}>{match.lastMessage}</Text>
            </View>
            {match.unreadCount > 0 && (
              <View style={styles.unreadBadge}><Text style={styles.unreadText}>{match.unreadCount}</Text></View>
            )}
          </TouchableOpacity>
        );
      }}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
    />
  );
}

function ConversationView({ match, onBack }) {
  const [msgs, setMsgs] = useState(DEMO_MESSAGES);
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef(null);
  const insets = useSafeAreaInsets();

  const sendMessage = () => {
    if (!inputText.trim()) return;
    const newMsg = { id: String(Date.now()), sender_user_id: MY_USER_ID, content: inputText.trim(), created_at: 'Just now' };
    setMsgs(prev => [...prev, newMsg]);
    setInputText('');
    setTimeout(function() { scrollRef.current && scrollRef.current.scrollToEnd({ animated: true }); }, 100);
  };

  useEffect(function() {
    setTimeout(function() { scrollRef.current && scrollRef.current.scrollToEnd({ animated: false }); }, 200);
  }, []);

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      {/* Conv Header */}
      <View style={styles.convHeader}>
        <TouchableOpacity onPress={onBack} style={{ marginRight: 12 }}>
          <Ionicons name="arrow-back" size={24} color="#0F172A" />
        </TouchableOpacity>
        <Image source={{ uri: match.user.profile_image_url }} style={styles.convAvatar} />
        <View style={{ flex: 1 }}>
          <Text style={styles.convName}>{match.user.display_name}</Text>
          <Text style={styles.convItem} numberOfLines={1}>{match.item.title}</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="ellipsis-vertical" size={20} color="#94A3B8" />
        </TouchableOpacity>
      </View>

      {/* Item Preview */}
      <View style={styles.itemPreview}>
        <Image source={{ uri: match.item.image_urls[0] }} style={styles.previewImg} />
        <Text style={styles.previewTitle}>{match.item.title}</Text>
      </View>

      {/* Messages */}
      <ScrollView ref={scrollRef} style={styles.msgList} contentContainerStyle={{ padding: 16 }}>
        {msgs.map(function(msg) {
          const isMe = msg.sender_user_id === MY_USER_ID;
          return (
            <View key={msg.id} style={[styles.msgRow, isMe && styles.msgRowMe]}>
              <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleOther]}>
                <Text style={[styles.bubbleText, isMe && styles.bubbleTextMe]}>{msg.content}</Text>
              </View>
              <Text style={[styles.msgTime, isMe && styles.msgTimeMe]}>{msg.created_at}</Text>
            </View>
          );
        })}
      </ScrollView>

      {/* Input */}
      <View style={[styles.inputRow, { paddingBottom: insets.bottom + 8 }]}>
        <TextInput style={styles.msgInput} placeholder="Type a message..." placeholderTextColor="#94A3B8" value={inputText} onChangeText={setInputText} multiline returnKeyType="send" onSubmitEditing={sendMessage} />
        <TouchableOpacity style={[styles.sendBtn, !inputText.trim() && { backgroundColor: '#E2E8F0' }]} onPress={sendMessage} disabled={!inputText.trim()}>
          <Ionicons name="send" size={18} color={inputText.trim() ? '#fff' : '#94A3B8'} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

export default function MessagesScreen({ navigation }) {
  const [selectedMatch, setSelectedMatch] = useState(null);
  const insets = useSafeAreaInsets();

  if (selectedMatch) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <ConversationView match={selectedMatch} onBack={() => setSelectedMatch(null)} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <Text style={styles.headerSub}>{DEMO_MATCHES.filter(function(m) { return m.unreadCount > 0; }).length + ' unread'}</Text>
      </View>
      <ChatList onSelectMatch={setSelectedMatch} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#0F172A' },
  headerSub: { fontSize: 13, color: TEAL, fontWeight: '600' },
  matchRow: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: '#fff', gap: 12 },
  matchAvatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#E2E8F0' },
  matchMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 },
  matchName: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  matchTime: { fontSize: 11, color: '#94A3B8' },
  matchItem: { fontSize: 12, color: TEAL, fontWeight: '600', marginBottom: 2 },
  lastMsg: { fontSize: 13, color: '#64748B' },
  lastMsgUnread: { fontWeight: '700', color: '#0F172A' },
  unreadBadge: { width: 20, height: 20, borderRadius: 10, backgroundColor: TEAL, alignItems: 'center', justifyContent: 'center' },
  unreadText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  separator: { height: 1, backgroundColor: '#F1F5F9', marginLeft: 80 },
  convHeader: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  convAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#E2E8F0', marginRight: 10 },
  convName: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  convItem: { fontSize: 12, color: '#94A3B8' },
  itemPreview: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, backgroundColor: '#F0FDFA', borderBottomWidth: 1, borderBottomColor: '#CCFBF1' },
  previewImg: { width: 36, height: 36, borderRadius: 8 },
  previewTitle: { fontSize: 13, fontWeight: '600', color: '#0F172A', flex: 1 },
  msgList: { flex: 1, backgroundColor: '#F8FAFC' },
  msgRow: { marginBottom: 16, alignItems: 'flex-start' },
  msgRowMe: { alignItems: 'flex-end' },
  bubble: { maxWidth: '78%', padding: 12, borderRadius: 16, borderBottomLeftRadius: 4 },
  bubbleOther: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#E2E8F0' },
  bubbleMe: { backgroundColor: TEAL, borderBottomLeftRadius: 16, borderBottomRightRadius: 4 },
  bubbleText: { fontSize: 15, color: '#0F172A', lineHeight: 22 },
  bubbleTextMe: { color: '#fff' },
  msgTime: { fontSize: 11, color: '#94A3B8', marginTop: 4 },
  msgTimeMe: { textAlign: 'right' },
  inputRow: { flexDirection: 'row', alignItems: 'flex-end', padding: 12, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#E2E8F0', gap: 10 },
  msgInput: { flex: 1, backgroundColor: '#F1F5F9', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, fontSize: 15, color: '#0F172A', maxHeight: 100 },
  sendBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: TEAL, alignItems: 'center', justifyContent: 'center' },
});
