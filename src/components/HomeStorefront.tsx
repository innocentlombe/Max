import React from 'react';
import { Product } from '../types';
import { formatZMW } from '../utils';
import { Sparkles, ArrowRight, ShieldCheck, Truck, Clock, CreditCard, Heart, Eye } from 'lucide-react';

interface HomeStorefrontProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
  onToggleWishlist: (productId: string) => void;
  wishlistIds: string[];
  setActiveTab: (tab: string) => void;
  setSelectedCategory: (cat: string) => void;
}

export const HomeStorefront: React.FC<HomeStorefrontProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  setActiveTab,
  setSelectedCategory,
}) => {
  const featuredProducts = products.filter((p) => p.featured);
  const newArrivals = products.filter((p) => p.newArrival);

  return (
    <div className="space-y-16 pb-20">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 border-b border-amber-500/20 pt-12 pb-20">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:24px_24px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1.5 rounded-full text-amber-400 text-xs font-semibold tracking-wider uppercase">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Zambia's Premier Luxury Fashion & ERP Hub</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl font-extrabold tracking-tight text-zinc-100 leading-[1.1]">
                Elegance Redefined in <span className="bg-gradient-to-r from-amber-300 via-amber-500 to-amber-200 bg-clip-text text-transparent">Zambian Kwacha</span>
              </h1>

              <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0">
                Experience bespoke African heritage designs, Italian silk couture, executive tailoring, and nationwide delivery across Lusaka, Kitwe, Ndola, and beyond.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setActiveTab('shop');
                  }}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-bold hover:from-amber-400 hover:to-amber-500 transition shadow-xl shadow-amber-500/25 flex items-center justify-center space-x-2"
                >
                  <span>Explore Catalogue</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => {
                    setSelectedCategory('Couture');
                    setActiveTab('shop');
                  }}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-zinc-900 border border-amber-500/30 text-amber-400 font-bold hover:bg-zinc-800 transition flex items-center justify-center space-x-2"
                >
                  <span>Couture & Suits</span>
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-zinc-800/80">
                <div>
                  <p className="font-serif text-2xl font-bold text-amber-400">100%</p>
                  <p className="text-xs text-zinc-400">Authentic Luxury</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-amber-400">ZMW</p>
                  <p className="text-xs text-zinc-400">Local Currency Pricing</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-amber-400">07:00 - 21:00</p>
                  <p className="text-xs text-zinc-400">Daily Store Hours</p>
                </div>
              </div>

            </div>

            {/* Hero Image Grid */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden border border-amber-500/30 shadow-2xl group">
                  <img
                    src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800"
                    alt="Luxury Model"
                    className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent flex items-end p-4">
                    <span className="text-xs font-bold text-amber-300">Royal Ankara Velvet Blazer</span>
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden border border-zinc-800 shadow-xl group">
                  <img
                    src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800"
                    alt="Handbag"
                    className="w-full h-40 object-cover transform group-hover:scale-105 transition duration-500"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative rounded-2xl overflow-hidden border border-zinc-800 shadow-xl group">
                  <img
                    src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800"
                    alt="Silk Dress"
                    className="w-full h-40 object-cover transform group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="relative rounded-2xl overflow-hidden border border-amber-500/30 shadow-2xl group">
                  <img
                    src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800"
                    alt="Evening Gown"
                    className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent flex items-end p-4">
                    <span className="text-xs font-bold text-amber-300">Victoria Falls Gown</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Features Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 backdrop-blur">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400 border border-amber-500/30">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-zinc-100">Nationwide Delivery</h4>
              <p className="text-xs text-zinc-400">Lusaka, Kitwe, Ndola & provinces</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400 border border-amber-500/30">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-zinc-100">Mobile Money & Cards</h4>
              <p className="text-xs text-zinc-400">MTN, Airtel & Bank Transfers</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400 border border-amber-500/30">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-zinc-100">Operating 07:00 - 21:00</h4>
              <p className="text-xs text-zinc-400">Store & online support open</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400 border border-amber-500/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-zinc-100">Verified Quality</h4>
              <p className="text-xs text-zinc-400">Premium craftsmanship guaranteed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Quick Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-zinc-100">Browse Collections</h2>
            <p className="text-zinc-400 text-sm">Select a category to explore bespoke fashion</p>
          </div>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setActiveTab('shop');
            }}
            className="text-amber-400 text-sm font-semibold hover:underline flex items-center space-x-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            { name: 'Men', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=500' },
            { name: 'Women', image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=500' },
            { name: 'Shoes', image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=500' },
            { name: 'Accessories', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=500' },
            { name: 'Couture', image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=500' },
          ].map((cat) => (
            <div
              key={cat.name}
              onClick={() => {
                setSelectedCategory(cat.name);
                setActiveTab('shop');
              }}
              className="group relative h-48 rounded-2xl overflow-hidden cursor-pointer border border-zinc-800 hover:border-amber-500/50 transition shadow-lg"
            >
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent flex items-end p-4">
                <div>
                  <h3 className="font-serif font-bold text-lg text-zinc-100 group-hover:text-amber-400 transition">{cat.name}</h3>
                  <p className="text-[11px] text-zinc-400">Explore items</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Luxury Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-zinc-100">Featured Masterpieces</h2>
            <p className="text-zinc-400 text-sm">Hand-picked luxury items currently in demand</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            return (
              <div
                key={product.id}
                className="group bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col hover:border-amber-500/40 transition shadow-xl"
              >
                <div className="relative h-72 overflow-hidden bg-zinc-950 cursor-pointer" onClick={() => onSelectProduct(product)}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-zinc-950/80 backdrop-blur border border-amber-500/30 text-amber-400 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                    {product.category}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(product.id);
                    }}
                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur transition ${
                      isWishlisted ? 'bg-amber-500 text-zinc-950' : 'bg-zinc-950/80 text-zinc-300 hover:text-amber-400'
                    }`}
                  >
                    <Heart className="w-4 h-4 fill-current" />
                  </button>
                  {product.stockQuantity <= product.lowStockThreshold && (
                    <div className="absolute bottom-3 left-3 bg-red-500/90 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                      Only {product.stockQuantity} left in stock!
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1">
                    <p className="text-[11px] text-amber-500 font-semibold tracking-wider uppercase">{product.branch}</p>
                    <h3
                      onClick={() => onSelectProduct(product)}
                      className="font-serif font-bold text-base text-zinc-100 hover:text-amber-400 cursor-pointer transition"
                    >
                      {product.name}
                    </h3>
                    <p className="text-xs text-zinc-400 line-clamp-2">{product.description}</p>
                  </div>

                  <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-zinc-400 block">Price</span>
                      <span className="font-serif font-bold text-lg text-amber-400">{formatZMW(product.sellingPrice)}</span>
                    </div>
                    <button
                      onClick={() => onAddToCart(product, product.sizes[0], product.colors[0])}
                      className="px-4 py-2 bg-amber-500 text-zinc-950 font-bold text-xs rounded-xl hover:bg-amber-400 transition shadow-md shadow-amber-500/20 flex items-center space-x-1"
                    >
                      <span>Add to Bag</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
