import React, { createContext, useContext, useState, useEffect } from 'react';
import { dbService } from '../services/dbService';

const ShopContext = createContext(null);

export function ShopProvider({ children }) {
  const [currency, setCurrency] = useState('LKR'); // Toggleable between 'LKR' and 'USD'
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cbc_cart_v1') || '[]');
    } catch {
      return [];
    }
  });
  const [user, setUser] = useState(() => dbService.getCurrentUser());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isNavDrawerOpen, setIsNavDrawerOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    localStorage.setItem('cbc_cart_v1', JSON.stringify(cart));
  }, [cart]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const formatPrice = (priceUSD, priceLKR) => {
    if (currency === 'LKR') {
      return `Rs. ${Math.round(priceLKR).toLocaleString()}`;
    }
    return `$${priceUSD.toFixed(2)}`;
  };

  const addToCart = (product, quantity = 1, addons = [], notes = '') => {
    const addonKey = addons.map((a) => a.id).sort().join('|');
    const cartItemId = `${product._id}__${addonKey}__${notes.trim()}`;

    setCart((prev) => {
      const idx = prev.findIndex((item) => item.cartItemId === cartItemId);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
        return updated;
      }
      return [
        ...prev,
        {
          cartItemId,
          productId: product._id,
          name: product.name,
          image: product.image,
          fallbackImage: product.fallbackImage,
          priceUSD: product.priceUSD,
          priceLKR: product.priceLKR,
          addons,
          notes: notes.trim(),
          quantity,
        },
      ];
    });

    showToast(`Added "${product.name}" to your order`);
  };

  const updateCartQuantity = (cartItemId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (cartItemId) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartTotals = cart.reduce(
    (acc, item) => {
      const addonsUSD = item.addons.reduce((s, a) => s + a.priceUSD, 0);
      const addonsLKR = item.addons.reduce((s, a) => s + a.priceLKR, 0);
      acc.usd += (item.priceUSD + addonsUSD) * item.quantity;
      acc.lkr += (item.priceLKR + addonsLKR) * item.quantity;
      return acc;
    },
    { usd: 0, lkr: 0 }
  );

  const handleLoginSignup = async (payload) => {
    const savedUser = await dbService.registerOrLoginUser(payload);
    setUser(savedUser);
    setIsAuthModalOpen(false);
    showToast(`Welcome to Ceylon Bun Co., ${savedUser.name}! (+250 Crave Points)`);
  };

  const handleLogout = () => {
    dbService.logoutUser();
    setUser(null);
    showToast('Signed out of Ceylon Bun Co.');
  };

  return (
    <ShopContext.Provider
      value={{
        currency,
        setCurrency,
        formatPrice,
        cart,
        cartCount,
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
        showToast,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside ShopProvider');
  return ctx;
}
