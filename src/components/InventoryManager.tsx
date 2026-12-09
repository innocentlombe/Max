import React, { useState } from 'react';
import { Product, UserRole } from '../types';
import { formatZMW } from '../utils';
import { Package, Plus, Trash2, AlertTriangle, Search, Barcode } from 'lucide-react';

interface InventoryManagerProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  userRole: UserRole;
}

export const InventoryManager: React.FC<InventoryManagerProps> = ({
  products,
  onAddProduct,
  onDeleteProduct,
  userRole,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [name, setName] = useState('');
  const [category, setCategory] = useState<'Men' | 'Women' | 'Shoes' | 'Accessories' | 'Couture'>('Men');
  const [purchasePrice, setPurchasePrice] = useState(1000);
  const [sellingPrice, setSellingPrice] = useState(2000);
  const [stockQuantity, setStockQuantity] = useState(20);
  const [supplier, setSupplier] = useState('Lusaka Textiles Ltd');
  const [branch, setBranch] = useState<'Lusaka Main' | 'Kitwe Branch' | 'Ndola Boutique'>('Lusaka Main');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800');
  const [description, setDescription] = useState('New luxury collection item');

  const canManage = userRole === 'ceo' || userRole === 'admin';

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canManage) {
      alert('Only authorised Admin and CEO accounts can add or delete inventory.');
      return;
    }

    const newProduct: Product = {
      id: `p-${Date.now()}`,
      barcode: `600101${Math.floor(1000000 + Math.random() * 9000000)}`,
      name,
      category,
      purchasePrice: Number(purchasePrice),
      sellingPrice: Number(sellingPrice),
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Midnight Black', 'Gold'],
      stockQuantity: Number(stockQuantity),
      lowStockThreshold: 5,
      supplier,
      branch,
      image,
      description,
      featured: true,
      newArrival: true,
      salesCount: 0,
    };

    onAddProduct(newProduct);
    setIsModalOpen(false);
    setName('');
  };

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.barcode.includes(searchQuery) ||
      p.supplier.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <h1 className="font-serif text-3xl font-bold text-zinc-100">Advanced Inventory ERP</h1>
          <p className="text-zinc-400 text-sm">Manage stock levels, purchase/selling prices, barcodes, and branch distribution</p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search barcode or product..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
            />
          </div>

          {canManage && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-5 py-2.5 bg-amber-500 text-zinc-950 font-bold text-xs rounded-xl hover:bg-amber-400 flex items-center space-x-2 shadow-lg shadow-amber-500/20"
            >
              <Plus className="w-4 h-4" />
              <span>Add Product</span>
            </button>
          )}
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-400 uppercase bg-zinc-950">
                <th className="p-4">Product & Barcode</th>
                <th className="p-4">Category</th>
                <th className="p-4">Branch</th>
                <th className="p-4">Buy Price</th>
                <th className="p-4">Sell Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Supplier</th>
                {canManage && <th className="p-4 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {filtered.map((product) => {
                const isLowStock = product.stockQuantity <= product.lowStockThreshold;
                return (
                  <tr key={product.id} className="hover:bg-zinc-950/40">
                    <td className="p-4 flex items-center space-x-3">
                      <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <p className="font-serif font-bold text-zinc-100">{product.name}</p>
                        <p className="text-[10px] text-zinc-500 flex items-center space-x-1">
                          <Barcode className="w-3 h-3 text-amber-500" />
                          <span>{product.barcode}</span>
                        </p>
                      </div>
                    </td>
                    <td className="p-4 text-zinc-300">{product.category}</td>
                    <td className="p-4 text-amber-400 font-semibold">{product.branch}</td>
                    <td className="p-4 text-zinc-400">{formatZMW(product.purchasePrice)}</td>
                    <td className="p-4 font-bold text-amber-400">{formatZMW(product.sellingPrice)}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center space-x-1 w-fit ${
                        isLowStock ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-emerald-500/20 text-emerald-400'
                      }`}>
                        {isLowStock && <AlertTriangle className="w-3 h-3 mr-1" />}
                        <span>{product.stockQuantity} units</span>
                      </span>
                    </td>
                    <td className="p-4 text-zinc-300">{product.supplier}</td>
                    {canManage && (
                      <td className="p-4 text-right">
                        <button
                          onClick={() => onDeleteProduct(product.id)}
                          className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-lg transition"
                          title="Delete Inventory"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 backdrop-blur-sm p-4">
          <div className="bg-zinc-900 border border-amber-500/30 rounded-3xl max-w-lg w-full p-8 shadow-2xl relative space-y-6">
            <h3 className="font-serif font-bold text-xl text-zinc-100">Add New Inventory Item</h3>
            
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-zinc-400">Product Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400">Category</label>
                  <select
                    value={category}
                    onChange={(e: any) => setCategory(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                  >
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                    <option value="Shoes">Shoes</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Couture">Couture</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400">Branch</label>
                  <select
                    value={branch}
                    onChange={(e: any) => setBranch(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                  >
                    <option value="Lusaka Main">Lusaka Main</option>
                    <option value="Kitwe Branch">Kitwe Branch</option>
                    <option value="Ndola Boutique">Ndola Boutique</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400">Purchase Price (ZMW)</label>
                  <input
                    type="number"
                    required
                    value={purchasePrice}
                    onChange={(e) => setPurchasePrice(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400">Selling Price (ZMW)</label>
                  <input
                    type="number"
                    required
                    value={sellingPrice}
                    onChange={(e) => setSellingPrice(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400">Stock Qty</label>
                  <input
                    type="number"
                    required
                    value={stockQuantity}
                    onChange={(e) => setStockQuantity(Number(e.target.value))}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-400">Supplier Name</label>
                <input
                  type="text"
                  required
                  value={supplier}
                  onChange={(e) => setSupplier(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-400">Image URL</label>
                <input
                  type="text"
                  required
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-400">Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-4 flex space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 bg-zinc-800 text-zinc-300 font-bold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-amber-500 text-zinc-950 font-bold text-xs rounded-xl hover:bg-amber-400"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
