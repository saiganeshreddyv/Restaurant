import React, { useState } from 'react';
import { Calendar, Compass, ShieldAlert, Sparkles, MapPin, CheckCircle, Clock } from 'lucide-react';
import { CULINARY_EXPERIENCES } from '../data';

export default function TheExperienceView() {
  const [activeTab, setActiveTab] = useState('chefs-table');
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Private Chamber Celebration');
  const [inquiryMsg, setInquiryMsg] = useState('');
  const [inquirySuccess, setInquirySuccess] = useState(false);

  const activeExp = CULINARY_EXPERIENCES.find(exp => exp.id === activeTab) || CULINARY_EXPERIENCES[0];

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail) {
      alert('Please fill out Name and Email.');
      return;
    }
    setInquirySuccess(true);
    setInquiryName('');
    setInquiryEmail('');
    setInquiryMsg('');
    setTimeout(() => {
      setInquirySuccess(false);
    }, 6000);
  };

  return (
    <div className="space-y-20 pb-16 animate-fade-in max-w-7xl mx-auto px-6 md:px-16">
      
      {/* Narrative Section */}
      <section className="text-center space-y-4 pt-4">
        <span className="text-[11px] uppercase font-bold tracking-widest text-brand-gold bg-brand-gold/10 px-3 py-1 rounded inline-block">
          Interactive Experiential Map
        </span>
        <h1 className="font-serif-display text-4xl md:text-5xl font-bold text-brand-dark">
          Sensory Masterclasses &amp; Chambers
        </h1>
        <p className="text-brand-muted text-sm max-w-xl mx-auto font-sans">
          Whether joining our premium Chef’s tasting table or hosting private galas inside our handcrafted velvet sanctuaries, let’s design historical luxury.
        </p>
        <div className="w-16 h-1 bg-brand-gold mx-auto rounded-full"></div>
      </section>

      {/* Select Experiential Tabs */}
      <section className="border border-brand-cream bg-white p-2 rounded-xl grid grid-cols-2 max-w-lg mx-auto shadow-sm">
        <button
          onClick={() => setActiveTab('chefs-table')}
          className={`py-3 text-xs font-bold rounded-lg transition-all ${
            activeTab === 'chefs-table'
              ? 'bg-brand-emerald text-white shadow-xs'
              : 'text-brand-muted hover:text-brand-emerald'
          }`}
        >
          Chef's tasting canvas
        </button>
        <button
          onClick={() => setActiveTab('private-dining')}
          className={`py-3 text-xs font-bold rounded-lg transition-all ${
            activeTab === 'private-dining'
              ? 'bg-brand-emerald text-white shadow-xs'
              : 'text-brand-muted hover:text-brand-emerald'
          }`}
        >
          Private dining sanctuary
        </button>
      </section>

      {/* Active Experience detailed frame */}
      <section className="bg-white rounded-xl border border-brand-cream overflow-hidden shadow-md flex flex-col lg:flex-row">
        {/* Left image banner panel */}
        <div className="w-full lg:w-1/2 relative min-h-[250px] lg:min-h-[440px] bg-brand-ivory">
          <img
            alt={activeExp.title}
            className="w-full h-full object-cover"
            src={activeExp.image}
          />
          <div className="absolute inset-0 bg-brand-emerald/15 mix-blend-multiply"></div>
          <div className="absolute top-6 left-6 bg-brand-emerald text-white px-3 py-1 rounded text-[10px] uppercase font-semibold tracking-wider">
            Premium Experience
          </div>
        </div>

        {/* Right content panel */}
        <div className="w-full lg:w-1/2 p-8 md:p-12 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-brand-dark leading-tight">
              {activeExp.title}
            </h3>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-brand-gold">
              <span className="flex items-center gap-1.5 bg-brand-gold/10 px-3 py-1 rounded-full">
                <Clock className="w-3.5 h-3.5" />
                {activeExp.timing}
              </span>
              <span className="bg-brand-emerald/10 text-brand-emerald px-3 py-1 rounded-full font-bold">
                {activeExp.guestsPrice}
              </span>
            </div>
            <p className="text-xs text-brand-muted leading-relaxed font-sans">
              {activeExp.description}
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-brand-cream/80">
            <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">Included In Fine-Dining Session:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeExp.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-brand-dark font-medium">
                  <CheckCircle className="w-4 h-4 text-brand-emerald flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience custom inquiries form */}
      <section className="bg-brand-ivory border border-brand-cream rounded-xl p-8 md:p-12 shadow-sm space-y-8">
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <h3 className="font-serif-display text-2xl font-bold text-brand-dark">Bespoke Gastronomy Inquiries</h3>
          <p className="text-xs text-brand-muted max-w-sm mx-auto">
            Plan completely personalized business boardroom catering, anniversaries, or wedding receptions in our premium rooms.
          </p>
        </div>

        {inquirySuccess ? (
          <div className="py-8 text-center max-w-md mx-auto space-y-3 bg-white p-6 rounded-lg border border-brand-cream">
            <div className="w-12 h-12 bg-brand-emerald/10 text-brand-emerald rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h4 className="font-serif-display text-xl font-bold text-brand-emerald">Inquiry Dispatched Successfully!</h4>
            <p className="text-xs text-brand-muted">
              Chef Vikram and our lead catering coordinator will construct and customize a layout quotation. We shall reply on email within 2 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleInquirySubmit} className="max-w-xl mx-auto space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">Your Name</label>
                <input
                  type="text"
                  required
                  value={inquiryName}
                  onChange={(e) => setInquiryName(e.target.value)}
                  placeholder="Vikram Seth"
                  className="w-full bg-white border border-brand-cream focus:border-brand-emerald rounded-lg p-3 text-xs text-brand-dark focus:outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">Email Address</label>
                <input
                  type="email"
                  required
                  value={inquiryEmail}
                  onChange={(e) => setInquiryEmail(e.target.value)}
                  placeholder="vikram@sethconsulting.com"
                  className="w-full bg-white border border-brand-cream focus:border-brand-emerald rounded-lg p-3 text-xs text-brand-dark focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">Preferred Experience / Chamber</label>
                <select
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full bg-white border border-brand-cream focus:border-brand-emerald rounded-lg p-3 text-xs text-brand-dark focus:outline-none cursor-pointer transition-colors"
                >
                  <option>Corporate Boardroom Culinary Gala</option>
                  <option>Anniversary / Intimate Private Banquet</option>
                  <option>The Green Velvet Sanctuary Exclusives</option>
                  <option>Bespoke 8-Course Tasting Masterclass</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">Estimated Guests size</label>
                <select className="w-full bg-white border border-brand-cream focus:border-brand-emerald rounded-lg p-3 text-xs text-brand-dark focus:outline-none cursor-pointer transition-colors">
                  <option>Lesser than 10 guests</option>
                  <option>10 to 30 guests</option>
                  <option>30 to 80 guests</option>
                  <option>80+ guests</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">Special culinary outline / structural instructions</label>
              <textarea
                value={inquiryMsg}
                onChange={(e) => setInquiryMsg(e.target.value)}
                placeholder="Indicate your preferred date interval, custom spice adjustments, live music choices, or special dietary allergen restrictions."
                maxLength={400}
                className="w-full bg-white border border-brand-cream focus:border-brand-emerald rounded-lg p-3 text-xs text-brand-dark focus:outline-none transition-all h-24 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-brand-emerald text-white py-4 rounded-full text-xs uppercase font-bold tracking-widest hover:bg-opacity-95 transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>Submit Experiential Proposal</span>
            </button>
          </form>
        )}
      </section>

    </div>
  );
}