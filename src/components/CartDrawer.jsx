import React, { useState } from 'react';
import { ShoppingBag, X, Trash2, Plus, Minus, Star, Heart, CheckCircle } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart
}) {
  
  const [checkoutSlip, setCheckoutSlip] = useState(false);
  const [receiptNumber, setReceiptNumber] = useState('');

  if (!isOpen) return null;

  // Calculation parameters
  const subtotal = cartItems.reduce((acc, curr) => acc + (curr.menuItem.price * curr.quantity), 0);
  const luxuryServiceCharge = subtotal * 0.125; // 12.5% London service charge
  const govtVat = subtotal * 0.20; // 20% standard UK VAT
  const totalBill = subtotal > 0 ? (subtotal + luxuryServiceCharge + govtVat) : 0;

  const handleAuthorizeCheckout = () => {
    if (cartItems.length === 0) return;
    const rngId = 'SS-' + Math.floor(100000 + Math.random() * 900000);
    setReceiptNumber(rngId);
    checkoutSlip ? setCheckoutSlip(false) : setCheckoutSlip(true);
  };

  const handleFinishSession = () => {
    setCheckoutSlip(false);
    onClearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-110 flex justify-end">
      {/* Dimmed backdrop overlay */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
      ></div>

      {/* Main sliding sliding drawer */}
      <div className="relative w-full max-w-md h-full bg-white shadow-2xl flex flex-col justify-between border-l border-brand-cream animate-slide-in p-6 z-120">
        
        {/* Header */}
        <div className="flex justify-between items-center border-b border-brand-cream pb-4">
          <div className="flex items-center gap-2 text-brand-emerald">
            <ShoppingBag className="w-5 h-5" />
            <span className="font-serif-display font-extrabold text-lg text-brand-dark">Dining Sequence Cart</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-full text-brand-muted hover:bg-brand-cream/80 hover:text-brand-dark transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {checkoutSlip ? (
          /* IMPECCABLY DESIGNED TRADITIONAL PRINTED SLIP */
          <div className="flex-grow flex flex-col justify-between py-6 overflow-y-auto space-y-6">
            <div className="bg-brand-ivory p-6 rounded-lg border-2 border-dashed border-brand-cream space-y-6 font-sans">
              
              <div className="text-center space-y-1">
                <h4 className="font-serif-display font-black text-xl text-brand-emerald">SAFFRON &amp; SAGE</h4>
                <p className="text-[10px] uppercase font-bold text-brand-muted tracking-widest">Kensington Flagship Fine Dining</p>
                <p className="text-[9px] text-brand-muted">Kensington, London — Registry: +44 20 7946 0123</p>
                <p className="text-[9px] text-brand-muted">Date: {new Date().toLocaleDateString()} — Order Ref: {receiptNumber}</p>
              </div>

              <div className="border-t border-brand-cream/80 pt-3">
                <span className="text-[10px] font-bold text-brand-emerald uppercase tracking-wider block mb-2">Sequence Breakdown</span>
                <div className="space-y-2 text-xs">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between text-brand-dark font-medium leading-tight">
                      <span>{item.menuItem.name} (x{item.quantity})</span>
                      <span className="font-mono">${(item.menuItem.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-dashed border-brand-cream/80 pt-3 space-y-1 text-xs">
                <div className="flex justify-between text-brand-muted">
                  <span>Subtotal</span>
                  <span className="font-mono">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-brand-muted">
                  <span>Fine Service charge (12.5%)</span>
                  <span className="font-mono">${luxuryServiceCharge.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-brand-muted">
                  <span>VAT (20.0%)</span>
                  <span className="font-mono">${govtVat.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-brand-emerald font-extrabold text-sm pt-1.5 border-t border-brand-cream">
                  <span>TOTAL AUTHORIZED</span>
                  <span className="font-mono">${totalBill.toFixed(2)}</span>
                </div>
              </div>

              <div className="bg-white p-3 rounded text-center border border-brand-cream/65 space-y-1.5">
                <div className="flex items-center justify-center gap-1.5 text-brand-emerald font-bold text-xs">
                  <CheckCircle className="w-4 h-4" />
                  <span>Authorized Securely</span>
                </div>
                <p className="text-[9px] text-brand-muted leading-relaxed">
                  Chef Vikram Roy has readied your spice heat scaling. Present this slip or name to the tableside sommelier upon seating.
                </p>
              </div>
            </div>

            <button
              onClick={handleFinishSession}
              className="w-full bg-brand-emerald text-white py-4 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-opacity-95 shadow-md flex items-center justify-center gap-2"
            >
              <span>Conclude Order Sequence</span>
            </button>
          </div>
        ) : (
          /* REGULAR CART FLOW */
          <>
            {cartItems.length === 0 ? (
              <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 py-16">
                <span className="text-4xl text-brand-gold bg-brand-ivory p-4 rounded-full border border-brand-cream animate-bounce">🍽️</span>
                <h4 className="font-serif-display font-bold text-brand-dark text-base">Sequence cart is empty</h4>
                <p className="text-xs text-brand-muted max-w-[240px]">
                  Explore our masterpieces inside the **Interactive Menu** tab and tap Customize to add culinary courses.
                </p>
              </div>
            ) : (
              <div className="flex-grow overflow-y-auto py-4 divide-y divide-brand-cream/60">
                {cartItems.map((item) => (
                  <div key={item.id} className="py-4 flex gap-4 items-start">
                    {/* Thumbnail */}
                    <div className="w-16 h-16 rounded overflow-hidden aspect-square flex-shrink-0 bg-brand-ivory border border-brand-cream/70">
                      <img
                        alt={item.menuItem.name}
                        className="w-full h-full object-cover"
                        src={item.menuItem.image}
                      />
                    </div>

                    {/* Detailed labels */}
                    <div className="flex-grow space-y-1">
                      <div className="flex justify-between items-start gap-2">
                        <h5 className="font-serif-display text-sm font-bold text-brand-dark leading-tight">
                          {item.menuItem.name}
                        </h5>
                        <span className="font-bold text-xs text-brand-emerald whitespace-nowrap font-sans">
                          ${(item.menuItem.price * item.quantity).toFixed(2)}
                        </span>
                      </div>

                      {/* Customization specifics */}
                      {item.specialNotes && item.specialNotes !== 'Traditional Chef Recipe' && (
                        <p className="text-[10px] text-brand-emerald font-medium italic">
                          Spice: {item.specialNotes.split(' (')[0]}
                        </p>
                      )}
                      
                      {item.specialNotes && item.specialNotes.includes('Note:') && (
                        <p className="text-[9px] text-brand-muted h-4 overflow-hidden truncate">
                          "{item.specialNotes.split('Note: ')[1]}"
                        </p>
                      )}

                      {/* Action controllers */}
                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center gap-2 bg-brand-ivory p-1.5 rounded border border-brand-cream/60">
                          <button
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="p-0.5 rounded bg-white hover:bg-brand-cream text-brand-dark text-xs"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-[11px] font-bold px-1 text-brand-dark">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="p-0.5 rounded bg-white hover:bg-brand-cream text-brand-dark text-xs"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-red-500 hover:text-red-700 text-xs font-semibold flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Calculations and CTA */}
            {cartItems.length > 0 && (
              <div className="border-t border-brand-cream/80 pt-4 space-y-4">
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-brand-muted font-medium">
                    <span>Menu Subtotal</span>
                    <span className="font-bold font-sans">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-brand-muted font-medium">
                    <span>Luxury Fine Service (12.5%)</span>
                    <span className="font-bold font-sans">${luxuryServiceCharge.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-brand-muted font-medium">
                    <span>Government VAT (20%)</span>
                    <span className="font-bold font-sans">${govtVat.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-brand-emerald font-extrabold text-sm pt-2 border-t border-brand-cream">
                    <span>GRAND PORTFOLIO TOTAL</span>
                    <span className="font-sans text-base font-extrabold">${totalBill.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={onClearCart}
                    className="w-1/3 py-3 rounded-full text-xs font-bold bg-brand-ivory text-brand-muted hover:bg-brand-cream border border-brand-cream transition-colors"
                  >
                    Clear All
                  </button>
                  <button
                    onClick={handleAuthorizeCheckout}
                    className="w-2/3 py-3 rounded-full text-xs font-bold bg-brand-emerald text-white hover:bg-opacity-95 shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <span>Secure Tableside Order</span>
                  </button>
                </div>
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
}