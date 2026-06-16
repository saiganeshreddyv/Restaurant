import React, { useState } from 'react';
import { Leaf, Award, Compass, Sparkles, MapPin, Phone, HelpCircle, Utensils, Star, ShoppingCart, ArrowRight } from 'lucide-react';

export default function HomeView({
  onNavigate,
  featuredItems,
  onAddProduct,
  onCreateReservation
}) {
  // Reservation Form State
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [seatingPreference, setSeatingPreference] = useState('Emerald Booth');
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName || !phoneNumber || !date || !time) {
      alert('Please fill out all reservation fields.');
      return;
    }
    onCreateReservation({
      fullName,
      phoneNumber,
      guests,
      date,
      time,
      seatingPreference
    });
    setSuccessMsg(true);
    // Reset fields
    setFullName('');
    setPhoneNumber('');
    setDate('');
    setTime('');
    setTimeout(() => setSuccessMsg(false), 5000);
  };

  return (
    <div className="space-y-24 pb-16">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex flex-col lg:flex-row items-center px-6 md:px-16 py-12 overflow-hidden max-w-7xl mx-auto gap-12">
        <div className="w-full lg:w-1/2 space-y-8 animate-fade-in">
          <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl text-brand-dark leading-tight tracking-tight">
            Tradition <span className="italic text-brand-emerald">Reimagined.</span>
            <br />
            Flavors Perfected.
          </h1>
          <p className="text-brand-muted text-base sm:text-lg max-w-md font-sans">
            Experience a luminous journey through contemporary Indian cuisine, where heritage meets haute gastronomy. Every dish tells an organic culinary story.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => onNavigate('story')}
              className="bg-brand-emerald text-white px-8 py-4 rounded-full text-xs font-semibold hover:bg-opacity-90 transition-all shadow-md transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Explore Our Legacy
            </button>
            <button
              onClick={() => onNavigate('menu')}
              className="border border-brand-gold text-brand-gold hover:bg-white px-8 py-4 rounded-full text-xs font-semibold transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              The Seasonal Menu
            </button>
          </div>
        </div>

        {/* Parallax Overlapping Cluster */}
        <div className="w-full lg:w-1/2 relative h-[380px] sm:h-[480px] flex justify-center items-center mt-8 lg:mt-0">
          <div 
            className="absolute w-52 h-52 sm:w-64 sm:h-64 -translate-x-12 -translate-y-12 rotate-3 rounded-xl overflow-hidden shadow-2xl transition-transform duration-700 hover:scale-105 border-4 border-white"
            style={{ zIndex: 10 }}
          >
            <img 
              alt="Paneer Tikka" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwMfjmCxRc-Gwhg-CH_ffooUMKcazaRCu0B7LwkITe9uigeFm51IEG-SKH3VUE4hjGy-BImELCAHRhio2jEtrSN9By0n05ng5X-9xwcLxFsubbwgdfhi1ip2_X-Os6Xkq0jyPPzffP0LmcGYM1IyOhwvMWQJFmHjPtV5UxjGO0WSBx-8UDo-QvFlJwaTgY-AwA3rqJSWVk3tdLnXo_ezcdL8UG9SkMw7JHThLUkITGDlIz0CQ3u9FWvh0U-w9CUnkCFrl0n-esqLc"
            />
          </div>
          <div 
            className="absolute w-52 h-52 sm:w-64 sm:h-64 translate-x-12 translate-y-12 -rotate-3 rounded-xl overflow-hidden shadow-2xl transition-transform duration-700 hover:scale-105 border-4 border-white"
            style={{ zIndex: 5 }}
          >
            <img 
              alt="Saffron Rice" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsvgNY-GuparuGugD6dP65wWca12Nxnv-wp-3V-XeRmVM9l1xmuQVH-09vCmlz6IR2C9OjOrviiOOMnN8ULcboiqRK3J0iggkLjQzqjgAeL9AskwVTWtyPRsa3B8RDDKQeFL--tk7zEXdI6j6UthJixoJB1odkWpH8JjH_bXmDtVoUFSfzmlOFH8ipm3kWEcdf-zAu2IeaoNn93oA27VCcfs-RFsldxIcJcslZjgyrLuhn4xaLQymArFcifjL422QPMwgkkEStjT0"
            />
          </div>
          <div 
            className="absolute w-44 h-44 sm:w-56 sm:h-56 translate-x-32 -translate-y-24 rotate-6 rounded-xl overflow-hidden shadow-2xl transition-transform duration-700 hover:scale-105 border-4 border-white"
            style={{ zIndex: 12 }}
          >
            <img 
              alt="Chaat" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFK1246NrPFSYq7iDwb7XFr2_iUs6Uv9g96lcQnxkXX9jq8V7GYemz94V4nGZgzqmqUGZqQJzEJXwcNlIQPI87HIlUWNpYsf5TmwkvbcqmuaPAbfIDwzxeZYiwIyjaHvvCt_bSY7T8y_fiNNaP0k5Ega7P4jNhY0WhHZHkABSj5Tv5jEhEuihQSSRONnhh4Uzm3YQ8K2usTKtws8RclfJF2PpbLzrOfMGU1vXRagutlsN0v6ovz39VeR8Py-20IITNvR7HsVSuPyw"
            />
          </div>
        </div>
      </section>

      {/* Saffron Ribbon */}
      <section className="bg-brand-saffron py-10 w-full shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col items-center text-center space-y-2 transform hover:-translate-y-1 transition-transform duration-300">
            <Leaf className="text-brand-emerald w-8 h-8" />
            <h3 className="font-semibold text-sm tracking-wider uppercase text-brand-dark">100% Locally Sourced</h3>
            <p className="text-xs text-brand-muted max-w-[180px]">Fresh dynamic organic ingredients daily</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-2 transform hover:-translate-y-1 transition-transform duration-300">
            <Award className="text-brand-emerald w-8 h-8" />
            <h3 className="font-semibold text-sm tracking-wider uppercase text-brand-dark">Master Chefs</h3>
            <p className="text-xs text-brand-muted max-w-[180px]">Curating ancestral spice alchemy</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-2 transform hover:-translate-y-1 transition-transform duration-300">
            <Sparkles className="text-brand-emerald w-8 h-8" />
            <h3 className="font-semibold text-sm tracking-wider uppercase text-brand-dark">Private Dining</h3>
            <p className="text-xs text-brand-muted max-w-[180px]">Chamber of fine velvet luxuries</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-2 transform hover:-translate-y-1 transition-transform duration-300 font-sans">
            <Compass className="text-brand-emerald w-8 h-8" />
            <h3 className="font-semibold text-sm tracking-wider uppercase text-brand-dark">Curated Menus</h3>
            <p className="text-xs text-brand-muted max-w-[180px]">Pairing culinary design stories</p>
          </div>
        </div>
      </section>

      {/* Culinary Pillars */}
      <section className="px-6 md:px-16 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif-display text-3xl md:text-4xl text-brand-emerald font-semibold mb-3">
            The Art of Indian Hospitality
          </h2>
          <div className="w-20 h-1 bg-brand-gold mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="group relative rounded-xl overflow-hidden h-[360px] md:h-[400px] shadow-lg transition-transform duration-500 hover:-translate-y-1">
            <img 
              alt="Authentic Heritage Spices" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYL7RUow3YfdWmwEMmcMWWMcZCNEw4GCWNPT8xYFI8x4Y6oB4Ucfd0bX2RkSpacILfwvn24L2W2eol9TGZoBTXYkWJbtNzEuRM1IxdstsFNTPFZW8Ex-mbOQNQyYsah3DZ-KAkHoMn4NRO0dWKZVP31ZbV7umBqpOZm4P7Tbm95DY0fJSMlJ3J8Mt5mS_-W2JLMKA-Tr4uW5mXlYi4QJRkSwfX0wCWY9KvV9VQhpM6mSwlnxAebVnLsCp32Xp__GVNz0iTBoeEuKs"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex items-end p-8">
              <div>
                <span className="text-[10px] uppercase font-bold text-brand-saffron tracking-wider">Provenance</span>
                <h3 className="font-serif-display text-2xl text-white mb-2 font-semibold">Authentic Heritage Spices</h3>
                <p className="text-sm text-gray-200">Rare, sun-dried aromatics sourced directly from small-batch cultivators in Indian spice regions.</p>
              </div>
            </div>
          </div>
          <div className="group relative rounded-xl overflow-hidden h-[360px] md:h-[400px] shadow-lg transition-transform duration-500 hover:-translate-y-1">
            <img 
              alt="Progressive Plating" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuADliEhv4RYshmjxgCm52Cl1QofcSZTqZeth1AAAZeHYLNJqXSoa2m2LxSD_vOJiqXUqRM3Tg1cw-mMwQg0cTLgDLOvJR95MSm1ZMbYMkrf6G0m2fFgSsLap4ebnbS-hOEpvaplQimHK7yMVux2AXqzV39j0M4Ck6fdw6iWsqoduD8dk6BpGOBwM9KLG3CR2G1vOb2AdCFAdO31P-xA1EgtUbjNC8iNhNLSsWpkZ1fAg32vslqQuEz2Kz5T5-bqNqeOVJZ4iHoO-L0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex items-end p-8">
              <div>
                <span className="text-[10px] uppercase font-bold text-brand-saffron tracking-wider">Aesthetic</span>
                <h3 className="font-serif-display text-2xl text-white mb-2 font-semibold">Progressive Plating</h3>
                <p className="text-sm text-gray-200">Where ancient family recipes meet avant-garde visual storytelling for an evocative luxury bite.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Our Menu Section */}
      <section className="bg-white py-16 inline-block w-full">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-6">
            <div>
              <h2 className="font-serif-display text-3xl md:text-4xl text-brand-dark font-semibold">Explore Our Classics</h2>
              <p className="text-brand-muted text-sm max-w-sm mt-2">A hand-picked curation of modern masterpieces designed for sensory delight.</p>
            </div>
            <button
              onClick={() => onNavigate('menu')}
              className="text-brand-emerald font-semibold text-sm flex items-center gap-2 hover:gap-3 transition-all border-b border-brand-emerald pb-1"
            >
              <span>View Interactive Menu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredItems.map((item) => (
              <div 
                key={item.id}
                className="group bg-brand-ivory rounded-xl p-4 transition-lift border border-brand-cream shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="relative overflow-hidden rounded-lg aspect-square mb-4">
                    <img 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      src={item.image}
                    />
                    {item.chefSpecial && (
                      <span className="absolute top-2 left-2 bg-brand-gold text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded shadow">
                        Chef's Choice
                      </span>
                    )}
                  </div>
                  <h4 className="font-serif-display text-lg font-bold text-brand-dark mb-1 group-hover:text-brand-emerald transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-xs text-brand-muted line-clamp-2 h-8 mb-2">
                    {item.description}
                  </p>
                </div>
                <div className="flex justify-between items-center mt-3 pt-3 border-t border-brand-cream/60">
                  <span className="font-bold text-brand-emerald text-base">${item.price}</span>
                  <button 
                    onClick={() => onAddProduct(item)}
                    className="text-brand-gold flex items-center gap-1 font-semibold text-xs py-1 px-3 bg-white rounded-full hover:bg-brand-emerald hover:text-white transition-all shadow-sm"
                  >
                    <ShoppingCart className="w-3.5 h-3.5 mr-0.5" />
                    <span>Order</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="px-6 md:px-16 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif-display text-3xl md:text-4xl text-brand-dark font-semibold">Inside Saffron & Sage</h2>
          <p className="text-brand-muted text-sm font-medium mt-1">Capturing the soul of our physical sanctuary.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[520px]">
          {/* Main dining hall view (Left large panel) */}
          <div className="md:col-span-8 overflow-hidden rounded-xl group relative h-[320px] md:h-full shadow-md">
            <img 
              alt="Dining Room Interior" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAG6szyGWWH2Pe82ZINZOODsVL-p633IjjKEXqryRQ3uM25rDPgPnJ4xJvV5WTZOunaXofUHfJDpwYKdWThq7PdE4AEXbjVGgv9fcQX_nMRWe8k61tV1tfGe1TdaEjlRxsIYwEQhj92g8yfcyvhcB_E4eEBo7inH856MeuipW24KWVRWGNhzIjCFAumzxBlPqCM9ypMu9J8BboFP4Ct8h18cWJOtoMkVv7PocOnYE1p52FpdEH8tf-JI5CrN7QWZOEZeCoZa_sP1g8"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-8 text-white">
              <h3 className="font-serif-display text-2xl font-bold">The Grand Hall</h3>
              <p className="text-sm text-gray-200 mt-1 max-w-md">Feast visually in an atmosphere wrapped in custom emerald velvet panels, elegant golden chandeliers, and warm British-Colonial layout accents.</p>
            </div>
          </div>

          {/* Right smaller panels stacked vertical */}
          <div className="md:col-span-4 flex flex-col gap-6 h-auto md:h-full">
            <div className="h-[200px] md:h-1/2 overflow-hidden rounded-xl group relative shadow-md">
              <img 
                alt="Finest Heritage Herbs" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYL7RUow3YfdWmwEMmcMWWMcZCNEw4GCWNPT8xYFI8x4Y6oB4Ucfd0bX2RkSpacILfwvn24L2W2eol9TGZoBTXYkWJbtNzEuRM1IxdstsFNTPFZW8Ex-mbOQNQyYsah3DZ-KAkHoMn4NRO0dWKZVP31ZbV7umBqpOZm4P7Tbm95DY0fJSMlJ3J8Mt5mS_-W2JLMKA-Tr4uW5mXlYi4QJRkSwfX0wCWY9KvV9VQhpM6mSwlnxAebVnLsCp32Xp__GVNz0iTBoeEuKs"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center p-4 text-white">
                <span className="font-serif-display text-lg font-bold">Rare Sun-Dried Spices</span>
              </div>
            </div>
            <div className="h-[200px] md:h-1/2 overflow-hidden rounded-xl group relative shadow-md">
              <img 
                alt="Chef Plating masterpiece" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuADliEhv4RYshmjxgCm52Cl1QofcSZTqZeth1AAAZeHYLNJqXSoa2m2LxSD_vOJiqXUqRM3Tg1cw-mMwQg0cTLgDLOvJR95MSm1ZMbYMkrf6G0m2fFgSsLap4ebnbS-hOEpvaplQimHK7yMVux2AXqzV39j0M4Ck6fdw6iWsqoduD8dk6BpGOBwM9KLG3CR2G1vOb2AdCFAdO31P-xA1EgtUbjNC8iNhNLSsWpkZ1fAg32vslqQuEz2Kz5T5-bqNqeOVJZ4iHoO-L0"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center p-4 text-white">
                <span className="font-serif-display text-lg font-bold">Artistic Chef Plating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reservation Section */}
      <section className="py-12 relative w-full overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="w-full h-full bg-[radial-gradient(circle_at_center,_#755b00_1px,_transparent_1px)] [background-size:40px_40px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Context Left */}
            <div className="w-full lg:w-1/2 space-y-6">
              <h2 className="font-serif-display text-4xl lg:text-5xl text-brand-emerald font-bold leading-tight">
                Tableside Reservation Desk
              </h2>
              <p className="text-brand-muted text-base md:text-lg">
                Secure your sanctuary for an evening of unparalleled discovery. We invite you to share your preferences to tailor your experience.
              </p>

              <div className="space-y-6 pt-4">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-white rounded-lg shadow-sm text-brand-gold border border-brand-cream/80">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-brand-dark uppercase tracking-wider">Global Flagship</h4>
                    <p className="text-xs text-brand-muted mt-1">12 Heritage Lane, Kensington, London</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-white rounded-lg shadow-sm text-brand-gold border border-brand-cream/80">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-brand-dark uppercase tracking-wider">Concierge</h4>
                    <p className="text-xs text-brand-muted mt-1">+44 (0) 20 7946 0123</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Reservation Card */}
            <div className="w-full lg:w-1/2">
              <div className="bg-white p-8 md:p-10 rounded-xl shadow-xl border border-brand-cream">
                {successMsg ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-16 h-16 bg-brand-emerald/10 text-brand-emerald rounded-full flex items-center justify-center mx-auto">
                      <Star className="w-8 h-8 fill-brand-emerald" />
                    </div>
                    <h3 className="font-serif-display text-2xl font-bold text-brand-emerald">Table Reserved Successfully!</h3>
                    <p className="text-brand-muted text-sm max-w-sm mx-auto">
                      A confirmation has been logged inside Saffron & Sage's booking desk registry. View or manage it anytime in the **Bookings** tab.
                    </p>
                    <button 
                      onClick={() => onNavigate('reserve')}
                      className="text-brand-gold font-semibold text-xs bg-brand-ivory px-4 py-2 rounded-full border border-brand-cream"
                    >
                      Manage All Bookings
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <h3 className="text-lg font-serif-display font-semibold text-brand-dark border-b border-brand-cream pb-3">Quick Booking Registry</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">Full Name</label>
                        <input 
                          type="text" 
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Vikas Khanna" 
                          className="w-full bg-brand-ivory border-b border-brand-cream focus:border-brand-emerald py-2 text-sm focus:outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">Phone Number</label>
                        <input 
                          type="tel" 
                          required
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="+44 7000 000000" 
                          className="w-full bg-brand-ivory border-b border-brand-cream focus:border-brand-emerald py-2 text-sm focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">Guests</label>
                        <select 
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value))}
                          className="w-full bg-brand-ivory border-b border-brand-cream focus:border-brand-emerald py-2 text-sm focus:outline-none cursor-pointer transition-colors"
                        >
                          <option value={1}>1 Guest</option>
                          <option value={2}>2 Guests</option>
                          <option value={4}>4 Guests</option>
                          <option value={6}>6 Guests</option>
                          <option value={8}>8+ Guests</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">Date</label>
                        <input 
                          type="date" 
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full bg-brand-ivory border-b border-brand-cream focus:border-brand-emerald py-2 text-sm focus:outline-none cursor-pointer transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">Time</label>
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
                      <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">Seating Preference</label>
                      <div className="grid grid-cols-2 gap-2">
                        {['Emerald Booth', 'Grand Chamber Window', "Chef's Counter Bar", 'Intimate Alcove'].map((seat) => (
                          <button
                            key={seat}
                            type="button"
                            onClick={() => setSeatingPreference(seat)}
                            className={`py-2 px-3 text-xs rounded border text-left transition-all ${
                              seatingPreference === seat 
                                ? 'bg-brand-emerald/10 border-brand-emerald text-brand-emerald font-semibold' 
                                : 'bg-brand-ivory border-brand-cream text-brand-muted hover:border-brand-emerald/40'
                            }`}
                          >
                            {seat}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button 
                      type="submit"
                      className="w-full bg-brand-emerald text-white py-4 rounded-full text-xs uppercase font-bold tracking-widest hover:bg-opacity-95 transition-all shadow-md flex items-center justify-center gap-2 mt-4"
                    >
                      <span>Confirm My Reservation</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}