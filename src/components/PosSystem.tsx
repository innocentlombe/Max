import React, { useState } from 'react';
import { Product, Order } from '../types';
import { formatZMW } from '../utils';
import { Barcode, ShoppingCart, Plus, Minus, Printer, CheckCircle, Search } from 'lucide-react';

interface PosSystemProps {
  products: Product[];
  onCompletePosSale: (order: Order) => void;
  branchName: string;
}

export const PosSystem: React.FC<PosSystemProps> = ({
  products,
  onCompletePosSale,
  branchName,
}) => {
  const [posCart, setPosCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [customerName, setCustomerName] = useState('Walk-in Customer');
  const [paymentMethod, setPaymentMethod] = useState<'POS Cash' | 'MTN Mobile Money' | 'Airtel Money'>('POS Cash');
  const [lastReceipt, setLastReceipt] = useState<Order | null>(null);

  const addToPosCart = (product: Product) => {
    const existing = posCart.find((item) => item.product.id === product.id);
    if (existing) {
      setPosCart(
        posCart.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setPosCart([...posCart, { product, quantity: 1 }]);
    }
  };

  const totalAmount = posCart.reduce((acc, item) => acc + item.product.sellingPrice * item.quantity, 0);

  const handleCheckout = () => {
    if (posCart.length === 0) return;

    const newOrder: Order = {
      id: `POS-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName,
      customerEmail: 'walkin@innowear.com',
      customerPhone: '+260 97 0000000',
      city: branchName,
      address: 'In-Store POS Counter',
      items: posCart.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        price: item.product.sellingPrice,
        size: 'Standard',
        color: 'Default',
        quantity: item.quantity,
      })),
      totalAmount,
      paymentMethod,
      paymentStatus: 'Paid',
      deliveryStatus: 'Delivered',
      courier: 'In-Store Counter',
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      branch: branchName,
    };

    onCompletePosSale(newOrder);
    setLastReceipt(newOrder);
    setPosCart([]);
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.barcode.includes(searchQuery)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-6">
        <div>
          <h1 className="font-serif text-3xl font-bold text-zinc-100">Store POS Terminal</h1>
          <p className="text-zinc-400 text-sm">Branch: <strong className="text-amber-400">{branchName}</strong> • Operating Hours: 07:00 - 21:00</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Product selector grid */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Scan barcode or type product name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-[600px] overflow-y-auto pr-2">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => addToPosCart(p)}
                className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl cursor-pointer hover:border-amber-500/50 transition flex flex-col justify-between space-y-3 group"
              >
                <img src={p.image} alt={p.name} className="w-full h-32 object-cover rounded-xl" />
                <div>
                  <h4 className="font-serif font-bold text-xs text-zinc-100 group-hover:text-amber-400">{p.name}</h4>
                  <p className="font-serif font-bold text-amber-400 text-sm">{formatZMW(p.sellingPrice)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* POS Cart & Receipt */}
        <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 p-6 rounded-2xl flex flex-col justify-between shadow-xl space-y-6">
          
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <h3 className="font-serif font-bold text-base text-zinc-100 flex items-center space-x-2">
                <ShoppingCart className="w-5 h-5 text-amber-400" />
                <span>Current POS Cart</span>
              </h3>
              <span className="text-xs text-amber-500 font-semibold">{posCart.length} items</span>
            </div>

            <div className="space-y-3 max-h-72 overflow-y-auto">
              {posCart.length === 0 ? (
                <p className="text-zinc-500 text-xs text-center py-10">Select products to add to current counter sale.</p>
              ) : (
                posCart.map((item, index) => (
                  <div key={index} className="flex items-center justify-between bg-zinc-950 p-3 rounded-xl border border-zinc-800 text-xs">
                    <div>
                      <p className="font-bold text-zinc-100">{item.product.name}</p>
                      <p className="text-amber-400">{formatZMW(item.product.sellingPrice)} × {item.quantity}</p>
                    </div>
                    <span className="font-bold text-zinc-200">{formatZMW(item.product.sellingPrice * item.quantity)}</span>
                  </div>
                ))
              )}
            </div>

            <div className="space-y-3 pt-4 border-t border-zinc-800">
              <div className="space-y-1">
                <label className="text-xs text-zinc-400">Customer Name</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-100"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-400">Payment Method</label>
                <select
                  value={paymentMethod}
                  onChange={(e: any) => setPaymentMethod(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-100"
                >
                  <option value="POS Cash">POS Cash</option>
                  <option value="MTN Mobile Money">MTN Mobile Money</option>
                  <option value="Airtel Money">Airtel Money</option>
                </select>
              </div>
            </div>

          </div>

          <div className="space-y-4 pt-4 border-t border-zinc-800">
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-zinc-300">Total Due:</span>
              <span className="font-serif font-bold text-2xl text-amber-400">{formatZMW(totalAmount)}</span>
            </div>

            <button
              onClick={handleCheckout}
              disabled={posCart.length === 0}
              className="w-full py-4 bg-amber-500 text-zinc-950 font-bold text-xs rounded-xl hover:bg-amber-400 transition shadow-lg shadow-amber-500/25 disabled:opacity-50"
            >
              Complete Sale & Print Receipt
            </button>
          </div>

        </div>

      </div>

      {/* Last Receipt Modal */}
      {lastReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 backdrop-blur-sm p-4">
          <div className="bg-zinc-900 border border-amber-500/30 rounded-3xl max-w-sm w-full p-8 shadow-2xl relative space-y-6 text-center">
            <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-7 h-7" />
            </div>
            
            <div className="space-y-1">
              <h3 className="font-serif font-bold text-xl text-zinc-100">INNOWEAR FASHION</h3>
              <p className="text-[11px] text-zinc-400">{lastReceipt.branch} • Lusaka, Zambia</p>
              <p className="text-xs font-bold text-amber-400 pt-2">Receipt #{lastReceipt.id}</p>
            </div>

            <div className="border-t border-b border-zinc-800 py-4 text-left space-y-2 text-xs">
              <div className="flex justify-between text-zinc-400">
                <span>Customer:</span>
                <span className="text-zinc-200">{lastReceipt.customerName}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Date:</span>
                <span className="text-zinc-200">{lastReceipt.date}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Payment:</span>
                <span className="text-zinc-200">{lastReceipt.paymentMethod}</span>
              </div>
              <div className="pt-2 border-t border-zinc-800 flex justify-between font-bold text-sm">
                <span>Total:</span>
                <span className="text-amber-400">{formatZMW(lastReceipt.totalAmount)}</span>
              </div>
            </div>

            <button
              onClick={() => setLastReceipt(null)}
              className="w-full py-3 bg-amber-500 text-zinc-950 font-bold text-xs rounded-xl"
            >
              Close Receipt
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
