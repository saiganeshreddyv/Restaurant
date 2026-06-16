import React, { useState } from 'react';
import { Calendar, Trash2, Clock, Users, MapPin, CheckCircle, Info, ChevronRight, HelpCircle } from 'lucide-react';

export default function ReserveView({
  reservations,
  onCreateReservation,
  onCancelReservation
}) {
  
  // Local Form state
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  
  // Interactive Seating Map State
  const [selectedTableId, setSelectedTableId] = useState('T-01');

  const SEATING_TABLES = [
    { id: 'T-01', name: 'Emerald Velvet Booth 1', section: 'Grand Dining Chamber', capacity: '2-4 Guests', desc: 'Premium velvet curves underneath hanging brass lanterns. Semi-private.' },
    { id: 'T-02', name: 'Emerald Velvet Booth 2', section: 'Grand Dining Chamber', capacity: '2-4 Guests', desc: 'Cozy leather and velvet banquette. Perfect for collective family joy.' },
    { id: 'T-03', name: 'Grand Window Alcove 3', section: 'Kensington View Street', capacity: '2-6 Guests', desc: 'Sits near the primary archway glass with ambient evening views of Heritage Lane.' },
    { id: 'T-04', name: 'Grand Window Alcove 4', section: 'Kensington View Street', capacity: '2-4 Guests', desc: 'Bright secondary position near our central botanical indoor plant garden.' },
    { id: 'T-05', name: "Chef Vikram's Bar Seating 5", section: 'Interactive Spices Counter', capacity: '1-2 Guests', desc: 'High counter-top positions. Watch our chefs flame and plate live.' },
    { id: 'T-06', name: 'The Sanctuary Vault 6', section: 'Intimate Corner Vault', capacity: '2 Guests', desc: 'Surrounded by soundproof drapery and warm candles. High-end romantic luxury.' },
  ];

  const handleBookTable = (e) => {
    e.preventDefault();
    if (!fullName || !phoneNumber || !date || !time) {
      alert('Please fill out all mandatory inputs.');
      return;
    }

    const matchedTable = SEATING_TABLES.find(t => t.id === selectedTableId);
    const prefName = matchedTable ? `${matchedTable.name} (${matchedTable.section})` : 'General Chamber Seating';

    onCreateReservation({
      fullName,
      phoneNumber,
      guests,
      date,
      time,
      seatingPreference: prefName,
      specialRequests
    });

    // Reset Form
    setFullName('');
    setPhoneNumber('');
    setGuests(2);
    setDate('');
    setTime('');
    setSpecialRequests('');
    
    alert('Your premium table booking has been successfully established and saved!');
  };

  const getActiveSeatingData = SEATING_TABLES.find(t => t.id === selectedTableId) || SEATING_TABLES[0];

  return (
    <div className="space-y-16 pb-16 animate-fade-in max-w-7xl mx-auto px-6 md:px-16">
      
      {/* Intro Header */}
      <section className="text-center space-y-3 pt-4">
        <span className="text-[11px] uppercase font-bold tracking-widest text-brand-emerald bg-brand-emerald/10 px-3 py-1 rounded inline-block">
          Saffron &amp; Sage Booking Desk
        </span>
        <h1 className="font-serif-display text-4xl md:text-5xl font-bold text-brand-dark">
          Tableside Sanctuary Reservation
        </h1>
        <p className="text-brand-muted text-sm max-w-lg mx-auto font-sans">
          Select your micro-chamber tables, coordinate guest sizing, and outline allergens directly into Saffron &amp; Sage’s real-time guest ledger.
        </p>
        <div className="w-16 h-1 bg-brand-gold mx-auto rounded-full"></div>
      </section>

      {/* Booking Form and Seating Map Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left column: Interactive Seating Map Selector (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-xl p-6 border border-brand-cream shadow-sm space-y-6">
          <div className="space-y-1">
            <h3 className="font-serif-display text-lg font-bold text-brand-dark">1. Choose Dining Area Table</h3>
            <p className="text-xs text-brand-muted">Select a colored container to view specific chamber characteristics.</p>
          </div>

          {/* Graphical representation of the room */}
          <div className="bg-brand-ivory p-4 rounded-lg border border-brand-cream flex flex-col justify-between aspect-1">
            <span className="text-[10px] font-bold text-center text-brand-muted uppercase block border-b border-brand-cream/60 pb-1.5 mb-2">
              ★★★ EXECUTIVE CHEF OPEN STAGE AREA ★★★
            </span>

            {/* Simulated Table Grid Layout */}
            <div className="grid grid-cols-3 gap-3 flex-grow my-2">
              {SEATING_TABLES.map((table) => {
                const isSelected = table.id === selectedTableId;
                return (
                  <button
                    key={table.id}
                    type="button"
                    onClick={() => setSelectedTableId(table.id)}
                    className={`rounded-lg p-3 flex flex-col justify-between text-left transition-all relative ${
                      isSelected
                        ? 'bg-brand-emerald text-white shadow-md ring-2 ring-brand-emerald ring-offset-2'
                        : 'bg-white text-brand-dark hover:border-brand-emerald/50 border border-brand-cream'
                    }`}
                  >
                    <span className="text-xs font-bold">{table.id}</span>
                    <span className="text-[10px] mt-1 line-clamp-1 opacity-90">{table.name.split(' ')[0]}</span>
                    <div className="flex justify-between items-center mt-2 pt-1 border-t border-brand-cream/20">
                      <Users className="w-2.5 h-2.5" />
                      <span className="text-[8px] font-bold">{table.capacity.split(' ')[0]}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <span className="text-[9px] font-bold text-center text-brand-muted uppercase block border-t border-brand-cream/60 pt-1.5 mt-2">
              ★★★ MAIN ENTRANCE HALL SANCTUARY ★★★
            </span>
          </div>

          {/* Table characteristics display card */}
          <div className="bg-brand-ivory p-4 rounded-lg border border-brand-cream/80 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-brand-emerald uppercase tracking-wider bg-brand-emerald/10 px-2 py-0.5 rounded">
                {getActiveSeatingData.section}
              </span>
              <span className="text-xs font-bold text-brand-muted">{getActiveSeatingData.capacity} limit</span>
            </div>
            <h4 className="font-serif-display font-extrabold text-brand-dark text-sm">
              {getActiveSeatingData.name}
            </h4>
            <p className="text-xs text-brand-muted leading-relaxed font-sans">
              {getActiveSeatingData.desc}
            </p>
          </div>
        </div>

        {/* Right column: Form details (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl p-6 md:p-8 border border-brand-cream shadow-sm space-y-6">
          <h3 className="font-serif-display text-lg font-bold text-brand-dark border-b border-brand-cream pb-3">
            2. Customer Details &amp; Options Selection
          </h3>

          <form onSubmit={handleBookTable} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">FullName Of Lead Guest</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Arundhati Roy"
                  className="w-full bg-brand-ivory border-b border-brand-cream focus:border-brand-emerald py-2.5 text-sm focus:outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">Authorized Callback Phone</label>
                <input
                  type="tel"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+44 7123 456789"
                  className="w-full bg-brand-ivory border-b border-brand-cream focus:border-brand-emerald py-2.5 text-sm focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">Estimated Guest Count</label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full bg-brand-ivory border-b border-brand-cream/80 focus:border-brand-emerald py-2 text-sm focus:outline-none cursor-pointer transition-colors"
                >
                  <option value={1}>1 Guest</option>
                  <option value={2}>2 Guests</option>
                  <option value={3}>3 Guests</option>
                  <option value={4}>4 Guests</option>
                  <option value={5}>5 Guests</option>
                  <option value={6}>6+ Guests (Call requested)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">Preferred calendar date</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-brand-ivory border-b border-brand-cream focus:border-brand-emerald py-2 text-sm focus:outline-none cursor-pointer transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">Fine Dining Slot Time</label>
                <input
                  type="time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-brand-ivory border-b border-brand-cream focus:border-brand-emerald py-2 text-sm focus:outline-none cursor-pointer transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">Seating Preference Confirmation</label>
              <input
                type="text"
                disabled
                value={`${getActiveSeatingData.name} — ${getActiveSeatingData.section}`}
                className="w-full bg-brand-ivory border border-transparent border-b-brand-cream py-2.5 text-xs text-brand-emerald font-bold focus:outline-none cursor-not-allowed"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">Special culinary requests / allergies</label>
              <textarea
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="Declare any critical peanut allergies, vegan layout preparations, wheel-chair requirements, or dynamic birthday decorations..."
                className="w-full bg-brand-ivory border border-brand-cream focus:border-brand-emerald rounded-lg p-3 text-xs focus:outline-none transition-all h-20 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-brand-emerald text-white py-4 rounded-full text-xs uppercase font-bold tracking-widest hover:bg-opacity-95 transition-all shadow-md flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Confirm Tableside Sanctuary</span>
            </button>
          </form>
        </div>

      </section>

      {/* Existing Bookings manager */}
      <section className="bg-white rounded-xl border border-brand-cream p-6 md:p-8 shadow-sm space-y-6">
        <div className="border-b border-brand-cream pb-4 flex justify-between items-center">
          <div>
            <h3 className="font-serif-display text-xl font-bold text-brand-dark">Active Saffron &amp; Sage Bookings</h3>
            <p className="text-xs text-brand-muted">This lists active reservations saved locally in your terminal session.</p>
          </div>
          <span className="bg-brand-emerald text-white text-xs font-bold px-3 py-1 rounded-full">
            {reservations.length} Active Bookings
          </span>
        </div>

        {reservations.length === 0 ? (
          <div className="text-center py-12 space-y-2">
            <span className="text-3xl text-brand-gold">✨</span>
            <h4 className="font-serif-display font-extrabold text-brand-dark text-sm">No reservations logged</h4>
            <p className="text-xs text-brand-muted max-w-xs mx-auto">
              Ready your elegant fine-dining tables using the scheduler panel above.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reservations.map((res) => (
              <div 
                key={res.id} 
                className="bg-brand-ivory rounded-lg p-5 border border-brand-cream space-y-4 flex flex-col justify-between shadow-xs hover:shadow-md transition-all"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h4 className="font-serif-display font-extrabold text-brand-dark text-base">
                        {res.fullName}
                      </h4>
                      <p className="text-[11px] text-brand-muted uppercase font-bold mt-0.5">{res.phoneNumber}</p>
                    </div>
                    <span className="text-[10px] bg-brand-emerald/10 text-brand-emerald px-2 py-0.5 rounded-full font-bold">
                      Confirmed Active
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs text-brand-dark pt-2 border-t border-brand-cream/50">
                    <div>
                      <span className="text-[9px] text-brand-muted block uppercase font-bold">Party Size</span>
                      <span className="font-bold flex items-center gap-1 mt-0.5">
                        <Users className="w-3.5 h-3.5 text-brand-emerald" />
                        {res.guests} Guests
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] text-brand-muted block uppercase font-bold">Booked Date</span>
                      <span className="font-bold flex items-center gap-1 mt-0.5">
                        <Calendar className="w-3.5 h-3.5 text-brand-emerald" />
                        {res.date}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] text-brand-muted block uppercase font-bold">Slot Time</span>
                      <span className="font-bold flex items-center gap-1 mt-0.5">
                        <Clock className="w-3.5 h-3.5 text-brand-emerald" />
                        {res.time}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 bg-white/60 p-3 rounded text-[11px] text-brand-dark border border-brand-cream/60">
                    <span className="font-bold block text-brand-emerald uppercase tracking-wider text-[9px]">Reserved Space:</span>
                    <span className="font-medium">{res.seatingPreference}</span>
                  </div>

                  {res.specialRequests && (
                    <div className="text-[11px] text-brand-muted italic mt-2 bg-white p-2.5 rounded border border-brand-cream/40">
                      <strong>Comments:</strong> "{res.specialRequests}"
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-brand-cream/60">
                  <span className="text-[10px] text-brand-muted">Recorded: {new Date(res.createdAt).toLocaleDateString()}</span>
                  <button
                    onClick={() => {
                      if (confirm('Are you entirely certain you want to cancel Saffron & Sage tableside reservations?')) {
                        onCancelReservation(res.id);
                      }
                    }}
                    className="text-red-600 hover:text-white p-2 hover:bg-red-600 rounded transition-all flex items-center gap-1.5 text-xs font-semibold"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Cancel Booking</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}