import React from 'react';
import { useApp } from '../context/AppContext.jsx';
import Layout from '../ui/Layout.jsx';
import Navbar from '../components/ui/Navbar.jsx';
import Footer from '../components/ui/Footer.jsx';
import FloatingBottomDock from '../components/ui/FloatingBottomDock.jsx';
import CartDrawer from '../components/bookings/CartDrawer.jsx';
import AuthModal from '../components/ui/AuthModal.jsx';
import HomeScreen from '../screens/home/HomeScreen.jsx';
import CheckoutScreen from '../screens/bookings/CheckoutScreen.jsx';
import BookingsScreen from '../screens/bookings/BookingsScreen.jsx';
import BecomePartnerScreen from '../screens/partner/BecomePartnerScreen.jsx';
import PartnerDashboardScreen from '../screens/partner/PartnerDashboardScreen.jsx';
import AdminDashboardScreen from '../screens/admin/AdminDashboardScreen.jsx';

export default function AppNavigator() {
  const { activeTab, toast } = useApp();

  function renderScreen() {
    switch (activeTab) {
      case 'checkout':
        return <CheckoutScreen />;
      case 'bookings':
        return <BookingsScreen />;
      case 'become-partner':
        return <BecomePartnerScreen />;
      case 'partner':
        return <PartnerDashboardScreen />;
      case 'admin':
        return <AdminDashboardScreen />;
      case 'home':
      default:
        return <HomeScreen />;
    }
  }

  return (
    <>
      <Layout
        navbar={<Navbar />}
        footer={<Footer />}
        dock={<FloatingBottomDock />}
      >
        {renderScreen()}
      </Layout>

      <CartDrawer />
      <AuthModal />

      {toast && (
        <div
          className={`fixed bottom-24 right-4 z-50 px-4 py-3 rounded-xl shadow-xl text-xs font-bold animate-slide-up ${
            toast.type === 'error'
              ? 'bg-red-600 text-white'
              : toast.type === 'info'
              ? 'bg-slate-800 text-white'
              : 'bg-ems-navy text-ems-gold border border-ems-gold/40'
          }`}
        >
          {toast.message}
        </div>
      )}
    </>
  );
}
