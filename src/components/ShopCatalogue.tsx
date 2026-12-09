import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { formatZMW } from '../utils';
import { Search, Filter, Heart, ShoppingBag, SlidersHorizontal } from 'lucide-react';

interface ShopCatalogueProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
  onToggleWishlist: (productId: string) => void;
  wishlistIds: string[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
}

export const ShopCatalogue: React.FC<ShopCatalogueProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  selectedCategory,
  setSelectedCategory,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSize, setSelectedSize] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');
  const [sortBy, setSortBy] = useState<'popular' | 'price-low' | 'price-high'>('popular');

  const categories = ['All', 'Men', 'Women', 'Shoes', 'Accessories', 'Couture'];
  const sizes = ['All', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '38', '40', '42', '44', '46'];
  const colors = ['All', 'Midnight Black', 'Royal Blue', 'Gold', 'Emerald', 'Burgundy', 'Ivory', 'Cognac Brown'];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.supplier.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSize = selectedSize === 'All' || product.sizes.includes(selectedSize);
      const matchesColor = selectedColor === 'All' || product.colors.includes(selectedColor);

      return matchesCategory && matchesSearch && matchesSize && matchesColor;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.sellingPrice - b.sellingPrice;
      if (sortBy === 'price-high') return b.sellingPrice - a.sellingPrice;
      return b.salesCount - a.salesCount;
    });
  }, [products, selectedCategory, searchQuery, selectedSize, selectedColor, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <h1 className="font-serif text-3xl font-bold text-zinc-100">Luxury Catalogue</h1>
          <p className="text-zinc-400 text-sm">Discover authentic Zambian and international fashion masterpieces</p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search dresses, suits, accessories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
              selectedCategory === cat
                ? 'bg-amber-500 text-zinc-950 shadow-lg shadow-amber-500/25'
                : 'bg-zinc-900 text-zinc-300 border border-zinc-800 hover:border-amber-500/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filters & Sorting Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-zinc-900/60 border border-zinc-800 p-4 rounded-2xl">
        
        {/* Size Filter */}
        <div className="flex items-center space-x-3">
          <span className="text-xs text-zinc-400 font-medium">Size:</span>
          <select
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
            className="bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-amber-500"
          >
            {sizes.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Color Filter */}
        <div className="flex items-center space-x-3">
          <span className="text-xs text-zinc-400 font-medium">Color:</span>
          <select
            value={selectedColor}
            onChange={(e) => setSelectedColor(e.target.value)}
            className="bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-amber-500"
          >
            {colors.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Sort By */}
        <div className="flex items-center justify-end space-x-3">
          <span className="text-xs text-zinc-400 font-medium">Sort By:</span>
          <select
            value={sortBy}
            onChange={(e: any) => setSortBy(e.target.value)}
            className="bg-zinc-950 border border-zinc-800 text-zinc-200 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-amber-500"
          >
            <option value="popular">Most Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-zinc-900/30 border border-zinc-800 rounded-2xl">
          <p className="text-zinc-400 text-base">No luxury items found matching your filters.</p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
              setSelectedSize('All');
              setSelectedColor('All');
            }}
            className="mt-4 px-6 py-2.5 bg-amber-500 text-zinc-950 font-bold text-xs rounded-xl"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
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
                      className="px-4 py-2 bg-amber-500 text-zinc-950 font-bold text-xs rounded-xl hover:bg-amber-400 transition shadow-md shadow-amber-500/20"
                    >
                      Add to Bag
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
