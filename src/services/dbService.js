/**
 * Ceylon Bun Co. — Database & API Service Layer (MongoDB-Ready Architecture)
 *
 * Phase 1 (Current): Uses structured local persistence (`localStorage`) mirroring exact
 * MongoDB collection documents (`products`, `orders`, `users`, `subscribers`).
 * Phase 2 (Next): Flip `USE_REMOTE_MONGODB_API = true` once Express + Mongoose (`mongodb://...`)
 * server is connected on `/api`. Zero UI component changes required!
 */

import { MENU_PRODUCTS } from '../data/menuData';

const USE_REMOTE_MONGODB_API = false;
const API_BASE = '/api';

const STORAGE_KEYS = {
  CART: 'cbc_cart_v1',
  ORDERS: 'cbc_orders_v1',
  USER: 'cbc_user_v1',
  SUBSCRIBERS: 'cbc_subscribers_v1',
};

function generateObjectId() {
  const timestamp = Math.floor(Date.now() / 1000).toString(16).padStart(8, '0');
  const randomHex = Array.from({ length: 16 }, () =>
    Math.floor(Math.random() * 16).toString(16)
  ).join('');
  return `${timestamp}${randomHex}`;
}

export const dbService = {
  async getProducts(category = 'all') {
    if (USE_REMOTE_MONGODB_API) {
      const res = await fetch(`${API_BASE}/products?category=${encodeURIComponent(category)}`);
      return res.json();
    }
    if (category === 'all') return MENU_PRODUCTS;
    return MENU_PRODUCTS.filter((p) => p.category === category);
  },

  async createOrder(orderPayload) {
    if (USE_REMOTE_MONGODB_API) {
      const res = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });
      return res.json();
    }
    const orderDoc = {
      _id: generateObjectId(),
      orderNumber: `CBC-${Math.floor(100000 + Math.random() * 900000)}`,
      status: 'confirmed',
      ...orderPayload,
      createdAt: new Date().toISOString(),
    };
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify([orderDoc, ...existing]));
    return orderDoc;
  },

  async getOrders() {
    if (USE_REMOTE_MONGODB_API) {
      const res = await fetch(`${API_BASE}/orders`);
      return res.json();
    }
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
  },

  async registerOrLoginUser(userPayload) {
    if (USE_REMOTE_MONGODB_API) {
      const res = await fetch(`${API_BASE}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userPayload),
      });
      return res.json();
    }
    const userDoc = {
      _id: generateObjectId(),
      name: userPayload.name || userPayload.email.split('@')[0],
      email: userPayload.email,
      phone: userPayload.phone || '',
      loyaltyPoints: 250, // Welcome bonus points
      tier: 'Founding Crave Member',
      joinedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userDoc));
    return userDoc;
  },

  getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || 'null');
    } catch {
      return null;
    }
  },

  logoutUser() {
    localStorage.removeItem(STORAGE_KEYS.USER);
  },

  async subscribeNewsletter(email) {
    if (USE_REMOTE_MONGODB_API) {
      const res = await fetch(`${API_BASE}/subscribers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      return res.json();
    }
    const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.SUBSCRIBERS) || '[]');
    const doc = { _id: generateObjectId(), email, subscribedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEYS.SUBSCRIBERS, JSON.stringify([doc, ...list]));
    return doc;
  },
};
