import React, { useState, useEffect } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  CheckCircle2,
  MessageCircle,
  Send,
  Sparkles,
  LogOut,
  ArrowRight,
  Flame,
  Receipt,
} from 'lucide-react';
import { CUSTOMIZATION_ADDONS, MENU_PRODUCTS } from '../data/menuData';
import { dbService } from '../services/dbService';
import { useShop } from '../context/ShopContext';

export default function ModalsAndDrawers() {
  const {
    currency,
    setCurrency,
    formatPrice,
    cart,
    cartTotals,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    isCartOpen,
    setIsCartOpen,
    isNavDrawerOpen,
    setIsNavDrawerOpen,
    isAuthModalOpen,
    setIsAuthModalOpen,
    selectedProduct,
    setSelectedProduct,
    user,
    handleLoginSignup,
    handleLogout,
    toastMessage,
  } = useShop();

  // --- Product Customization Modal State ---
  const [qty, setQty] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (selectedProduct) {
      setQty(1);
      setSelectedAddons([]);
      setNotes('');
    }
  }, [selectedProduct]);

  const toggleAddon = (addon) => {
    setSelectedAddons((prev) =>
      prev.some((a) => a.id === addon.id)
        ? prev.filter((a) => a.id !== addon.id)
        : [...prev, addon]
    );
  };

  // --- Cart Checkout State ---
  const [orderType, setOrderType] = useState('delivery');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [placedOrder, setPlacedOrder] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [showOrderHistory, setShowOrderHistory] = useState(false);

  useEffect(() => {
    if (user) {
      setCustomerName((prev) => prev || user.name || '');
      setCustomerPhone((prev) => prev || user.phone || '');
    }
  }, [user]);

  useEffect(() => {
    if (isCartOpen) {
      dbService.getOrders().then(setRecentOrders);
    } else {
      setPlacedOrder(null);
      setShowOrderHistory(false);
    }
  }, [isCartOpen]);

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const orderDoc = await dbService.createOrder({
      customer: {
        name: customerName,
        phone: customerPhone,
        email: user?.email || null,
        address: orderType === 'delivery' ? deliveryAddress : 'Colombo 07 Flagship Pickup',
      },
      orderType,
      currency,
      items: cart,
      totals: cartTotals,
    });

    setPlacedOrder(orderDoc);
    clearCart();
    const updatedOrders = await dbService.getOrders();
    setRecentOrders(updatedOrders);
  };

  // --- Auth Modal State ---
  const [authMode, setAuthMode] = useState('signup');
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPhone, setAuthPhone] = useState('');

  const submitAuth = (e) => {
    e.preventDefault();
    if (!authEmail.trim()) return;
    handleLoginSignup({
      name: authName.trim(),
      email: authEmail.trim(),
      phone: authPhone.trim(),
    });
  };

  // --- Bottom-Right Floating Chat Concierge State (Matches speech bubble icon in video!) ---
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Ayubowan! Welcome to Ceylon Bun Co. Craving fiery Sri Lankan spice, rich melted cheese, or coastal crab?',
      recommendedId: 'cbc_prod_001',
    },
  ]);

  const sendChatMessage = (customPrompt) => {
    const text = (customPrompt ?? chatInput).trim();
    if (!text) return;
    setChatInput('');

    const lower = text.toLowerCase();
    let reply = {
      role: 'bot',
      text: 'Our #1 guest obsession is The Signature Crave Brioche Dog—24h butter brioche, hardwood-grilled link, torched cheddar, mustard & crispy shallots!',
      recommendedId: 'cbc_prod_001',
    };

    if (lower.includes('spicy') || lower.includes('fire') || lower.includes('hot') || lower.includes('seeni')) {
      reply = {
        role: 'bot',
        text: 'For bold Colombo heat, go straight for our Colombo Fire Seeni Sambol Dog with kochchi chili aioli and crispy curry leaves!',
        recommendedId: 'cbc_prod_002',
      };
    } else if (lower.includes('crab') || lower.includes('seafood') || lower.includes('fish')) {
      reply = {
        role: 'bot',
        text: 'You will love the Jaffna Butter Crab Brioche Roll—Lagoon blue swimmer crab tossed in roasted curry-leaf butter!',
        recommendedId: 'cbc_prod_004',
      };
    } else if (lower.includes('veg') || lower.includes('plant')) {
      reply = {
        role: 'bot',
        text: 'Try our 8-Hour Smoked Polos (young Ceylon jackfruit) Pulled Brioche Bun—100% plant-crafted and topped with crispy shallots!',
        recommendedId: 'cbc_prod_009',
      };
    } else if (lower.includes('sweet') || lower.includes('cinnamon') || lower.includes('dessert')) {
      reply = {
        role: 'bot',
        text: 'Fresh from the oven: our Ceylon Alba Cinnamon Glaze Bun swirled with wild kithul treacle and roasted cashews!',
        recommendedId: 'cbc_prod_007',
      };
    }

    setMessages((prev) => [...prev, { role: 'user', text }, reply]);
  };

  return (
    <>
      {/* =====================================================================
          1. LEFT SLIDE-OUT NAVIGATION DRAWER (Triggered by top-left `≡ Menu`)
      ===================================================================== */}
      {isNavDrawerOpen && (
        <div className="fixed inset-0 z-[70] flex">
          <div
            onClick={() => setIsNavDrawerOpen(false)}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />
          <aside className="relative z-10 w-full max-w-[380px] bg-[#1F150E] text-[#F5EDE0] h-full p-7 flex flex-col justify-between overflow-y-auto shadow-2xl">
            <div className="space-y-8">
              <div className="flex items-center justify-between border-b border-[#F5EDE0]/12 pb-5">
                <span className="font-display font-bold text-2xl leading-[0.9] uppercase">
                  CEYLON BUN CO<span className="text-[#F2A922]">.</span>
                </span>
                <button
                  onClick={() => setIsNavDrawerOpen(false)}
                  className="p-2 rounded-full hover:bg-[#F5EDE0]/10"
                  aria-label="Close menu drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="space-y-2">
                {[
                  { label: '01 · Interactive Showcase', href: '#top' },
                  { label: '02 · Bakery & Grill Menu', href: '#menu' },
                  { label: '03 · Anatomy & Craft Studio', href: '#craft' },
                  { label: '04 · Ceylon Ingredients', href: '#ingredients' },
                  { label: '05 · Story & Flagship Stores', href: '#story' },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsNavDrawerOpen(false)}
                    className="flex items-center justify-between py-3.5 px-4 rounded-2xl hover:bg-[#332215] text-[17px] font-serif font-semibold transition"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#F2A922]" />
                  </a>
                ))}
              </nav>

              <div className="p-5 rounded-2xl bg-[#2D1E14] border border-[#F2A922]/25 space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#F2A922]">
                  Colombo 07 Flagship
                </p>
                <p className="text-sm text-[#F5EDE0]/85">42 Ward Place, Cinnamon Gardens</p>
                <p className="text-xs text-[#F5EDE0]/60">Open Daily · 10:00 AM – 11:30 PM</p>
              </div>
            </div>

            <div className="pt-6 border-t border-[#F5EDE0]/12 flex items-center justify-between">
              <span className="text-xs text-[#F5EDE0]/60 font-mono">Display Currency</span>
              <div className="inline-flex rounded-full p-1 bg-[#2D1E14]">
                {['LKR', 'USD'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setCurrency(c)}
                    className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
                      currency === c ? 'bg-[#F2A922] text-[#1F160F]' : 'text-[#F5EDE0]/70'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* =====================================================================
          2. PRODUCT DETAIL & CUSTOMIZATION MODAL
      ===================================================================== */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center p-4">
          <div
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
          />
          <div className="relative z-10 w-full max-w-2xl bg-[#FAF5EC] text-[#2B2118] rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
            <div className="relative h-60 sm:h-72 bg-[#261911] shrink-0">
              <img
                src={selectedProduct.image}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    selectedProduct.fallbackImage || '/assets/hero-plated-card.jpg';
                }}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#1F160F]/80 text-[#F5EDE0] flex items-center justify-center hover:bg-[#1F160F]"
                aria-label="Close customization modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#D95D1E] font-bold">
                    {selectedProduct.tag || 'Artisan Creation'} · {selectedProduct.calories}
                  </span>
                  <span className="font-bold text-xl text-[#2B2118]">
                    {formatPrice(selectedProduct.priceUSD, selectedProduct.priceLKR)}
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2B2118]">
                  {selectedProduct.name}
                </h3>
                <p className="text-[14.5px] text-[#5C4938] mt-2 leading-relaxed">
                  {selectedProduct.description}
                </p>
              </div>

              {/* Core Ingredients Pills */}
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#5C4938] font-bold mb-2.5">
                  Crafted With
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.ingredients.map((ing, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-[#EADAC3]/75 text-[#2B2118] text-xs font-medium"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              {/* Extra Add-ons */}
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#5C4938] font-bold mb-2.5">
                  Optional Chef Upgrades
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {CUSTOMIZATION_ADDONS.map((addon) => {
                    const checked = selectedAddons.some((a) => a.id === addon.id);
                    return (
                      <button
                        type="button"
                        key={addon.id}
                        onClick={() => toggleAddon(addon)}
                        className={`p-3 rounded-2xl border text-left flex items-center justify-between transition ${
                          checked
                            ? 'bg-[#2B2118] text-[#F5EDE0] border-[#2B2118]'
                            : 'bg-[#F5EDE0] text-[#2B2118] border-[#2B2118]/15 hover:border-[#2B2118]/40'
                        }`}
                      >
                        <span className="text-xs font-semibold pr-2">{addon.name}</span>
                        <span className="text-xs font-mono shrink-0 text-[#F2A922] font-bold">
                          +{formatPrice(addon.priceUSD, addon.priceLKR)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Kitchen Notes */}
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#5C4938] font-bold mb-2">
                  Grill &amp; Spice Preference (Optional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Extra toasted bun, kochchi on the side..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F5EDE0] border border-[#2B2118]/20 text-sm focus:outline-none focus:border-[#2B2118]"
                />
              </div>

              {/* Quantity + Add CTA */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div className="inline-flex items-center justify-between bg-[#EADAC3] rounded-full px-3 py-1.5 sm:w-36">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-full bg-[#FAF5EC] flex items-center justify-center"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-bold text-base">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="w-8 h-8 rounded-full bg-[#FAF5EC] flex items-center justify-center"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(selectedProduct, qty, selectedAddons, notes);
                    setSelectedProduct(null);
                  }}
                  className="flex-1 py-3.5 px-6 rounded-full bg-[#2B2118] hover:bg-[#D95D1E] text-[#F5EDE0] font-bold text-sm transition shadow-lg"
                >
                  Add {qty} to Order ·{' '}
                  {formatPrice(
                    (selectedProduct.priceUSD +
                      selectedAddons.reduce((s, a) => s + a.priceUSD, 0)) *
                      qty,
                    (selectedProduct.priceLKR +
                      selectedAddons.reduce((s, a) => s + a.priceLKR, 0)) *
                      qty
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          3. SLIDE-OUT ORDER BAG & CHECKOUT DRAWER
      ===================================================================== */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[75] flex justify-end">
          <div
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />
          <aside className="relative z-10 w-full max-w-[440px] bg-[#FAF5EC] text-[#2B2118] h-full flex flex-col shadow-2xl">
            <div className="p-6 border-b border-[#2B2118]/12 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#D95D1E]" />
                <h3 className="font-serif text-xl font-bold">Your Ceylon Bun Order</h3>
              </div>
              <div className="flex items-center gap-2">
                {recentOrders.length > 0 && (
                  <button
                    onClick={() => setShowOrderHistory((v) => !v)}
                    className="px-3 py-1 rounded-full bg-[#EADAC3] text-xs font-semibold flex items-center gap-1"
                  >
                    <Receipt className="w-3.5 h-3.5" />
                    <span>{showOrderHistory ? 'Bag' : `Orders (${recentOrders.length})`}</span>
                  </button>
                )}
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full hover:bg-[#EADAC3]"
                  aria-label="Close order bag"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {showOrderHistory ? (
                <div className="space-y-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#5C4938] font-bold">
                    Recent Orders (Saved in Local Store · MongoDB Schema)
                  </h4>
                  {recentOrders.map((ord) => (
                    <div
                      key={ord._id}
                      className="p-4 rounded-2xl bg-[#F5EDE0] border border-[#2B2118]/12 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-[#D95D1E]">
                          {ord.orderNumber}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#2B2118] text-[#F5EDE0] text-[10px] font-mono uppercase">
                          {ord.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#5C4938]">
                        {ord.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
                      </p>
                      <p className="text-sm font-bold">
                        {formatPrice(ord.totals.usd, ord.totals.lkr)} · {ord.orderType}
                      </p>
                    </div>
                  ))}
                </div>
              ) : placedOrder ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#2B2118] text-[#F2A922] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#D95D1E] font-bold">
                    Order Confirmed · {placedOrder.orderNumber}
                  </p>
                  <h4 className="font-serif text-3xl font-bold">The Grill Is Fired Up!</h4>
                  <p className="text-sm text-[#5C4938] max-w-xs mx-auto leading-relaxed">
                    Thank you, <strong>{placedOrder.customer.name}</strong>! Your fresh brioche order is being toasted and seared right now.
                  </p>
                  <div className="p-4 rounded-2xl bg-[#F5EDE0] text-left text-xs font-mono space-y-1 text-[#5C4938]">
                    <div>Document _id: {placedOrder._id}</div>
                    <div>Mode: {placedOrder.orderType.toUpperCase()}</div>
                    <div>Destination: {placedOrder.customer.address}</div>
                  </div>
                  <button
                    onClick={() => setPlacedOrder(null)}
                    className="px-7 py-3 rounded-full bg-[#2B2118] text-[#F5EDE0] text-sm font-semibold"
                  >
                    Start Another Order
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <ShoppingBag className="w-12 h-12 text-[#5C4938]/40 mx-auto" />
                  <p className="font-serif text-2xl font-bold">Your order bag is empty</p>
                  <p className="text-sm text-[#5C4938]">
                    Add our Showcase Signature Crave Dog or explore freshly baked Ceylon buns.
                  </p>
                  <button
                    onClick={() => {
                      addToCart(MENU_PRODUCTS[0], 1);
                    }}
                    className="px-6 py-3 rounded-full bg-[#2B2118] text-[#F5EDE0] text-xs font-semibold"
                  >
                    + Add Showcase Signature Dog
                  </button>
                </div>
              ) : (
                <>
                  {/* Cart Items */}
                  <div className="space-y-3.5">
                    {cart.map((item) => (
                      <div
                        key={item.cartItemId}
                        className="p-3.5 rounded-2xl bg-[#F5EDE0] border border-[#2B2118]/10 flex gap-3.5"
                      >
                        <img
                          src={item.image}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src =
                              item.fallbackImage || '/assets/hero-plated-card.jpg';
                          }}
                          alt={item.name}
                          className="w-20 h-20 rounded-xl object-cover shrink-0 bg-[#2B1D14]"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-serif font-bold text-[15px] leading-snug truncate">
                              {item.name}
                            </h4>
                            <button
                              onClick={() => removeFromCart(item.cartItemId)}
                              className="text-[#5C4938] hover:text-red-600 p-0.5"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          {item.addons.length > 0 && (
                            <p className="text-[11px] text-[#D95D1E] font-medium mt-0.5">
                              + {item.addons.map((a) => a.name).join(', ')}
                            </p>
                          )}
                          {item.notes && (
                            <p className="text-[11px] text-[#5C4938] italic mt-0.5">
                              “{item.notes}”
                            </p>
                          )}

                          <div className="mt-2.5 flex items-center justify-between">
                            <span className="font-bold text-sm">
                              {formatPrice(
                                (item.priceUSD +
                                  item.addons.reduce((s, a) => s + a.priceUSD, 0)) *
                                  item.quantity,
                                (item.priceLKR +
                                  item.addons.reduce((s, a) => s + a.priceLKR, 0)) *
                                  item.quantity
                              )}
                            </span>
                            <div className="inline-flex items-center gap-2 bg-[#FAF5EC] rounded-full px-2 py-0.5 border border-[#2B2118]/12">
                              <button
                                onClick={() => updateCartQuantity(item.cartItemId, -1)}
                                className="p-1"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-bold">{item.quantity}</span>
                              <button
                                onClick={() => updateCartQuantity(item.cartItemId, 1)}
                                className="p-1"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Checkout Form */}
                  <form onSubmit={handleCheckoutSubmit} className="space-y-4 pt-4 border-t border-[#2B2118]/12">
                    <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-[#EADAC3]">
                      {['delivery', 'pickup'].map((mode) => (
                        <button
                          type="button"
                          key={mode}
                          onClick={() => setOrderType(mode)}
                          className={`py-2 rounded-full text-xs font-bold capitalize transition ${
                            orderType === mode
                              ? 'bg-[#2B2118] text-[#F5EDE0]'
                              : 'text-[#2B2118]/75'
                          }`}
                        >
                          {mode === 'delivery' ? 'Hot Delivery' : 'Flagship Pickup'}
                        </button>
                      ))}
                    </div>

                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your Full Name"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F5EDE0] border border-[#2B2118]/20 text-sm"
                    />
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Mobile Number (+94 7X XXX XXXX)"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F5EDE0] border border-[#2B2118]/20 text-sm"
                    />
                    {orderType === 'delivery' && (
                      <input
                        type="text"
                        required
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="Delivery Street & Area (Colombo / Suburbs)"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#F5EDE0] border border-[#2B2118]/20 text-sm"
                      />
                    )}

                    <div className="p-4 rounded-2xl bg-[#EADAC3]/65 space-y-1.5 text-sm">
                      <div className="flex justify-between font-bold text-base text-[#2B2118]">
                        <span>Total Due</span>
                        <span>{formatPrice(cartTotals.usd, cartTotals.lkr)}</span>
                      </div>
                      <p className="text-[11px] text-[#5C4938]">
                        Includes fresh thermal brioche packaging · Pay on delivery or card at counter
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-full bg-[#2B2118] hover:bg-[#D95D1E] text-[#F5EDE0] font-bold text-sm transition shadow-lg"
                    >
                      Place Fresh Order · {formatPrice(cartTotals.usd, cartTotals.lkr)}
                    </button>
                  </form>
                </>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* =====================================================================
          4. SIGN UP / CRAVE LOYALTY CLUB MODAL (Triggered by Navbar `Sign Up`)
      ===================================================================== */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <div
            onClick={() => setIsAuthModalOpen(false)}
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
          />
          <div className="relative z-10 w-full max-w-md bg-[#FAF5EC] text-[#2B2118] rounded-3xl p-7 sm:p-8 shadow-2xl">
            <button
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#EADAC3]"
              aria-label="Close sign up modal"
            >
              <X className="w-5 h-5" />
            </button>

            {user ? (
              <div className="space-y-5 text-center py-2">
                <div className="w-14 h-14 rounded-full bg-[#2B2118] text-[#F2A922] flex items-center justify-center mx-auto">
                  <Sparkles className="w-7 h-7" />
                </div>
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#D95D1E] font-bold">
                    {user.tier}
                  </span>
                  <h3 className="font-serif text-2xl font-bold mt-1">{user.name}</h3>
                  <p className="text-xs text-[#5C4938]">{user.email}</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#2B2118] text-[#F5EDE0] flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#F5EDE0]/70">
                    Crave Balance
                  </span>
                  <span className="text-2xl font-bold text-[#F2A922]">
                    {user.loyaltyPoints} pts
                  </span>
                </div>

                <button
                  onClick={() => {
                    handleLogout();
                    setIsAuthModalOpen(false);
                  }}
                  className="w-full py-3 rounded-full border border-[#2B2118]/25 text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#EADAC3]"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D95D1E] font-bold">
                    CEYLON BUN CO. CLUB
                  </p>
                  <h3 className="font-serif text-3xl font-bold mt-1">
                    {authMode === 'signup' ? 'Join Built-To-Crave' : 'Welcome Back'}
                  </h3>
                  <p className="text-xs text-[#5C4938] mt-1">
                    Unlock 250 complimentary Crave Points and priority hot-batch ordering.
                  </p>
                </div>

                <div className="grid grid-cols-2 p-1 rounded-full bg-[#EADAC3]">
                  <button
                    type="button"
                    onClick={() => setAuthMode('signup')}
                    className={`py-2 rounded-full text-xs font-bold ${
                      authMode === 'signup' ? 'bg-[#2B2118] text-[#F5EDE0]' : 'text-[#2B2118]/70'
                    }`}
                  >
                    Sign Up
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthMode('signin')}
                    className={`py-2 rounded-full text-xs font-bold ${
                      authMode === 'signin' ? 'bg-[#2B2118] text-[#F5EDE0]' : 'text-[#2B2118]/70'
                    }`}
                  >
                    Sign In
                  </button>
                </div>

                <form onSubmit={submitAuth} className="space-y-3.5">
                  {authMode === 'signup' && (
                    <input
                      type="text"
                      required
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5EDE0] border border-[#2B2118]/20 text-sm"
                    />
                  )}
                  <input
                    type="email"
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full px-4 py-3 rounded-xl bg-[#F5EDE0] border border-[#2B2118]/20 text-sm"
                  />
                  {authMode === 'signup' && (
                    <input
                      type="tel"
                      value={authPhone}
                      onChange={(e) => setAuthPhone(e.target.value)}
                      placeholder="Mobile Number (Optional)"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5EDE0] border border-[#2B2118]/20 text-sm"
                    />
                  )}
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[#2B2118] hover:bg-[#D95D1E] text-[#F5EDE0] font-bold text-sm transition shadow-md"
                  >
                    {authMode === 'signup' ? 'Create Account (+250 Pts)' : 'Continue'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =====================================================================
          5. FLOATING BOTTOM-RIGHT CONCIERGE BUTTON (Exact match to video!)
      ===================================================================== */}
      <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
        {isChatOpen && (
          <div className="w-[330px] sm:w-[360px] bg-[#FAF5EC] text-[#2B2118] rounded-3xl shadow-2xl border border-[#2B2118]/15 overflow-hidden">
            <div className="bg-[#2B2118] text-[#F5EDE0] px-5 py-4 flex items-center justify-between">
              <div>
                <p className="font-serif font-bold text-base">Ceylon Bun Concierge</p>
                <p className="text-[11px] text-[#F2A922] font-mono">Live Craving Pairing</p>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 h-[250px] overflow-y-auto space-y-3 bg-[#F5EDE0]/60">
              {messages.map((m, idx) => {
                const recItem = m.recommendedId
                  ? MENU_PRODUCTS.find((p) => p._id === m.recommendedId)
                  : null;
                return (
                  <div
                    key={idx}
                    className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed max-w-[85%] ${
                        m.role === 'user'
                          ? 'bg-[#2B2118] text-[#F5EDE0]'
                          : 'bg-[#FAF5EC] text-[#2B2118] border border-[#2B2118]/12'
                      }`}
                    >
                      {m.text}
                    </div>
                    {recItem && (
                      <button
                        onClick={() => addToCart(recItem, 1)}
                        className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2A922] text-[#1F160F] text-[11px] font-bold shadow-xs hover:bg-[#FFBA38]"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Add {recItem.name.split(' ').slice(0, 3).join(' ')}</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quick Suggestion Chips */}
            <div className="px-3 py-2 bg-[#FAF5EC] border-t border-[#2B2118]/10 flex gap-1.5 overflow-x-auto no-scrollbar">
              {['Spicy Seeni', 'Jaffna Crab', 'Plant Polos', 'Sweet Cinnamon'].map((chip) => (
                <button
                  key={chip}
                  onClick={() => sendChatMessage(chip)}
                  className="shrink-0 px-2.5 py-1 rounded-full bg-[#EADAC3] text-[11px] font-semibold text-[#2B2118] hover:bg-[#2B2118] hover:text-[#F5EDE0] transition"
                >
                  {chip}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendChatMessage();
              }}
              className="p-2.5 bg-[#FAF5EC] border-t border-[#2B2118]/10 flex gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask for a bun recommendation..."
                className="flex-1 px-3.5 py-2 rounded-full bg-[#F5EDE0] text-xs focus:outline-none"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-full bg-[#2B2118] text-[#F5EDE0] flex items-center justify-center shrink-0"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}

        <button
          onClick={() => setIsChatOpen((o) => !o)}
          className="w-13 h-13 w-[52px] h-[52px] rounded-full bg-[#2B2118] hover:bg-[#3F3023] text-[#F5EDE0] shadow-[0_8px_24px_rgba(0,0,0,0.35)] border border-[#F5EDE0]/15 flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
          aria-label="Open Ceylon Bun Co. chat concierge"
        >
          <MessageCircle className="w-5 h-5" />
        </button>
      </div>

      {/* =====================================================================
          6. LIVE TOAST NOTIFICATION
      ===================================================================== */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] px-5 py-3 rounded-full bg-[#1F160F] text-[#F5EDE0] text-xs sm:text-sm font-semibold shadow-2xl border border-[#F2A922]/40 flex items-center gap-2.5">
          <Sparkles className="w-4 h-4 text-[#F2A922] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}
