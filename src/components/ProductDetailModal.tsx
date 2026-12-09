import React, { useState } from 'react';
import { Product } from '../types';
import { formatZMW } from '../utils';
import { X, Heart, ShoppingBag, ShieldCheck, Truck, Check } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
  onToggleWishlist: (productId: string) => void;
  isWishlisted: boolean;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'Standard');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || 'Default');
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-zinc-900 border border-amber-500/30 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-zinc-950/80 text-zinc-300 hover:text-amber-400 border border-zinc-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Image */}
          <div className="relative h-80 md:h-full bg-zinc-950">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            <div className="absolute top-4 left-4 bg-zinc-950/80 backdrop-blur border border-amber-500/30 text-amber-400 text-xs font-bold px-3 py-1 rounded-full uppercase">
              {product.category}
            </div>
          </div>

          {/* Details */}
          <div className="p-8 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-amber-500 uppercase tracking-wider">{product.branch} Flagship</span>
                <button
                  onClick={() => onToggleWishlist(product.id)}
                  className={`p-2 rounded-full border transition ${
                    isWishlisted ? 'bg-amber-500 text-zinc-950 border-amber-500' : 'bg-zinc-800 text-zinc-300 border-zinc-700 hover:border-amber-500'
                  }`}
                >
                  <Heart className="w-4 h-4 fill-current" />
                </button>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-zinc-100">{product.name}</h2>
              <p className="font-serif text-2xl font-bold text-amber-400">{formatZMW(product.sellingPrice)}</p>

              <p className="text-zinc-300 text-sm leading-relaxed">{product.description}</p>

              {/* Sizes */}
              <div className="space-y-2 pt-2">
                <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider">Select Size:</label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                        selectedSize === sz
                          ? 'bg-amber-500 text-zinc-950 shadow-lg shadow-amber-500/20'
                          : 'bg-zinc-950 text-zinc-300 border border-zinc-800 hover:border-amber-500/40'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div className="space-y-2 pt-2">
                <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider">Select Color:</label>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((col) => (
                    <button
                      key={col}
                      onClick={() => setSelectedColor(col)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                        selectedColor === col
                          ? 'bg-amber-500 text-zinc-950 shadow-lg shadow-amber-500/20'
                          : 'bg-zinc-950 text-zinc-300 border border-zinc-800 hover:border-amber-500/40'
                      }`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stock info */}
              <div className="pt-2 flex items-center space-x-2 text-xs text-zinc-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Supplier: <strong className="text-zinc-200">{product.supplier}</strong></span>
                <span>•</span>
                <span className="text-emerald-400 font-semibold">{product.stockQuantity} in stock</span>
              </div>

            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-zinc-800 flex items-center space-x-4">
              <button
                onClick={handleAdd}
                className="flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-bold hover:from-amber-400 hover:to-amber-500 transition shadow-xl shadow-amber-500/25 flex items-center justify-center space-x-2"
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Added to Bag!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
