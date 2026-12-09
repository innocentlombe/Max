import React from 'react';
import { User, UserRole, CartItem } from '../types';
import { ShoppingBag, Heart, ShieldCheck, Cpu, Store, BarChart3, Package, Users, LifeBuoy, Sparkles, Menu, X } from 'lucide-react';

interface NavbarProps {
  currentUser: User;
  onSwitchRole: (role: UserRole) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartItems: CartItem[];
  wishlistIds: string[];
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAiAssistant: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  onSwitchRole,
  activeTab,
  setActiveTab,
  cartItems,
  wishlistIds,
  onOpenCart,
  onOpenWishlist,
  onOpenAiAssistant,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const navItems = [
    { id: 'home', label: 'Storefront', icon: Store },
    { id: 'shop', label: 'Catalogue', icon: ShoppingBag },
    { id: 'portal', label: 'My Portal', icon: Users },
  ];

  if (currentUser.role === 'ceo' || currentUser.role === 'admin' || currentUser.role === 'employee') {
    navItems.push(
      { id: 'inventory', label: 'Inventory ERP', icon: Package },
      { id: 'pos', label: 'Store POS', icon: BarChart3 },
      { id: 'orders', label: 'Dispatches', icon: Package }
    );
  }

  if (currentUser.role === 'ceo' || currentUser.role === 'admin') {
    navItems.push({ id: 'ceo', label: 'CEO Command', icon: ShieldCheck });
  }

  navItems.push({ id: 'support', label: 'Support', icon: LifeBuoy });

  return (
    <header className="sticky top-0 z-50 bg-zinc-950/95 backdrop-blur-md border-b border-amber-500/20 text-zinc-100">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-zinc-900 via-blue-950 to-zinc-900 text-xs py-1.5 px-4 text-center border-b border-zinc-800 flex items-center justify-between">
        <div className="hidden md:flex items-center space-x-4 text-amber-400 font-medium">
          <span>📍 Lusaka Flagship & Nationwide Delivery across Zambia</span>
          <span>•</span>
          <span>🕒 Operating Hours: 07:00 - 21:00 CAT</span>
        </div>
        <div className="mx-auto md:mx-0 flex items-center space-x-2">
          <span className="text-zinc-400">Currency:</span>
          <span className="bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded font-bold border border-amber-500/30">ZMW (K)</span>
        </div>
        <div className="hidden md:flex items-center space-x-2">
          <span className="text-emerald-400 font-semibold">● PWA Online & Synced</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 via-amber-600 to-blue-900 p-0.5 shadow-lg shadow-amber-500/20 flex items-center justify-center">
              <div className="w-full h-full bg-zinc-950 rounded-[10px] flex items-center justify-center">
                <span className="font-serif font-bold text-xl text-amber-400 tracking-wider">IN</span>
              </div>
            </div>
            <div>
              <span className="font-serif font-bold text-lg md:text-xl tracking-wider bg-gradient-to-r from-zinc-100 via-amber-200 to-amber-400 bg-clip-text text-transparent">
                INNOWEAR
              </span>
              <span className="block text-[10px] tracking-widest text-amber-500/80 uppercase font-semibold">
                Fashion Collection · Zambia
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30 shadow-inner'
                      : 'text-zinc-300 hover:text-amber-300 hover:bg-zinc-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-zinc-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-3">
            
            {/* AI Assistant Button */}
            <button
              onClick={onOpenAiAssistant}
              className="relative group flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-blue-950/80 to-amber-950/80 border border-amber-500/40 text-amber-300 text-xs font-semibold hover:border-amber-400 transition shadow-lg shadow-blue-950/50"
              title="INNOWEAR AI Business & Styling Assistant"
            >
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              <span className="hidden sm:inline">AI Advisor</span>
            </button>

            {/* Wishlist */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-amber-400 hover:border-amber-500/30 transition"
              title="Saved Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistIds.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-zinc-950 font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            {/* Shopping Cart */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl bg-amber-500 text-zinc-950 font-bold hover:bg-amber-400 transition shadow-lg shadow-amber-500/25 flex items-center space-x-1.5 px-3.5"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="text-xs hidden md:inline">Cart</span>
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-zinc-950 text-amber-400 font-bold text-[11px] px-1.5 py-0.5 rounded-full border border-amber-500 shadow">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Role Switcher Dropdown / Badge */}
            <div className="relative group">
              <div className="flex items-center space-x-2 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-1.5 cursor-pointer hover:border-amber-500/40 transition">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-full object-cover border border-amber-500/40"
                />
                <div className="hidden xl:block text-left text-xs">
                  <p className="font-semibold text-zinc-200">{currentUser.name}</p>
                  <p className="text-amber-400 uppercase text-[9px] font-bold tracking-wider">{currentUser.role}</p>
                </div>
              </div>

              {/* Role Switcher Menu */}
              <div className="absolute right-0 mt-2 w-56 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl py-2 hidden group-hover:block z-50">
                <div className="px-4 py-2 border-b border-zinc-800">
                  <p className="text-xs text-zinc-400">Switch Role (Evaluation):</p>
                </div>
                <button
                  onClick={() => onSwitchRole('ceo')}
                  className={`w-full text-left px-4 py-2.5 text-xs font-semibold flex items-center space-x-2 hover:bg-zinc-800 ${currentUser.role === 'ceo' ? 'text-amber-400 bg-zinc-800/50' : 'text-zinc-300'}`}
                >
                  <ShieldCheck className="w-4 h-4 text-amber-500" />
                  <span>CEO Command Centre</span>
                </button>
                <button
                  onClick={() => onSwitchRole('admin')}
                  className={`w-full text-left px-4 py-2.5 text-xs font-semibold flex items-center space-x-2 hover:bg-zinc-800 ${currentUser.role === 'admin' ? 'text-amber-400 bg-zinc-800/50' : 'text-zinc-300'}`}
                >
                  <Package className="w-4 h-4 text-blue-400" />
                  <span>Admin / Inventory ERP</span>
                </button>
                <button
                  onClick={() => onSwitchRole('employee')}
                  className={`w-full text-left px-4 py-2.5 text-xs font-semibold flex items-center space-x-2 hover:bg-zinc-800 ${currentUser.role === 'employee' ? 'text-amber-400 bg-zinc-800/50' : 'text-zinc-300'}`}
                >
                  <BarChart3 className="w-4 h-4 text-emerald-400" />
                  <span>Store Employee / POS</span>
                </button>
                <button
                  onClick={() => onSwitchRole('customer')}
                  className={`w-full text-left px-4 py-2.5 text-xs font-semibold flex items-center space-x-2 hover:bg-zinc-800 ${currentUser.role === 'customer' ? 'text-amber-400 bg-zinc-800/50' : 'text-zinc-300'}`}
                >
                  <Users className="w-4 h-4 text-purple-400" />
                  <span>Customer Portal</span>
                </button>
              </div>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-zinc-900 border-b border-zinc-800 px-4 py-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium ${
                  isActive ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'text-zinc-300'
                }`}
              >
                <Icon className="w-5 h-5 text-amber-500" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
