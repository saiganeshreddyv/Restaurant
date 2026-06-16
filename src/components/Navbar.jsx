import React from 'react';
import { Utensils, Calendar, ShoppingBag, BookOpen, Sparkles, Coffee } from 'lucide-react';

export default function Navbar({
  activeTab,
  setActiveTab,
  cartCount,
  openCart,
  bookingCount
}) {
  return (
    <header className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/80 border-b border-brand-cream shadow-sm">
      <nav className="flex justify-between items-center px-5 md:px-16 py-4 w-full max-w-7xl mx-auto">
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('home')}
          className="font-serif-display text-2xl md:text-3xl font-bold text-brand-emerald tracking-tight cursor-pointer flex items-center gap-2"
        >
          <span>Saffron &amp; Sage</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-8 items-center font-medium text-sm text-brand-muted">
          <li>
            <button
              onClick={() => setActiveTab('home')}
              className={`pb-1 transition-all duration-300 relative ${
                activeTab === 'home'
                  ? 'text-brand-emerald font-semibold border-b-2 border-brand-emerald'
                  : 'hover:text-brand-emerald'
              }`}
            >
              Home
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab('story')}
              className={`pb-1 transition-all duration-300 relative ${
                activeTab === 'story'
                  ? 'text-brand-emerald font-semibold border-b-2 border-brand-emerald'
                  : 'hover:text-brand-emerald'
              }`}
            >
              Our Story
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab('menu')}
              className={`pb-1 transition-all duration-300 relative ${
                activeTab === 'menu'
                  ? 'text-brand-emerald font-semibold border-b-2 border-brand-emerald'
                  : 'hover:text-brand-emerald'
              }`}
            >
              Interactive Menu
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab('experience')}
              className={`pb-1 transition-all duration-300 relative ${
                activeTab === 'experience'
                  ? 'text-brand-emerald font-semibold border-b-2 border-brand-emerald'
                  : 'hover:text-brand-emerald'
              }`}
            >
              The Experience
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveTab('reserve')}
              className={`pb-1 transition-all duration-300 relative ${
                activeTab === 'reserve'
                  ? 'text-brand-emerald font-semibold border-b-2 border-brand-emerald'
                  : 'hover:text-brand-emerald'
              }`}
            >
              Reserve a Table
              {bookingCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-brand-emerald text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {bookingCount}
                </span>
              )}
            </button>
          </li>
        </ul>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          {/* Cart Icon */}
          <button 
            onClick={openCart}
            className="relative p-2 text-brand-emerald hover:bg-brand-cream rounded-full transition-colors duration-200"
            aria-label="Dining order cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-brand-gold text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          {/* Table Reservation Button */}
          <button 
            onClick={() => setActiveTab('reserve')}
            className="bg-brand-emerald text-white px-5 py-2 rounded-full text-xs font-semibold hover:bg-opacity-95 transform hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 shadow-md animate-pulse-custom"
          >
            <Calendar className="w-4 h-4" />
            <span>Book a Table</span>
          </button>
        </div>
      </nav>

      {/* Mobile Sticky Tab bar helper */}
      <div className="lg:hidden flex justify-around items-center border-t border-brand-cream bg-white/95 px-2 py-3 text-xs font-medium text-brand-muted">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-brand-emerald font-semibold' : ''}`}
        >
          <Utensils className="w-4 h-4" />
          <span>Home</span>
        </button>
        <button 
          onClick={() => setActiveTab('story')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'story' ? 'text-brand-emerald font-semibold' : ''}`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Story</span>
        </button>
        <button 
          onClick={() => setActiveTab('menu')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'menu' ? 'text-brand-emerald font-semibold' : ''}`}
        >
          <Coffee className="w-4 h-4" />
          <span>Menu</span>
        </button>
        <button 
          onClick={() => setActiveTab('experience')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'experience' ? 'text-brand-emerald font-semibold' : ''}`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Experience</span>
        </button>
        <button 
          onClick={() => setActiveTab('reserve')}
          className={`relative flex flex-col items-center gap-1 ${activeTab === 'reserve' ? 'text-brand-emerald font-semibold' : ''}`}
        >
          <Calendar className="w-4 h-4" />
          <span>Bookings</span>
          {bookingCount > 0 && (
            <span className="absolute -top-1 right-2 bg-brand-emerald text-white text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">
              {bookingCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}