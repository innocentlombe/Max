import React from 'react';
import { User, Order, Product } from '../types';
import { formatZMW } from '../utils';
import { Users, ShoppingBag, Heart, Truck, ShieldCheck, Mail, Phone } from 'lucide-react';

interface CustomerPortalProps {
  currentUser: User;
  orders: Order[];
  wishlistProducts: Product[];
  onSelectProduct: (product: Product) => void;
}

export const CustomerPortal: React.FC<CustomerPortalProps> = ({
  currentUser,
  orders,
  wishlistProducts,
  onSelectProduct,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Profile Header */}
      <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
        <img src={currentUser.avatar} alt={currentUser.name} className="w-24 h-24 rounded-full object-cover border-2 border-amber-500 shadow-xl" />
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center space-x-2 bg-amber-500/10 text-amber-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <span>Customer VIP Account</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-zinc-100">{currentUser.name}</h1>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs text-zinc-400">
            <span className="flex items-center space-x-1"><Mail className="w-4 h-4 text-amber-500" /><span>{currentUser.email}</span></span>
            <span className="flex items-center space-x-1"><Phone className="w-4 h-4 text-amber-500" /><span>+260 97 1234567</span></span>
          </div>
        </div>
      </div>

      {/* Orders History */}
      <div className="space-y-6">
        <h2 className="font-serif text-2xl font-bold text-zinc-100">My Order History</h2>
        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-3">
                  <span className="font-serif font-bold text-amber-400">{o.id}</span>
                  <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold rounded">{o.deliveryStatus}</span>
                </div>
                <p className="text-xs text-zinc-300">Destination: {o.address}, {o.city}</p>
                <p className="text-xs text-zinc-500">{o.date} • {o.paymentMethod}</p>
              </div>

              <div className="text-right">
                <span className="text-xs text-zinc-400 block">Total</span>
                <span className="font-serif font-bold text-lg text-amber-400">{formatZMW(o.totalAmount)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Saved Wishlist */}
      <div className="space-y-6">
        <h2 className="font-serif text-2xl font-bold text-zinc-100">Saved Wishlist Items</h2>
        {wishlistProducts.length === 0 ? (
          <p className="text-zinc-500 text-xs">No items saved in wishlist yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlistProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => onSelectProduct(p)}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden cursor-pointer hover:border-amber-500/50 transition group shadow-xl"
              >
                <img src={p.image} alt={p.name} className="w-full h-48 object-cover group-hover:scale-105 transition duration-500" />
                <div className="p-4 space-y-1">
                  <h4 className="font-serif font-bold text-sm text-zinc-100 group-hover:text-amber-400">{p.name}</h4>
                  <p className="font-serif font-bold text-amber-400">{formatZMW(p.sellingPrice)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
