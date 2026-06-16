import React, { useState, useMemo } from 'react';
import { Search, Flame, Leaf, Award, ShieldAlert, SlidersHorizontal, ArrowRight, Minus, Plus, ShoppingBag, X, Check } from 'lucide-react';
import { MENU_ITEMS } from '../data';

export default function InteractiveMenuView({ onAddProduct }) {
  // Filters State
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const [glutenFreeOnly, setGlutenFreeOnly] = useState(false);
  const [chefSpecialsOnly, setChefSpecialsOnly] = useState(false);
  const [spicyLevelFilter, setSpicyLevelFilter] = useState('all'); // all, mild, hot

  // Customization Modal State
  const [selectedItemForModal, setSelectedItemForModal] = useState(null);
  const [customSpice, setCustomSpice] = useState('Traditional');
  const [customNotes, setCustomNotes] = useState('');
  const [customQty, setCustomQty] = useState(1);
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [addedItemName, setAddedItemName] = useState('');

  // Categories list
  const categories = [
    { id: 'all', label: 'Complete Menu' },
    { id: 'small_plates', label: 'Small Plates' },
    { id: 'main_courses', label: 'Main Courses' },
    { id: 'desserts', label: 'Desserts' },
    { id: 'drinks', label: 'Drinks & Tonics' }
  ];

  // Spicy options in modal
  const spiceScales = ['Delicate (Non-Spicy)', 'Traditional Chef Recipe', 'Kashmiri Heat (Medium)', 'Lava Masala (Extreme)'];

  // Filter logic
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category check
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Search query check
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesCat = item.category.toLowerCase().replace('_', ' ').includes(query);
        if (!matchesName && !matchesDesc && !matchesCat) {
          return false;
        }
      }
      // Vegetarian check
      if (vegetarianOnly && !item.isVegetarian) {
        return false;
      }
      // Gluten Free check
      if (glutenFreeOnly && !item.isGlutenFree) {
        return false;
      }
      // Chef Special check
      if (chefSpecialsOnly && !item.chefSpecial) {
        return false;
      }
      // Spicy level check
      if (spicyLevelFilter === 'mild' && (item.spicyLevel ?? 0) > 1) {
        return false;
      }
      if (spicyLevelFilter === 'hot' && (item.spicyLevel ?? 0) < 2) {
        return false;
      }

      return true;
    });
  }, [selectedCategory, searchQuery, vegetarianOnly, glutenFreeOnly, chefSpecialsOnly, spicyLevelFilter]);

  // Handle open modal
  const handleOpenCustomize = (item) => {
    setSelectedItemForModal(item);
    setCustomSpice('Traditional Chef Recipe');
    setCustomNotes('');
    setCustomQty(1);
  };

  // Handle confirm customization
  const handleConfirmAdd = () => {
    if (!selectedItemForModal) return;
    onAddProduct(selectedItemForModal, {
      spiceScale: customSpice,
      notes: customNotes,
      qty: customQty
    });
    setAddedItemName(selectedItemForModal.name);
    setSelectedItemForModal(null);
    setShowSnackbar(true);
    setTimeout(() => {
      setShowSnackbar(false);
    }, 4000);
  };

  // Helper render spicy flame icon
  const renderSpiciness = (level) => {
    if (level === undefined || level === 0) return null;
    return (
      <div className="flex items-center gap-0.5 text-brand-gold bg-brand-gold/10 px-2 py-0.5 rounded-full text-[10px] font-bold">
        <Flame className="w-3 h-3 fill-brand-gold" />
        <span>Spicy: {level}/3</span>
      </div>
    );
  };

  return (
    <div className="space-y-10 pb-16 animate-fade-in max-w-7xl mx-auto px-6 md:px-16">
      
      {/* Menu Header banner */}
      <section className="text-center space-y-4 pt-4">
        <span className="text-[11px] uppercase font-bold tracking-widest text-brand-emerald bg-brand-emerald/10 px-3 py-1 rounded inline-block">
          Authentic Gastronomy Map
        </span>
        <h1 className="font-serif-display text-4xl md:text-5xl font-bold text-brand-dark">
          The Craft Culinary Vault
        </h1>
        <p className="text-brand-muted text-sm max-w-xl mx-auto font-sans">
          Discover traditional, high-contrast, healthy dishes customized to your exact portion and heat specification. Click on any item to view allergens and custom-tailor spices.
        </p>
        <div className="w-16 h-1 bg-brand-gold mx-auto rounded-full"></div>
      </section>

      {/* Categories Horizontal Tabs */}
      <section className="flex flex-wrap justify-center gap-2 border-b border-brand-cream pb-6">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-5 py-3 rounded-full text-xs font-semibold tracking-wider transition-all uppercase ${
              selectedCategory === cat.id
                ? 'bg-brand-emerald text-white shadow-md'
                : 'bg-white text-brand-muted hover:text-brand-emerald border border-brand-cream'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </section>

      {/* Search and Filters grid */}
      <section className="bg-white rounded-xl p-6 border border-brand-cream shadow-sm space-y-6">
        <div className="flex flex-col lg:flex-row gap-4 items-center">
          {/* Keyword Search */}
          <div className="relative w-full lg:flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted" />
            <input
              type="text"
              placeholder="Search by ingredients, specialties (e.g. Saffron, Naan, Dum)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-brand-ivory pl-11 pr-4 py-3 rounded-lg text-sm focus:outline-none border border-brand-cream focus:border-brand-emerald text-brand-dark transition-colors"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-emerald"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Spicy selector */}
          <div className="flex items-center gap-2 w-full lg:w-auto">
            <span className="text-xs font-bold text-brand-muted whitespace-nowrap">Heat Level:</span>
            <div className="grid grid-cols-3 gap-1 bg-brand-ivory p-1 rounded-lg border border-brand-cream w-full lg:w-auto">
              <button
                onClick={() => setSpicyLevelFilter('all')}
                className={`py-1 px-3 text-[11px] font-bold rounded ${spicyLevelFilter === 'all' ? 'bg-white text-brand-emerald shadow-xs' : 'text-brand-muted'}`}
              >
                All
              </button>
              <button
                onClick={() => setSpicyLevelFilter('mild')}
                className={`py-1 px-3 text-[11px] font-bold rounded ${spicyLevelFilter === 'mild' ? 'bg-white text-brand-emerald shadow-xs' : 'text-brand-muted'}`}
              >
                Mild
              </button>
              <button
                onClick={() => setSpicyLevelFilter('hot')}
                className={`py-1 px-3 text-[11px] font-bold rounded ${spicyLevelFilter === 'hot' ? 'bg-white text-brand-emerald shadow-xs' : 'text-brand-muted'}`}
              >
                Assertive
              </button>
            </div>
          </div>
        </div>

        {/* Dietary toggles */}
        <div className="flex flex-wrap gap-4 pt-2 border-t border-brand-cream/50">
          <button
            onClick={() => setVegetarianOnly(!vegetarianOnly)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              vegetarianOnly 
                ? 'bg-brand-emerald/10 border-brand-emerald text-brand-emerald' 
                : 'bg-brand-ivory border-brand-cream text-brand-muted'
            }`}
          >
            <Leaf className={`w-3.5 h-3.5 ${vegetarianOnly ? 'fill-brand-emerald' : ''}`} />
            <span>Vegetarian only</span>
          </button>
          
          <button
            onClick={() => setGlutenFreeOnly(!glutenFreeOnly)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              glutenFreeOnly 
                ? 'bg-brand-emerald/10 border-brand-emerald text-brand-emerald' 
                : 'bg-brand-ivory border-brand-cream text-brand-muted'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Gluten-free (GF)</span>
          </button>

          <button
            onClick={() => setChefSpecialsOnly(!chefSpecialsOnly)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              chefSpecialsOnly 
                ? 'bg-brand-emerald/10 border-brand-emerald text-brand-emerald' 
                : 'bg-brand-ivory border-brand-cream text-brand-muted'
            }`}
          >
            <Award className="w-3.5 h-3.5 text-brand-gold fill-brand-gold" />
            <span>Chef's Masterpieces</span>
          </button>
        </div>
      </section>

      {/* Menu Cards Display */}
      <section className="space-y-6">
        <div className="flex justify-between items-center px-2">
          <span className="text-xs font-bold text-brand-muted uppercase tracking-wider">
            Results Showing: {filteredItems.length} delicacies found
          </span>
          {(vegetarianOnly || glutenFreeOnly || chefSpecialsOnly || selectedCategory !== 'all' || searchQuery || spicyLevelFilter !== 'all') && (
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setVegetarianOnly(false);
                setGlutenFreeOnly(false);
                setChefSpecialsOnly(false);
                setSpicyLevelFilter('all');
              }}
              className="text-xs text-brand-gold border-b border-brand-gold hover:text-brand-emerald hover:border-brand-emerald font-semibold"
            >
              Clear All Filters
            </button>
          )}
        </div>

        {filteredItems.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-brand-cream space-y-3">
            <span className="text-4xl">🍽️</span>
            <h3 className="font-serif-display text-xl font-bold text-brand-dark">No delicacies found</h3>
            <p className="text-xs text-brand-muted max-w-xs mx-auto">
              Try readjusting your spicy level slider or text filters to explore other traditional items.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => handleOpenCustomize(item)}
                className="group bg-white rounded-xl overflow-hidden border border-brand-cream/80 hover:border-brand-emerald/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                {/* Image panel */}
                <div className="relative aspect-square overflow-hidden bg-brand-ivory border-b border-brand-cream/40">
                  <img
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={item.image}
                  />
                  {item.chefSpecial && (
                    <span className="absolute top-3 left-3 bg-brand-gold text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow">
                      Master Chef Special
                    </span>
                  )}
                  {item.isVegetarian && (
                    <span 
                      title="Vegetarian"
                      className="absolute top-3 right-3 bg-brand-emerald text-white p-1 rounded-full shadow"
                    >
                      <Leaf className="w-3.5 h-3.5 fill-white" />
                    </span>
                  )}
                </div>

                {/* Info Text */}
                <div className="p-5 flex-grow flex flex-col justify-between space-y-3">
                  <div className="space-y-1">
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="font-serif-display text-base font-bold text-brand-dark leading-tight group-hover:text-brand-emerald transition-colors">
                        {item.name}
                      </h4>
                      <span className="font-extrabold text-brand-emerald font-sans text-base">${item.price}</span>
                    </div>
                    <p className="text-xs text-brand-muted leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-brand-cream/45">
                    {renderSpiciness(item.spicyLevel)}
                    {item.isGlutenFree && (
                      <span className="text-[10px] bg-brand-emerald/10 text-brand-emerald px-2 py-0.5 rounded-full font-bold">
                        GF
                      </span>
                    )}
                    {item.allergens && item.allergens.length > 0 && (
                      <span 
                        title={`Contains Allergens: ${item.allergens.join(', ')}`}
                        className="text-[10px] bg-brand-cream text-brand-muted px-2 py-0.5 rounded-full cursor-help font-semibold"
                      >
                        Allergies ({item.allergens.length})
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Order CTA */}
                <div className="px-5 pb-5 pt-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenCustomize(item);
                    }}
                    className="w-full py-2.5 bg-brand-ivory text-brand-emerald border border-brand-cream rounded-lg text-xs font-bold hover:bg-brand-emerald hover:text-white transition-all flex items-center justify-center gap-2"
                  >
                    <span>Customize &amp; Order</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Interactive Item Customizer Modal */}
      {selectedItemForModal && (
        <div className="fixed inset-0 bg-black/60 z-100 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-lg w-full overflow-hidden border border-brand-cream/90 shadow-2xl animate-scale-up">
            
            {/* Header image/title band */}
            <div className="relative h-[180px] bg-brand-ivory">
              <img
                alt={selectedItemForModal.name}
                className="w-full h-full object-cover"
                src={selectedItemForModal.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <button
                onClick={() => setSelectedItemForModal(null)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/80 text-white rounded-full p-1.5 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-5 text-white pr-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-saffron block">Customizing Delicacy</span>
                <h3 className="font-serif-display text-xl font-bold leading-tight">{selectedItemForModal.name}</h3>
              </div>
            </div>

            {/* Modal details */}
            <div className="p-6 space-y-5 max-h-[65vh] overflow-y-auto">
              <p className="text-xs text-brand-muted leading-relaxed font-sans">
                {selectedItemForModal.description}
              </p>

              {/* Spice customizable selector */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-dark uppercase tracking-wider block">Heat Scale Adjustment</label>
                <div className="grid grid-cols-2 gap-2">
                  {spiceScales.map((scale) => (
                    <button
                      key={scale}
                      type="button"
                      onClick={() => setCustomSpice(scale)}
                      className={`p-2.5 rounded text-left text-xs transition-all ${
                        customSpice === scale
                          ? 'bg-brand-emerald text-white font-bold shadow-xs'
                          : 'bg-brand-ivory text-brand-muted border border-brand-cream hover:border-brand-emerald/40'
                      }`}
                    >
                      {scale}
                    </button>
                  ))}
                </div>
              </div>

              {/* Special culinary notes */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-dark uppercase tracking-wider block">Dietary Exclusions / Prep Notes</label>
                <textarea
                  placeholder="e.g. Please secure entirely nut-free seasoning, milk substitution, low salt prepare..."
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  maxLength={160}
                  className="w-full bg-brand-ivory border border-brand-cream focus:border-brand-emerald rounded-lg p-3 text-xs text-brand-dark focus:outline-none transition-all h-20 resize-none"
                />
              </div>

              {/* Quantity selectors */}
              <div className="flex justify-between items-center pt-3 border-t border-brand-cream">
                <span className="text-xs font-bold text-brand-muted">Number of Portions:</span>
                <div className="flex items-center gap-3 bg-brand-ivory p-1.5 rounded-lg border border-brand-cream">
                  <button
                    onClick={() => setCustomQty(Math.max(1, customQty - 1))}
                    className="p-1 rounded bg-white hover:bg-brand-cream text-brand-dark transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-bold px-2 text-brand-dark">{customQty}</span>
                  <button
                    onClick={() => setCustomQty(customQty + 1)}
                    className="p-1 rounded bg-white hover:bg-brand-cream text-brand-dark transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Price total calculation */}
              <div className="flex justify-between items-center bg-brand-ivory p-3.5 rounded border border-brand-cream">
                <span className="text-xs font-bold text-brand-muted">Calculated Total:</span>
                <span className="text-lg font-bold text-brand-emerald font-sans">
                  ${(selectedItemForModal.price * customQty).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Bottom action bar */}
            <div className="p-4 bg-brand-ivory border-t border-brand-cream flex gap-3">
              <button
                onClick={() => setSelectedItemForModal(null)}
                className="w-1/3 py-3 bg-white text-brand-muted border border-brand-cream hover:bg-brand-cream rounded-full text-xs font-semibold"
              >
                Go Back
              </button>
              <button
                onClick={handleConfirmAdd}
                className="w-2/3 py-3 bg-brand-emerald text-white rounded-full text-xs font-bold shadow-md hover:bg-opacity-95 flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add Custom Order</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Elegant Toast notification trigger on successfully adding card order */}
      {showSnackbar && (
        <div className="fixed bottom-16 sm:bottom-6 right-6 bg-brand-dark text-white p-4 rounded-lg flex items-center justify-between gap-4 shadow-xl z-100 max-w-sm w-full border border-brand-cream/20 animate-slide-in">
          <div className="flex items-center gap-2">
            <span className="bg-brand-emerald text-white p-1 rounded-full">
              <Check className="w-4 h-4" />
            </span>
            <div className="text-xs">
              <p className="font-bold">Added to Dining Session Order!</p>
              <p className="text-gray-300 mt-0.5 h-4 overflow-hidden truncate">{addedItemName}</p>
            </div>
          </div>
          <button 
            onClick={() => setShowSnackbar(false)}
            className="text-gray-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
}