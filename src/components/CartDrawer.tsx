import React, { useState } from 'react';
import { CartItem, Order } from '../types';
import { formatZMW } from '../utils';
import { sendGmailMessage } from '../utils/gmail';
import { X, ShoppingBag, Trash2, Plus, Minus, CheckCircle, ArrowRight, Mail } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, qty: number) => void;
  onRemoveItem: (index: number) => void;
  onPlaceOrder: (order: Order) => void;
  currentUserEmail: string;
  currentUserName: string;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  currentUserEmail,
  currentUserName,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [customerName, setCustomerName] = useState(currentUserName);
  const [customerEmail, setCustomerEmail] = useState(currentUserEmail);
  const [customerPhone, setCustomerPhone] = useState('+260 97 ');
  const [city, setCity] = useState('Lusaka');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'MTN Mobile Money' | 'Airtel Money' | 'Bank Transfer (Zanaco/Stanbic)' | 'Cash on Delivery'>('MTN Mobile Money');
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [gmailStatus, setGmailStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.sellingPrice * item.quantity, 0);
  const deliveryFee = city === 'Lusaka' ? 150 : 300; // in ZMW
  const total = subtotal + (cartItems.length > 0 ? deliveryFee : 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    const newOrder: Order = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName,
      customerEmail,
      customerPhone,
      city,
      address,
      items: cartItems.map((ci) => ({
        productId: ci.product.id,
        productName: ci.product.name,
        price: ci.product.sellingPrice,
        size: ci.selectedSize,
        color: ci.selectedColor,
        quantity: ci.quantity,
      })),
      totalAmount: total,
      paymentMethod,
      paymentStatus: paymentMethod === 'Cash on Delivery' ? 'Pending' : 'Paid',
      deliveryStatus: 'Processing',
      courier: 'DHL Express Zambia',
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      branch: 'Lusaka Main',
    };

    onPlaceOrder(newOrder);
    setCompletedOrder(newOrder);
    setStep('success');
  };

  const handleSendGmailReceipt = async () => {
    if (!completedOrder) return;
    setGmailStatus('Authenticating Gmail & Sending...');
    const bodyText = `Dear ${completedOrder.customerName},\n\nThank you for your order with INNOWEAR FASHION COLLECTION!\n\nOrder ID: ${completedOrder.id}\nDestination: ${completedOrder.address}, ${completedOrder.city}\nPayment Method: ${completedOrder.paymentMethod}\nTotal Amount: ${formatZMW(completedOrder.totalAmount)}\n\nYour items are being prepared for dispatch across Zambia.\n\nBest regards,\nINNOWEAR FASHION COLLECTION\ninnowearfashioncollection.com`;

    const success = await sendGmailMessage(completedOrder.customerEmail, `INNOWEAR Order Receipt #${completedOrder.id}`, bodyText);
    if (success) {
      setGmailStatus('Gmail receipt sent successfully!');
    } else {
      setGmailStatus('Failed to send Gmail receipt. Please check permissions.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-zinc-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-zinc-900 border-l border-amber-500/30 h-full flex flex-col shadow-2xl relative">
        
        {/* Header */}
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h2 className="font-serif font-bold text-lg text-zinc-100">Shopping Bag ({cartItems.length})</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-zinc-950 text-zinc-400 hover:text-amber-400 border border-zinc-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {step === 'cart' && (
            <>
              {cartItems.length === 0 ? (
                <div className="text-center py-20 space-y-4">
                  <ShoppingBag className="w-16 h-16 text-zinc-700 mx-auto" />
                  <p className="text-zinc-400 text-sm">Your shopping bag is currently empty.</p>
                  <button onClick={onClose} className="px-6 py-2.5 bg-amber-500 text-zinc-950 font-bold text-xs rounded-xl">
                    Explore Catalogue
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item, index) => (
                    <div key={`${item.product.id}-${index}`} className="flex space-x-4 bg-zinc-950 border border-zinc-800 p-4 rounded-2xl relative">
                      <img src={item.product.image} alt={item.product.name} className="w-20 h-20 rounded-xl object-cover" />
                      <div className="flex-1 space-y-1">
                        <h4 className="font-serif font-bold text-sm text-zinc-100">{item.product.name}</h4>
                        <p className="text-[11px] text-zinc-400">Size: <strong className="text-zinc-200">{item.selectedSize}</strong> | Color: <strong className="text-zinc-200">{item.selectedColor}</strong></p>
                        <p className="font-serif font-bold text-amber-400 text-sm">{formatZMW(item.product.sellingPrice)}</p>

                        <div className="flex items-center justify-between pt-2">
                          <div className="flex items-center space-x-2 border border-zinc-800 rounded-lg px-2 py-1 bg-zinc-900">
                            <button onClick={() => onUpdateQuantity(index, Math.max(1, item.quantity - 1))} className="text-zinc-400 hover:text-amber-400">
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-semibold text-zinc-200 px-1">{item.quantity}</span>
                            <button onClick={() => onUpdateQuantity(index, item.quantity + 1)} className="text-zinc-400 hover:text-amber-400">
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button onClick={() => onRemoveItem(index)} className="text-red-400 hover:text-red-300 p-1">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              <h3 className="font-serif font-bold text-base text-amber-400 mb-2">Zambia Delivery & Payment</h3>
              
              <div className="space-y-1">
                <label className="text-xs text-zinc-400">Full Name</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-400">Email Address (for Gmail Receipt)</label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-400">Zambian Mobile Phone (+260)</label>
                <input
                  type="text"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-400">City / Province</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                >
                  <option value="Lusaka">Lusaka Flagship (K 150 Delivery)</option>
                  <option value="Kitwe">Kitwe (Copperbelt) (K 300 Delivery)</option>
                  <option value="Ndola">Ndola (Copperbelt) (K 300 Delivery)</option>
                  <option value="Livingstone">Livingstone (Southern) (K 300 Delivery)</option>
                  <option value="Chipata">Chipata (Eastern) (K 300 Delivery)</option>
                  <option value="Solwezi">Solwezi (North-Western) (K 300 Delivery)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-400">Delivery Street Address</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Plot number, street name, landmark"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-400">Payment Method</label>
                <select
                  value={paymentMethod}
                  onChange={(e: any) => setPaymentMethod(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                >
                  <option value="MTN Mobile Money">MTN Mobile Money (Zambia)</option>
                  <option value="Airtel Money">Airtel Money (Zambia)</option>
                  <option value="Bank Transfer (Zanaco/Stanbic)">Bank Transfer (Zanaco / Stanbic)</option>
                  <option value="Cash on Delivery">Cash on Delivery</option>
                </select>
              </div>

              <div className="pt-4 flex space-x-2">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="px-4 py-3 bg-zinc-800 text-zinc-300 font-bold text-xs rounded-xl hover:bg-zinc-700"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-amber-500 text-zinc-950 font-bold text-xs rounded-xl hover:bg-amber-400 transition shadow-lg shadow-amber-500/25"
                >
                  Complete Order ({formatZMW(total)})
                </button>
              </div>
            </form>
          )}

          {step === 'success' && completedOrder && (
            <div className="text-center py-10 space-y-6">
              <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif font-bold text-xl text-zinc-100">Order Placed Successfully!</h3>
                <p className="text-xs text-zinc-400">Order ID: <strong className="text-amber-400">{completedOrder.id}</strong></p>
                <p className="text-xs text-zinc-300">Receipt saved. You can also send this receipt directly via Gmail.</p>
              </div>

              <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-left space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Total Paid:</span>
                  <span className="font-bold text-amber-400">{formatZMW(completedOrder.totalAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Payment:</span>
                  <span className="text-zinc-200">{completedOrder.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Destination:</span>
                  <span className="text-zinc-200">{completedOrder.city}</span>
                </div>
              </div>

              {/* Gmail Send Button */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={handleSendGmailReceipt}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs rounded-xl hover:from-blue-500 hover:to-indigo-500 transition shadow-lg flex items-center justify-center space-x-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Receipt via Gmail</span>
                </button>
                {gmailStatus && (
                  <p className="text-[11px] text-amber-400 font-semibold">{gmailStatus}</p>
                )}
              </div>

              <button
                onClick={() => {
                  onClose();
                  setStep('cart');
                }}
                className="w-full py-3 bg-zinc-800 text-zinc-200 font-bold text-xs rounded-xl hover:bg-zinc-700"
              >
                Continue Shopping
              </button>
            </div>
          )}

        </div>

        {/* Footer Totals */}
        {step === 'cart' && cartItems.length > 0 && (
          <div className="p-6 border-t border-zinc-800 bg-zinc-950 space-y-4">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span>{formatZMW(subtotal)}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Estimated Delivery ({city})</span>
                <span>{formatZMW(deliveryFee)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-zinc-100 pt-2 border-t border-zinc-800">
                <span>Total</span>
                <span className="text-amber-400 font-serif text-base">{formatZMW(total)}</span>
              </div>
            </div>

            <button
              onClick={() => setStep('checkout')}
              className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-bold text-xs rounded-xl hover:from-amber-400 hover:to-amber-500 transition shadow-xl shadow-amber-500/25 flex items-center justify-center space-x-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
