import React, { createContext, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../helpers/apiClient.js';
import { TRANSLATIONS } from '../constants/translations.js';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [lang, setLang] = useState(() => localStorage.getItem('ems_lang') || 'en');
  const [city, setCity] = useState('Machilipatnam');
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ems_cart') || '[]');
    } catch {
      return [];
    }
  });
  const [activeTab, setActiveTab] = useState('home');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  useEffect(() => {
    localStorage.setItem('ems_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('ems_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const token = localStorage.getItem('ems_token');
    if (!token) {
      setAuthReady(true);
      return;
    }
    apiRequest('/auth/me')
      .then((data) => setUser(data.user))
      .catch(() => {
        localStorage.removeItem('ems_token');
        setUser(null);
      })
      .finally(() => setAuthReady(true));
  }, []);

  function notify(message, type = 'success') {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2900 ? null : prev));
    }, 3000);
  }

  function loginSuccess(token, userData) {
    localStorage.setItem('ems_token', token);
    setUser(userData);
    setAuthModalOpen(false);
    notify(`Welcome, ${userData.name}!`);
  }

  function logout() {
    localStorage.removeItem('ems_token');
    setUser(null);
    setActiveTab('home');
    notify('Signed out successfully.', 'info');
  }

  function addToCart(service) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === service.id);
      if (existing) {
        return prev.map((item) =>
          item.id === service.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...service, quantity: 1 }];
    });
    notify(`Added "${service.title}" to booking cart`);
  }

  function updateQty(serviceId, delta) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === serviceId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function clearCart() {
    setCart([]);
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  const cartPlatformFee = cart.reduce((sum, item) => sum + Number(item.platform_fee) * item.quantity, 0);
  const cartPartnerEarning = cart.reduce((sum, item) => sum + Number(item.partner_earning) * item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        authReady,
        lang,
        setLang,
        t,
        city,
        setCity,
        cart,
        cartCount,
        cartSubtotal,
        cartPlatformFee,
        cartPartnerEarning,
        addToCart,
        updateQty,
        clearCart,
        activeTab,
        setActiveTab,
        authModalOpen,
        setAuthModalOpen,
        cartOpen,
        setCartOpen,
        loginSuccess,
        logout,
        notify,
        toast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
