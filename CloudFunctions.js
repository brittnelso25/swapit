// CloudFunctions.js - Firebase Cloud Functions for Swap It
// Firebase Functions v2 - compatible with Expo SDK 55 / Firebase JS SDK v10
// Deploy: firebase deploy --only functions

const { onRequest, onCall } = require('firebase-functions/v2/https');
const { onDocumentCreated, onDocumentUpdated } = require('firebase-functions/v2/firestore');
const { onSchedule } = require('firebase-functions/v2/scheduler');
const admin = require('firebase-admin');
const { getFirestore } = require('firebase-admin/firestore');
const { getMessaging } = require('firebase-admin/messaging');

admin.initializeApp();
const db = getFirestore();

// ============================================================
// PUSH NOTIFICATIONS
// ============================================================

// Send push notification to a user
async function sendPushNotification(userId, title, body, data) {
  const devicesSnap = await db.collection('push_devices')
    .where('user_id', '==', userId)
    .where('is_active', '==', true)
    .get();
  if (devicesSnap.empty) return;
  const tokens = devicesSnap.docs.map(function(d) { return d.data().device_token; });
  const message = {
    notification: { title: title, body: body },
    data: data || {},
    tokens: tokens,
  };
  const response = await getMessaging().sendEachForMulticast(message);
  response.responses.forEach(function(res, idx) {
    if (!res.success && res.error.code === 'messaging/registration-token-not-registered') {
      db.collection('push_devices').where('device_token', '==', tokens[idx]).get()
        .then(function(snap) { snap.forEach(function(doc) { doc.ref.update({ is_active: false }); }); });
    }
  });
}

// Trigger: New match created
exports.onNewMatch = onDocumentCreated('matches/{matchId}', async function(event) {
  const match = event.data.data();
  await sendPushNotification(
    match.item_owner_id,
    'New Match!',
    'Someone is interested in your item.',
    { type: 'new_match', matchId: event.params.matchId }
  );
});

// Trigger: New message sent
exports.onNewMessage = onDocumentCreated('messages/{messageId}', async function(event) {
  const message = event.data.data();
  const matchDoc = await db.collection('matches').doc(message.match_id).get();
  if (!matchDoc.exists) return;
  const match = matchDoc.data();
  const recipientId = message.sender_user_id === match.interested_user_id
    ? match.item_owner_id : match.interested_user_id;
  await sendPushNotification(
    recipientId,
    'New Message',
    'You have a new message on Swap It.',
    { type: 'new_message', matchId: message.match_id }
  );
});

// Trigger: Trade proposal received
exports.onTradeProposal = onDocumentCreated('trade_proposals/{proposalId}', async function(event) {
  const proposal = event.data.data();
  const matchDoc = await db.collection('matches').doc(proposal.match_id).get();
  if (!matchDoc.exists) return;
  const match = matchDoc.data();
  const recipientId = proposal.proposer_user_id === match.interested_user_id
    ? match.item_owner_id : match.interested_user_id;
  const typeLabel = proposal.proposal_type === 'trade' ? 'Trade Offer' : 'Purchase Offer';
  await sendPushNotification(
    recipientId,
    typeLabel + ' Received',
    'Someone sent you a ' + typeLabel.toLowerCase() + '.',
    { type: 'trade_proposal', proposalId: event.params.proposalId }
  );
});

// ============================================================
// CONTENT MODERATION PIPELINE
// ============================================================

exports.onItemCreated = onDocumentCreated('items/{itemId}', async function(event) {
  const itemData = event.data.data();
  const itemId = event.params.itemId;

  // 1. Text keyword scan
  const prohibitedKeywords = ['drugs', 'weapons', 'firearms', 'explicit', 'adult services'];
  const textToScan = (itemData.title + ' ' + itemData.description).toLowerCase();
  const flagged = prohibitedKeywords.some(function(kw) { return textToScan.includes(kw); });

  if (flagged) {
    await event.data.ref.update({ moderation_status: 'flagged', content_flagged: true });
    return;
  }

  // 2. Auto-approve if no flags
  await event.data.ref.update({ moderation_status: 'approved' });

  // 3. Trigger content generation queue
  await db.collection('content_generation_queue').add({
    item_id: itemId,
    user_id: itemData.user_id,
    trigger_event: 'new_listing',
    content_types_requested: JSON.stringify(['tiktok_video', 'instagram_story', 'pinterest_pin', 'og_card']),
    status: 'queued',
    created_at: admin.firestore.FieldValue.serverTimestamp(),
  });
});

