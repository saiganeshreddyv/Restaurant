/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import OurStoryView from './components/OurStoryView';
import InteractiveMenuView from './components/InteractiveMenuView';
import TheExperienceView from './components/TheExperienceView';
import ReserveView from './components/ReserveView';
import CartDrawer from './components/CartDrawer';

import { MENU_ITEMS } from './data';
import { Mail, Send } from 'lucide-react';

export default function App() {
  // Navigation Tabs State
  const [activeTab, setActiveTab] = useState('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Cart & Order state
  const [cartItems, setCartItems] = useState([]);
  
  // Table Reservations State (with session localStorage recovery)
  const [reservations, setReservations] = useState([]);

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubbed, setNewsletterSubbed] = useState(false);

  // Recover reservations and order state from LocalStorage on mount
  useEffect(() => {
    try {
      const savedRes = localStorage.getItem('saffron_sage_reservations');
      if (savedRes) {
        setReservations(JSON.parse(savedRes));
      }
      const savedCart = localStorage.getItem('saffron_sage_cart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    } catch (err) {
      console.error('Failed to load session states:', err);
    }
  }, []);

  // Save changes to localStorage
  const saveReservations = (newRes) => {
    setReservations(newRes);
    try {
      localStorage.setItem('saffron_sage_reservations', JSON.stringify(newRes));
    } catch (e) {
      console.error(e);
    }
  };

  const saveCart = (newCart) => {
    setCartItems(newCart);
    try {
      localStorage.setItem('saffron_sage_cart', JSON.stringify(newCart));
    } catch (e) {
      console.error(e);
    }
  };

  // Add Item to session order cart with customizable options
  const handleAddProduct = (item, customization) => {
    const qtyToAdd = customization?.qty ?? 1;
    const spice = customization?.spiceScale ?? 'Traditional Chef Recipe';
    const notesStr = customization?.notes ? `Note: ${customization.notes}` : '';
    const specDetails = `${spice} ${notesStr}`.trim();

    // Look for existing item with matching customization
    const matchingIdx = cartItems.findIndex(
      (c) => c.menuItem.id === item.id && c.specialNotes === specDetails
    );

    let updatedCart;
    if (matchingIdx !== -1) {
      updatedCart = [...cartItems];
      updatedCart[matchingIdx].quantity += qtyToAdd;
    } else {
      const newCartItem = {
        id: `${item.id}-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        menuItem: item,
        quantity: qtyToAdd,
        specialNotes: specDetails
      };
      updatedCart = [...cartItems, newCartItem];
    }
    saveCart(updatedCart);
  };

  // Manage Cart item Qty
  const handleUpdateQty = (id, delta) => {
    const updatedCart = cartItems.map((item) => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return { ...item, quantity: Math.max(1, newQty) };
      }
      return item;
    });
    saveCart(updatedCart);
  };

  const handleRemoveItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    saveCart(updatedCart);
  };

  const handleClearCart = () => {
    saveCart([]);
  };

  // Create Table Booking
  const handleCreateReservation = (booking) => {
    const freshRes = {
      id: `RES-${Date.now()}`,
      fullName: booking.fullName,
      phoneNumber: booking.phoneNumber,
      guests: booking.guests,
      date: booking.date,
      time: booking.time,
      seatingPreference: booking.seatingPreference,
      specialRequests: booking.specialRequests,
      createdAt: new Date().toISOString(),
      status: 'confirmed'
    };
    const updated = [freshRes, ...reservations];
    saveReservations(updated);
  };

  // Drop Table Booking
  const handleCancelReservation = (id) => {
    const updated = reservations.filter((r) => r.id !== id);
    saveReservations(updated);
  };

  // Retrieve top four delicacies displayed in the original screenshot mock
  const featuredMenuClassics = MENU_ITEMS.filter((item) => 
    ['samosa-tart', 'dum-biryani', 'truffle-naan', 'rasmalai'].includes(item.id)
  );

  // Newsletter action
  const handleSubscribeNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubbed(true);
    setNewsletterEmail('');
    setTimeout(() => {
      setNewsletterSubbed(false);
    }, 5000);
  };

  // Compute overall count of items in the dynamic cart drawer
  const totalCartItemsCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  // Render correct active tab screens
  const renderActiveScreenContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeView
            onNavigate={(tab) => {
              setActiveTab(tab);
              window.scrollTo(0, 0);
            }}
            featuredItems={featuredMenuClassics}
            onAddProduct={(item) => handleAddProduct(item)}
            onCreateReservation={handleCreateReservation}
          />
        );
      case 'story':
        return <OurStoryView />;
      case 'menu':
        return <InteractiveMenuView onAddProduct={handleAddProduct} />;
      case 'experience':
        return <TheExperienceView />;
      case 'reserve':
        return (
          <ReserveView
            reservations={reservations}
            onCreateReservation={handleCreateReservation}
            onCancelReservation={handleCancelReservation}
          />
        );
      default:
        return (
          <HomeView
            onNavigate={setActiveTab}
            featuredItems={featuredMenuClassics}
            onAddProduct={(item) => handleAddProduct(item)}
            onCreateReservation={handleCreateReservation}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between font-sans bg-brand-ivory text-brand-dark selection:bg-brand-emerald selection:text-white">
      {/* Top Glassmorphic Navigation bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo(0, 0);
        }}
        cartCount={totalCartItemsCount}
        openCart={() => setIsCartOpen(true)}
        bookingCount={reservations.length}
      />

      {/* Main Container screen slots */}
      <main className="flex-grow pt-28 lg:pt-24 min-h-[70vh]">
        {renderActiveScreenContent()}
      </main>

      {/* Slide-out Session Order Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Universal Fine Dining Brand Footer */}
      <footer className="bg-brand-cream border-t border-brand-cream py-16 px-6 md:px-16">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            
            {/* Primary Slogan and details */}
            <div className="space-y-4">
              <h4 className="font-serif-display font-black text-brand-emerald text-2xl tracking-normal">
                Saffron &amp; Sage
              </h4>
              <p className="text-xs text-brand-muted leading-relaxed font-sans">
                A symphony of premium heritage spices and minimalist elegance, redefining the contemporary horizons of luxury Indian fine-dining.
              </p>
            </div>

            {/* Connect block */}
            <div className="space-y-4">
              <h5 className="text-xs font-bold uppercase tracking-widest text-brand-dark">Connect</h5>
              <ul className="text-xs text-brand-muted space-y-2 font-medium">
                <li><a href="#" className="hover:text-brand-emerald transition-colors">Instagram Stories</a></li>
                <li><a href="#" className="hover:text-brand-emerald transition-colors">Facebook Channel</a></li>
                <li><a href="#" className="hover:text-brand-emerald transition-colors">LinkedIn Enterprise</a></li>
              </ul>
            </div>

            {/* Discover links */}
            <div className="space-y-4">
              <h5 className="text-xs font-bold uppercase tracking-widest text-brand-dark">Discover</h5>
              <ul className="text-xs text-brand-muted space-y-2 font-medium">
                <li><a href="#" className="hover:text-brand-emerald transition-colors">Our Master Chefs</a></li>
                <li><a href="#" className="hover:text-brand-emerald transition-colors">Herb &amp; Spice Registry</a></li>
                <li><a href="#" className="hover:text-brand-emerald transition-colors">Fine Gift Cards</a></li>
              </ul>
            </div>

            {/* Newsletter Subscription input */}
            <div className="space-y-4">
              <h5 className="text-xs font-bold uppercase tracking-widest text-brand-dark">Newsletter</h5>
              
              {newsletterSubbed ? (
                <div className="text-xs text-brand-emerald font-bold flex items-center gap-1 bg-brand-emerald/10 p-2.5 rounded border border-brand-emerald/20 animate-fade-in">
                  <span>Subscribed Successfully! Welcome.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribeNewsletter} className="flex gap-2 border-b border-brand-muted/30 pb-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter email for sensory reviews"
                    className="bg-transparent text-xs focus:outline-none flex-grow text-brand-dark text-ellipsis min-w-0"
                  />
                  <button type="submit" className="text-brand-emerald hover:text-brand-gold transition-colors block">
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
              <p className="text-[10px] text-brand-muted leading-relaxed">
                Receive weekly chronicles on seasonal harvesting and Chef Vikram's newest plating masterclasses.
              </p>
            </div>

          </div>

          {/* Bottom Copyright segment matching Design system standard */}
          <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-brand-muted/20 gap-4 text-[10px] font-bold uppercase tracking-widest text-brand-muted">
            <span>© 2024 Saffron &amp; Sage. All rights reserved.</span>
            <ul className="flex flex-wrap gap-6">
              <li><a href="#" className="hover:text-brand-emerald transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-emerald transition-colors">Contact Concierge</a></li>
              <li><a href="#" className="hover:text-brand-emerald transition-colors">Press Material</a></li>
              <li><a href="#" className="hover:text-brand-emerald transition-colors">Culinary Careers</a></li>
            </ul>
          </div>

        </div>
      </footer>
    </div>
  );
}