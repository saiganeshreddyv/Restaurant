import React, { useState } from 'react';
import { ChefHat, Compass, Flame, HelpCircle, Sparkles, BookOpen, Heart } from 'lucide-react';
import { CHEF_PROFILES, STORIES_GALLERY } from '../data';

export default function OurStoryView() {
  const chef = CHEF_PROFILES[0];
  const [activeSpice, setActiveSpice] = useState(0);

  const SPICE_DATA = [
    {
      name: 'Kashmiri Mogra Saffron',
      scientific: 'Crocus sativus',
      origin: 'Kashmir Valley, Northern India',
      aroma: 'Sweet, honey-like, metallic & earthy',
      description: 'Sourced from the crimson stigmata of saffron crocus blossoms. Hand-harvested in autumn dawn to capture the highest crocin density.',
      benefits: 'Known as a natural mood elevator and packed with rich antioxidants.',
      platingRole: 'Infuses our signature Dum Biryani and golden Rasmalai dumplings with color and a delicate sweet-sour musk flavor.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsvgNY-GuparuGugD6dP65wWca12Nxnv-wp-3V-XeRmVM9l1xmuQVH-09vCmlz6IR2C9OjOrviiOOMnN8ULcboiqRK3J0iggkLjQzqjgAeL9AskwVTWtyPRsa3B8RDDKQeFL--tk7zEXdI6j6UthJixoJB1odkWpH8JjH_bXmDtVoUFSfzmlOFH8ipm3kWEcdf-zAu2IeaoNn93oA27VCcfs-RFsldxIcJcslZjgyrLuhn4xaLQymArFcifjL422QPMwgkkEStjT0'
    },
    {
      name: 'Mysore Green Cardamom',
      scientific: 'Elettaria cardamomum',
      origin: 'Western Ghats, Karnataka',
      aroma: 'Camphorous, herbal, piney & citrusy',
      description: 'Hand-picked plump green pods filled with oil-rich black seeds. Sun-dried in shaded mesh lofts to preserve volatiles.',
      benefits: 'Aids delicate enzymatic digestion and offers cool thermogenic relief.',
      platingRole: 'Crushed raw into our Samosa Tart pastry and simmered inside the mango reduction syrups.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYL7RUow3YfdWmwEMmcMWWMcZCNEw4GCWNPT8xYFI8x4Y6oB4Ucfd0bX2RkSpacILfwvn24L2W2eol9TGZoBTXYkWJbtNzEuRM1IxdstsFNTPFZW8Ex-mbOQNQyYsah3DZ-KAkHoMn4NRO0dWKZVP31ZbV7umBqpOZm4P7Tbm95DY0fJSMlJ3J8Mt5mS_-W2JLMKA-Tr4uW5mXlYi4QJRkSwfX0wCWY9KvV9VQhpM6mSwlnxAebVnLsCp32Xp__GVNz0iTBoeEuKs'
    },
    {
      name: 'Kerala Star Anise',
      scientific: 'Illicium verum',
      origin: 'Waynad Foothills, Kerala',
      aroma: 'Licorice, sweet, warm aniseed & woody',
      description: 'Shaped like beautiful eight-pointed wooden stars, containing small sweet seed grains. Smoked gently in cedar bins.',
      benefits: 'Has high concentrations of shikimic acid providing broad health defenses.',
      platingRole: 'The core aromatic spine of Chef Roy’s Signature Butter Chicken stock simmered for twelve continuous hours.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFK1246NrPFSYq7iDwb7XFr2_iUs6Uv9g96lcQnxkXX9jq8V7GYemz94V4nGZgzqmqUGZqQJzEJXwcNlIQPI87HIlUWNpYsf5TmwkvbcqmuaPAbfIDwzxeZYiwIyjaHvvCt_bSY7T8y_fiNNaP0k5Ega7P4jNhY0WhHZHkABSj5Tv5jEhEuihQSSRONnhh4Uzm3YQ8K2usTKtws8RclfJF2PpbLzrOfMGU1vXRagutlsN0v6ovz39VeR8Py-20IITNvR7HsVSuPyw'
    }
  ];

  return (
    <div className="space-y-20 pb-16 animate-fade-in max-w-7xl mx-auto px-6 md:px-16">
      
      {/* Intro Header */}
      <section className="text-center space-y-4 pt-8">
        <span className="text-xs uppercase font-bold tracking-widest text-brand-gold bg-brand-gold/10 px-3 py-1 rounded inline-block">
          Our Heritage Journey
        </span>
        <h1 className="font-serif-display text-4xl md:text-5xl lg:text-6xl text-brand-emerald font-bold tracking-tight">
          A Century of Culinary Alchemy
        </h1>
        <p className="text-brand-muted text-base sm:text-lg max-w-2xl mx-auto italic font-sans">
          "At Saffron & Sage, we don’t merely cook; we seek the timeless code hidden within the ancient spice registers."
        </p>
        <div className="w-24 h-1 bg-brand-gold mx-auto rounded"></div>
      </section>

      {/* Main Narrative Split */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="font-serif-display text-3xl font-bold text-brand-dark leading-tight">
            How Royal Courtyard Recipes Met Contemporary Fine Art
          </h2>
          <p className="text-sm text-brand-muted leading-relaxed font-sans">
            Saffron & Sage was founded with a singular, fierce quest: to strip contemporary Indian cuisine of standard commercial simplifications. Instead, we returned to the historical manuscripts of the Mughal royal court and the imperial kitchens of ancient Awadh.
          </p>
          <p className="text-sm text-brand-muted leading-relaxed font-sans">
            We discovered that true luxury Indian gastronomy resides in the math of spice pairing. Every spice pod carries distinct oil volatiles that unlock completely wild tastes depending on when they are tossed in the firewood fires, how long they are ground on basalt stones, and what pan metallurgy is utilized.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="border-l-4 border-brand-emerald pl-4 py-2">
              <span className="font-serif-display text-3xl font-extrabold text-brand-emerald">12+</span>
              <p className="text-xs text-brand-muted uppercase font-bold tracking-wider mt-1">Hours Simmered Broth</p>
            </div>
            <div className="border-l-4 border-brand-emerald pl-4 py-2">
              <span className="font-serif-display text-3xl font-extrabold text-brand-emerald">100%</span>
              <p className="text-xs text-brand-muted uppercase font-bold tracking-wider mt-1">Sun-dried provenance</p>
            </div>
          </div>
        </div>

        {/* Floating image illustration stack */}
        <div className="relative h-[350px] sm:h-[400px] rounded-xl overflow-hidden shadow-xl group">
          <img 
            alt="Mughal court food heritage story illustration" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAG6szyGWWH2Pe82ZINZOODsVL-p633IjjKEXqryRQ3uM25rDPgPnJ4xJvV5WTZOunaXofUHfJDpwYKdWThq7PdE4AEXbjVGgv9fcQX_nMRWe8k61tV1tfGe1TdaEjlRxsIYwEQhj92g8yfcyvhcB_E4eEBo7inH856MeuipW24KWVRWGNhzIjCFAumzxBlPqCM9ypMu9J8BboFP4Ct8h18cWJOtoMkVv7PocOnYE1p52FpdEH8tf-JI5CrN7QWZOEZeCoZa_sP1g8"
          />
          <div className="absolute inset-0 bg-brand-emerald/10 mix-blend-color"></div>
          <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur p-5 rounded-lg shadow-lg border border-brand-cream/80">
            <span className="text-[10px] font-bold text-brand-emerald uppercase tracking-widest block">The Canvas Interior</span>
            <p className="text-xs text-brand-muted mt-1 leading-relaxed">
              Every detail in Saffron & Sage is handpicked to express modern warmth and premium architectural fine-dining sanctuary.
            </p>
          </div>
        </div>
      </section>

      {/* Meet Executive Chef Vikram Roy */}
      <section className="bg-white p-8 md:p-12 rounded-xl shadow-md border border-brand-cream space-y-10">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Chef Image with stylized frame */}
          <div className="w-full lg:w-2/5 relative">
            <div className="absolute inset-0 bg-brand-gold rounded-xl rotate-3 scale-102 opacity-10"></div>
            <div className="relative rounded-xl overflow-hidden shadow-lg border-2 border-brand-cream aspect-[4/5] bg-brand-ivory">
              <img 
                alt={chef.name} 
                className="w-full h-full object-cover" 
                src={chef.image}
              />
            </div>
          </div>

          {/* Chef Details */}
          <div className="w-full lg:w-3/5 space-y-6">
            <div className="flex items-center gap-3 text-brand-emerald">
              <ChefHat className="w-6 h-6" />
              <span className="font-serif-display font-semibold uppercase tracking-wider text-sm">Culinary Director Profile</span>
            </div>
            
            <h3 className="font-serif-display text-3xl font-extrabold text-brand-dark">
              {chef.name}
            </h3>
            
            <p className="text-xs uppercase tracking-widest font-bold text-brand-gold">
              {chef.role}
            </p>

            <p className="text-sm text-brand-muted leading-relaxed font-sans">
              {chef.bio}
            </p>

            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">Chef Vikram’s Creative Tenets:</h4>
              <ul className="text-xs text-brand-muted space-y-1 list-disc list-inside">
                <li>Never mask high-quality protein or root ingredients; season to enhance, never to drown.</li>
                <li>Leverage regional wood smoking (like cherrywood and dried coconut husk) to lock natural aromatic oils.</li>
                <li>In fine dining, the texture profile is just as critical as tasting levels.</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-brand-cream/60">
              <div>
                <span className="text-[10px] text-brand-muted font-bold block uppercase tracking-wider">Favorite Base Spice</span>
                <span className="text-xs font-bold text-brand-emerald">{chef.favoriteSpice}</span>
              </div>
              <div className="sm:border-l sm:pl-4 border-brand-cream">
                <span className="text-[10px] text-brand-muted font-bold block uppercase tracking-wider">Distinctions</span>
                <span className="text-xs font-bold text-brand-emerald">2x Awarded Modern Pioneer</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Provenced Spice Glossary Slider */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h3 className="font-serif-display text-2xl md:text-3xl font-bold text-brand-emerald">
            The Botanical Provenance Register
          </h3>
          <p className="text-brand-muted text-xs max-w-md mx-auto">
            Click across our core sun-dried botanicals to explore their origin, molecular aroma profiles, and active health benefits.
          </p>
        </div>

        {/* Spice select tabs */}
        <div className="flex flex-wrap justify-center gap-3">
          {SPICE_DATA.map((spice, idx) => (
            <button
              key={spice.name}
              onClick={() => setActiveSpice(idx)}
              className={`p-3 rounded-full text-xs font-bold transition-all ${
                activeSpice === idx 
                  ? 'bg-brand-emerald text-white shadow-md' 
                  : 'bg-white text-brand-muted border border-brand-cream hover:border-brand-emerald/45'
              }`}
            >
              {spice.name}
            </button>
          ))}
        </div>

        {/* Spice detailed display */}
        <div className="bg-white rounded-xl p-6 md:p-8 border border-brand-cream shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="text-[10px] uppercase font-bold text-brand-gold bg-brand-gold/10 px-2.5 py-1 rounded">
              {SPICE_DATA[activeSpice].scientific}
            </span>
            <h4 className="font-serif-display text-2xl font-bold text-brand-dark">
              {SPICE_DATA[activeSpice].name}
            </h4>
            
            <div className="grid grid-cols-2 gap-4 text-xs pt-2">
              <div>
                <span className="text-[10px] font-bold text-brand-muted uppercase block">Origin Provance</span>
                <span className="text-brand-dark font-medium">{SPICE_DATA[activeSpice].origin}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-brand-muted uppercase block">Volatile Aroma</span>
                <span className="text-brand-dark font-medium">{SPICE_DATA[activeSpice].aroma}</span>
              </div>
            </div>

            <p className="text-xs text-brand-muted leading-relaxed pt-2">
              {SPICE_DATA[activeSpice].description}
            </p>

            <div className="bg-brand-ivory p-3.5 rounded border border-brand-cream/80 space-y-2 text-xs">
              <div>
                <img src="" alt="" /><strong className="text-brand-emerald font-semibold block">Holistic Well-being Benefit:</strong>
                <span className="text-brand-muted">{SPICE_DATA[activeSpice].benefits}</span>
              </div>
              <div>
                <strong className="text-brand-emerald font-semibold block">Role on the Plate:</strong>
                <span className="text-brand-muted">{SPICE_DATA[activeSpice].platingRole}</span>
              </div>
            </div>
          </div>

          <div className="h-[220px] sm:h-[300px] rounded-lg overflow-hidden relative shadow-inner">
            <img 
              alt={SPICE_DATA[activeSpice].name} 
              className="w-full h-full object-cover" 
              src={SPICE_DATA[activeSpice].image}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-emerald/30 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Signature Elements Grid */}
      <section className="space-y-8">
        <h3 className="font-serif-display text-2xl font-bold text-brand-dark text-center">
          Saffron & Sage Chronicles
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STORIES_GALLERY.map((story, i) => (
            <div key={i} className="bg-white rounded-xl overflow-hidden border border-brand-cream shadow-sm flex flex-col h-full">
              <div className="h-[180px] overflow-hidden">
                <img 
                  alt={story.title} 
                  className="w-full h-full object-cover" 
                  src={story.image}
                />
              </div>
              <div className="p-5 space-y-2 flex-grow">
                <h4 className="font-serif-display font-bold text-brand-emerald text-lg">
                  {story.title}
                </h4>
                <p className="text-xs text-brand-muted leading-relaxed">
                  {story.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}