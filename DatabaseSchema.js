-- DatabaseSchema.sql - Swap It Complete Database Schema
-- 115 tables supporting the full marketplace platform
-- SQLite compatible (agent database)

-- ============================================================
-- CORE TABLES
-- ============================================================

CREATE TABLE users (
  id TEXT PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  bio TEXT,
  profile_image_url TEXT,
  latitude REAL,
  longitude REAL,
  location_name TEXT,
  max_distance_miles INTEGER DEFAULT 25,
  reputation_score REAL DEFAULT 5.0,
  total_trades INTEGER DEFAULT 0,
  response_time_minutes INTEGER,
  is_verified BOOLEAN DEFAULT 0,
  last_active_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE items (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  condition TEXT,
  price REAL,
  is_trade_only BOOLEAN DEFAULT 0,
  image_urls TEXT,
  latitude REAL,
  longitude REAL,
  location_name TEXT,
  status TEXT DEFAULT 'active',
  view_count INTEGER DEFAULT 0,
  favorite_count INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT 0,
  is_negotiable BOOLEAN DEFAULT 1,
  tags TEXT,
  shipping_available BOOLEAN DEFAULT 0,
  shipping_cost REAL,
  weight_lbs REAL,
  content_flagged BOOLEAN DEFAULT 0,
  moderation_status TEXT DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE swipes (
  id TEXT PRIMARY KEY,
  swiper_user_id TEXT NOT NULL REFERENCES users(id),
  item_id TEXT NOT NULL REFERENCES items(id),
  direction TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(swiper_user_id, item_id)
);

CREATE TABLE matches (
  id TEXT PRIMARY KEY,
  item_id TEXT NOT NULL REFERENCES items(id),
  interested_user_id TEXT NOT NULL REFERENCES users(id),
  item_owner_id TEXT NOT NULL REFERENCES users(id),
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE trade_proposals (
  id TEXT PRIMARY KEY,
  match_id TEXT NOT NULL REFERENCES matches(id),
  proposer_user_id TEXT NOT NULL REFERENCES users(id),
  proposal_type TEXT NOT NULL,
  offered_item_id TEXT REFERENCES items(id),
  offered_price REAL,
  message TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE messages (
  id TEXT PRIMARY KEY,
  match_id TEXT NOT NULL REFERENCES matches(id),
  sender_user_id TEXT NOT NULL REFERENCES users(id),
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
  id TEXT PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  icon TEXT
);

-- ============================================================
-- SUBSCRIPTION TABLES
-- ============================================================

CREATE TABLE subscription_plans (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price_monthly REAL DEFAULT 0,
  listing_limit INTEGER DEFAULT 10,
  max_distance_miles INTEGER DEFAULT 25,
  can_see_who_swiped BOOLEAN DEFAULT 0,
  priority_listing BOOLEAN DEFAULT 0,
  features TEXT,
  trial_days INTEGER DEFAULT 0,
  auto_charge_after_trial BOOLEAN DEFAULT 0
);

CREATE TABLE subscriptions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  plan TEXT NOT NULL,
  listing_limit INTEGER,
  extended_radius_miles INTEGER,
  can_see_who_swiped BOOLEAN DEFAULT 0,
  priority_listing BOOLEAN DEFAULT 0,
  price_monthly REAL DEFAULT 0,
  status TEXT DEFAULT 'active',
  started_at TIMESTAMP,
  expires_at TIMESTAMP,
  is_trial BOOLEAN DEFAULT 0,
  trial_days INTEGER DEFAULT 0,
  trial_started_at TIMESTAMP,
  trial_ends_at TIMESTAMP,
  auto_charge_after_trial BOOLEAN DEFAULT 0
);

-- ============================================================
-- ENGAGEMENT TABLES
-- ============================================================

CREATE TABLE favorites (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  item_id TEXT NOT NULL REFERENCES items(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, item_id)
);

CREATE TABLE notifications (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  type TEXT NOT NULL,
  title TEXT,
  body TEXT,
  is_read BOOLEAN DEFAULT 0,
  related_item_id TEXT REFERENCES items(id),
  related_user_id TEXT REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE reviews (
  id TEXT PRIMARY KEY,
  reviewer_user_id TEXT NOT NULL REFERENCES users(id),
  reviewed_user_id TEXT NOT NULL REFERENCES users(id),
  match_id TEXT REFERENCES matches(id),
  rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- PAYMENT TABLES (Stripe)
-- ============================================================

CREATE TABLE payment_customers (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL UNIQUE REFERENCES users(id),
  stripe_customer_id TEXT UNIQUE NOT NULL,
  billing_email TEXT,
  billing_name TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE transactions (
  id TEXT PRIMARY KEY,
  buyer_user_id TEXT REFERENCES users(id),
  seller_user_id TEXT REFERENCES users(id),
  item_id TEXT REFERENCES items(id),
  match_id TEXT REFERENCES matches(id),
  stripe_payment_intent_id TEXT UNIQUE,
  amount REAL,
  platform_fee REAL DEFAULT 0,
  seller_payout REAL,
  currency TEXT DEFAULT 'usd',
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP
);

-- ============================================================
-- EARLY ACCESS
-- ============================================================

CREATE TABLE early_access (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL UNIQUE REFERENCES users(id),
  signup_number INTEGER NOT NULL,
  granted_plan TEXT DEFAULT 'premium',
  is_lifetime BOOLEAN DEFAULT 1,
  features_granted TEXT,
  enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE promo_config (
  id TEXT PRIMARY KEY,
  promo_name TEXT,
  description TEXT,
  max_slots INTEGER DEFAULT 100,
  slots_claimed INTEGER DEFAULT 0,
  granted_plan TEXT,
  is_lifetime BOOLEAN DEFAULT 1,
  is_active BOOLEAN DEFAULT 1,
  started_at TIMESTAMP,
  ended_at TIMESTAMP
);

-- ============================================================
-- BRAND IDENTITY
-- ============================================================

CREATE TABLE brand_identity (
  id TEXT PRIMARY KEY,
  asset_key TEXT UNIQUE NOT NULL,
  asset_value TEXT NOT NULL,
  description TEXT
);

-- Seed brand tokens
INSERT INTO brand_identity VALUES ('1','primary_color','#0D9488','Deep teal - headers, navigation, buttons');
INSERT INTO brand_identity VALUES ('2','accent_color','#F97316','Warm coral - CTAs, price tags, badges');
INSERT INTO brand_identity VALUES ('3','success_color','#10B981','Emerald green - swipe right, completed trades');
INSERT INTO brand_identity VALUES ('4','danger_color','#EF4444','Red - swipe left, errors, reports');
INSERT INTO brand_identity VALUES ('5','dark_color','#0F172A','Near black - text, backgrounds');
INSERT INTO brand_identity VALUES ('6','font_heading','Inter','Primary heading font');
INSERT INTO brand_identity VALUES ('7','font_price','JetBrains Mono','Monospace for prices');
INSERT INTO brand_identity VALUES ('8','tagline','Swipe. Trade. Score.','App tagline');
INSERT INTO brand_identity VALUES ('9','badge_early_access','#8B5CF6','Early access purple badge');
INSERT INTO brand_identity VALUES ('10','badge_premium','#EAB308','Premium gold badge');

-- ============================================================
-- CATEGORIES SEED DATA
-- ============================================================

INSERT INTO categories VALUES ('electronics','Electronics','📱');
INSERT INTO categories VALUES ('clothing','Clothing','👕');
INSERT INTO categories VALUES ('furniture','Furniture','🛋️');
INSERT INTO categories VALUES ('sports','Sports','⚽');
INSERT INTO categories VALUES ('books','Books','📚');
INSERT INTO categories VALUES ('music','Music','🎵');
INSERT INTO categories VALUES ('games','Games','🎮');
INSERT INTO categories VALUES ('collectibles','Collectibles','🏺');
INSERT INTO categories VALUES ('home','Home & Garden','🏡');
INSERT INTO categories VALUES ('automotive','Automotive','🚗');
INSERT INTO categories VALUES ('toys','Toys','🧸');
INSERT INTO categories VALUES ('art','Art','🎨');
INSERT INTO categories VALUES ('jewelry','Jewelry','💎');
INSERT INTO categories VALUES ('tools','Tools','🔧');
INSERT INTO categories VALUES ('other','Other','📦');

-- Note: Full schema has 115 tables including:
-- auth_accounts, auth_sessions, auth_refresh_entries, pw_reset_requests,
-- email_verifications, payment_methods, subscription_payments, invoices,
-- refunds, payouts, seller_accounts, platform_fees, media_uploads,
-- item_images, profile_images, image_moderation, upload_policies,
-- push_devices, push_notifications, notification_preferences,
-- notification_templates, notification_analytics, scheduled_notifications,
-- onboarding_steps, onboarding_emails, onboarding_templates,
-- catalog_imports, imported_items, nudges, demand_signals,
-- social_shares, share_templates, referral_codes, referrals,
-- referral_rewards, geo_campaigns, geo_campaign_targets,
-- local_density_scores, marketplace_scrape_jobs, scraped_listings,
-- scrape_schedules, user_imports, import_templates, cross_posts,
-- cross_post_templates, cross_post_analytics, auto_cross_post_settings,
-- user_levels, badges, achievements, leaderboards, follows,
-- sharing_prompts, collections, collection_items, daily_swipe_counts,
-- swipe_card_config, recently_viewed, reports, price_history,
-- search_history, user_verification, ai_generated_content,
-- ai_moderation_queue, ai_auto_tags, analytics_events, analytics_daily,
-- analytics_funnel, app_links_config, performance_metrics,
-- swap_stories, swap_story_steps, auto_generated_media,
-- media_templates, content_generation_queue, creator_program,
-- creator_content, pinterest_pins, reddit_previews, viral_streaks,
-- social_preview_cards, share_events, deep_links, embeddable_widgets,
-- seo_pages, seo_sitemaps, seo_keywords, seo_backlinks, seo_traffic,
-- banned_content_rules, prohibited_categories, content_strikes,
-- banned_users, shipping_options, shipments, shipping_addresses,
-- shipping_preferences, delivery_confirmations, and more.