// ============================================================
// SCHEDULED JOBS
// ============================================================

// Daily: Convert expired Basic trials to paid
exports.processExpiredTrials = onSchedule('every 24 hours', async function(event) {
  const now = new Date();
  const expiredTrials = await db.collection('subscriptions')
    .where('is_trial', '==', true)
    .where('auto_charge_after_trial', '==', true)
    .get();

  for (const doc of expiredTrials.docs) {
    const sub = doc.data();
    const trialEnds = sub.trial_ends_at.toDate();
    if (trialEnds < now) {
      await doc.ref.update({
        is_trial: false,
        price_monthly: 1.99,
        status: 'active',
      });
    }
  }
});

// Daily: Calculate local density scores
exports.calculateDensityScores = onSchedule('every 24 hours', async function(event) {
  const citiesSnap = await db.collection('local_density_scores').get();
  for (const cityDoc of citiesSnap.docs) {
    const city = cityDoc.data();
    const usersSnap = await db.collection('users')
      .where('location_name', '==', city.location_name).get();
    const totalUsers = usersSnap.size;
    const itemsSnap = await db.collection('items')
      .where('location_name', '==', city.location_name)
      .where('status', '==', 'active').get();
    const totalItems = itemsSnap.size;
    const densityScore = Math.min(100, (totalUsers * 0.4 + totalItems * 0.6));
    await cityDoc.ref.update({
      total_users: totalUsers,
      total_items: totalItems,
      density_score: densityScore,
      needs_boost: densityScore < 40,
      last_calculated: admin.firestore.FieldValue.serverTimestamp(),
    });
  }
});

// Hourly: Check subscription expiry
exports.checkSubscriptionExpiry = onSchedule('every 1 hours', async function(event) {
  const now = new Date();
  const expiredSubs = await db.collection('subscriptions')
    .where('status', '==', 'active')
    .get();
  for (const doc of expiredSubs.docs) {
    const sub = doc.data();
    const expiresAt = sub.expires_at ? sub.expires_at.toDate() : null;
    if (expiresAt && expiresAt < now) {
      await doc.ref.update({ status: 'expired' });
    }
  }
});

// ============================================================
// API ENDPOINTS
// ============================================================

// Get nearby items feed
exports.getNearbyItems = onCall(async function(request) {
  const { latitude, longitude, radiusMiles, userId } = request.data;
  const R = 3959;
  const radians = function(deg) { return deg * Math.PI / 180; };

  const itemsSnap = await db.collection('items')
    .where('status', '==', 'active')
    .get();

  const nearby = itemsSnap.docs
    .map(function(doc) { return Object.assign({ id: doc.id }, doc.data()); })
    .filter(function(item) {
      if (item.user_id === userId) return false;
      const dLat = radians(item.latitude - latitude);
      const dLon = radians(item.longitude - longitude);
      const a = Math.sin(dLat/2)*Math.sin(dLat/2) +
        Math.cos(radians(latitude)) * Math.cos(radians(item.latitude)) *
        Math.sin(dLon/2)*Math.sin(dLon/2);
      const dist = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
      item.distance = Math.round(dist * 10) / 10;
      return dist <= radiusMiles;
    })
    .sort(function(a, b) { return a.distance - b.distance; });

  return { items: nearby.slice(0, 50) };
});

// Register device for push notifications
exports.registerDevice = onCall(async function(request) {
  const { userId, deviceToken, platform, deviceName, appVersion } = request.data;
  const existing = await db.collection('push_devices')
    .where('user_id', '==', userId)
    .where('device_token', '==', deviceToken)
    .get();
  if (!existing.empty) {
    await existing.docs[0].ref.update({ is_active: true, last_used_at: admin.firestore.FieldValue.serverTimestamp() });
  } else {
    await db.collection('push_devices').add({
      user_id: userId, device_token: deviceToken,
      platform: platform, device_name: deviceName || '',
      app_version: appVersion || '', is_active: true,
      created_at: admin.firestore.FieldValue.serverTimestamp(),
      last_used_at: admin.firestore.FieldValue.serverTimestamp(),
    });
  }
  return { success: true };
});