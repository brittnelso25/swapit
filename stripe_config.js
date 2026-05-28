// Stripe Configuration for Swap It
// Web-based Stripe Checkout (compatible with Expo SDK 55)

export const STRIPE_CONFIG = {
  publishableKey: 'pk_test_YOUR_STRIPE_PUBLISHABLE_KEY',
  merchantId: 'merchant.com.swapit',
  urlScheme: 'swapit',
  setReturnUrlSchemeOnAndroid: true,
};

// Subscription Plan Price IDs (from Stripe Dashboard)
export const STRIPE_PRICES = {
  basic_monthly: 'price_BASIC_MONTHLY_ID',      // $1.99/mo
  premium_monthly: 'price_PREMIUM_MONTHLY_ID',  // $9.99/mo
};

// Stripe Checkout URLs (web-based checkout)
export const CHECKOUT_URLS = {
  basic: 'https://checkout.stripe.com/c/pay/YOUR_BASIC_PAYMENT_LINK',
  premium: 'https://checkout.stripe.com/c/pay/YOUR_PREMIUM_PAYMENT_LINK',
  success: 'swapit://subscription/success',
  cancel: 'swapit://subscription/cancel',
};

// Platform Fee: 0% (no commission - subscription only revenue)
export const PLATFORM_FEE_PERCENT = 0;

// Trial Configuration
export const TRIAL_CONFIG = {
  basic: {
    trialDays: 3,
    autoChargeAfterTrial: true,
    priceMonthly: 1.99,
  }
};

// Stripe Connect for seller payouts
export const CONNECT_CONFIG = {
  returnUrl: 'swapit://connect/return',
  refreshUrl: 'swapit://connect/refresh',
};

// Initialize Stripe
import { initStripe } from '@stripe/stripe-react-native';

export const initializeStripe = async () => {
  await initStripe({
    publishableKey: STRIPE_CONFIG.publishableKey,
    merchantIdentifier: STRIPE_CONFIG.merchantId,
    urlScheme: STRIPE_CONFIG.urlScheme,
    setReturnUrlSchemeOnAndroid: STRIPE_CONFIG.setReturnUrlSchemeOnAndroid,
  });
};
