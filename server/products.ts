/**
 * Product Configuration for Shoulder Exercises Guide
 * 
 * Defines all available products with pricing for both one-time purchases
 * and monthly subscriptions. Stripe product and price IDs are managed
 * through the Stripe Dashboard.
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  category: 'basic' | 'professional' | 'bundle';
  type: 'one-time' | 'subscription';
  price: number;
  currency: 'usd';
  stripeProductId?: string;
  stripePriceId?: string;
  features: string[];
  targetAudience: string;
}

export const products: Product[] = [
  // One-Time Purchase: Basic Guide
  {
    id: 'basic-onetime',
    name: 'Shoulder Exercises Guide',
    description: 'Complete PDF guide with 10 illustrated shoulder exercises for seniors',
    category: 'basic',
    type: 'one-time',
    price: 4.99,
    currency: 'usd',
    features: [
      '10 illustrated shoulder exercises',
      'Step-by-step instructions',
      'Safety precautions guide',
      'PDF download',
      'Print-ready format'
    ],
    targetAudience: 'Individual seniors and budget-conscious users'
  },

  // Monthly Subscription: Basic Guide
  {
    id: 'basic-monthly',
    name: 'Shoulder Exercises Guide - Monthly',
    description: 'Monthly subscription to the complete shoulder exercises guide with updates',
    category: 'basic',
    type: 'subscription',
    price: 2.99,
    currency: 'usd',
    features: [
      '10 illustrated shoulder exercises',
      'Step-by-step instructions',
      'Safety precautions guide',
      'PDF download',
      'Print-ready format',
      'Monthly updates and tips'
    ],
    targetAudience: 'Individual seniors seeking ongoing support'
  },

  // One-Time Purchase: Professional Guide
  {
    id: 'professional-onetime',
    name: 'Professional Edition - Shoulder Exercises',
    description: 'Professional edition with institutional use rights for clinics and healthcare providers',
    category: 'professional',
    type: 'one-time',
    price: 14.99,
    currency: 'usd',
    features: [
      '10 illustrated shoulder exercises',
      'Step-by-step instructions',
      'Safety precautions guide',
      'Professional-grade PDF',
      'Institutional use rights',
      'Bulk printing license',
      'Healthcare provider resources'
    ],
    targetAudience: 'Physical therapy clinics, healthcare providers, and institutions'
  },

  // Monthly Subscription: Professional Guide
  {
    id: 'professional-monthly',
    name: 'Professional Edition - Monthly',
    description: 'Monthly professional subscription with updates and institutional resources',
    category: 'professional',
    type: 'subscription',
    price: 7.99,
    currency: 'usd',
    features: [
      '10 illustrated shoulder exercises',
      'Step-by-step instructions',
      'Safety precautions guide',
      'Professional-grade PDF',
      'Institutional use rights',
      'Bulk printing license',
      'Healthcare provider resources',
      'Monthly updates and new content'
    ],
    targetAudience: 'Professional institutions with ongoing needs'
  },

  // One-Time Purchase: Premium Bundle
  {
    id: 'bundle-onetime',
    name: 'Premium Bundle - Complete Wellness Package',
    description: 'Complete package with main guide, bonus exercises, workout logs, and email support',
    category: 'bundle',
    type: 'one-time',
    price: 19.99,
    currency: 'usd',
    features: [
      '10 illustrated shoulder exercises',
      'Bonus exercises (neck, back, hip)',
      'Printable workout logs',
      'Progress tracking templates',
      'Step-by-step instructions',
      'Safety precautions guide',
      'Email support and tips',
      'PDF and printable formats',
      'Lifetime access'
    ],
    targetAudience: 'Seniors seeking a comprehensive wellness program'
  },

  // Monthly Subscription: Premium Bundle
  {
    id: 'bundle-monthly',
    name: 'Premium Bundle - Monthly',
    description: 'Monthly premium subscription with all guides, bonus content, and ongoing support',
    category: 'bundle',
    type: 'subscription',
    price: 9.99,
    currency: 'usd',
    features: [
      '10 illustrated shoulder exercises',
      'Bonus exercises (neck, back, hip)',
      'Printable workout logs',
      'Progress tracking templates',
      'Step-by-step instructions',
      'Safety precautions guide',
      'Email support and tips',
      'PDF and printable formats',
      'Monthly new exercises and content',
      'Priority email support'
    ],
    targetAudience: 'Seniors seeking comprehensive ongoing wellness support'
  }
];

/**
 * Helper function to get product by ID
 */
export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

/**
 * Helper function to get all products by category
 */
export function getProductsByCategory(category: 'basic' | 'professional' | 'bundle'): Product[] {
  return products.filter(p => p.category === category);
}

/**
 * Helper function to get all one-time purchase products
 */
export function getOneTimePurchases(): Product[] {
  return products.filter(p => p.type === 'one-time');
}

/**
 * Helper function to get all subscription products
 */
export function getSubscriptions(): Product[] {
  return products.filter(p => p.type === 'subscription');
}

/**
 * Helper function to format price for display
 */
export function formatPrice(price: number, currency: string = 'usd'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(price);
}
