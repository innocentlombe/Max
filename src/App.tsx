import React, { useState, useEffect } from 'react';
import { User, UserRole, Product, Order, CartItem, SupportTicket, Employee, AuditLog } from './types';
import { currentUserMock, initialProducts, initialOrders, initialEmployees, initialTickets, initialAuditLogs } from './mockData';
import { Navbar } from './components/Navbar';
import { HomeStorefront } from './components/HomeStorefront';
import { ShopCatalogue } from './components/ShopCatalogue';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CeoCommandCentre } from './components/CeoCommandCentre';
import { InventoryManager } from './components/InventoryManager';
import { PosSystem } from './components/PosSystem';
import { OrderManagement } from './components/OrderManagement';
import { SupportDesk } from './components/SupportDesk';
import { CustomerPortal } from './components/CustomerPortal';
import { AiAssistantModal } from './components/AiAssistantModal';

export default function App() {
  const [currentRole, setCurrentRole] = useState<UserRole>('ceo');
  const currentUser = currentUserMock[currentRole];

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('innowear_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('innowear_orders');
    return saved ? JSON.parse(saved) : initialOrders;
  });

  const [employees] = useState<Employee[]>(initialEmployees);
  const [tickets, setTickets] = useState<SupportTicket[]>(initialTickets);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(initialAuditLogs);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('innowear_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('innowear_wishlist');
    return saved ? JSON.parse(saved) : ['p-1', 'p-4'];
  });

  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('innowear_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('innowear_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('innowear_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('innowear_wishlist', JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  const handleSwitchRole = (role: UserRole) => {
    setCurrentRole(role);
    // Add audit log for role switch
    const newLog: AuditLog = {
      id: `LOG-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      user: currentUserMock[role].name,
      action: 'Role Switched',
      details: `Switched active session to role: ${role}`,
      category: 'Security',
    };
    setAuditLogs([newLog, ...auditLogs]);
  };

  const handleAddToCart = (product: Product, size: string, color: string) => {
    const existingIndex = cartItems.findIndex(
      (ci) => ci.product.id === product.id && ci.selectedSize === size && ci.selectedColor === color
    );

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      setCartItems(updated);
    } else {
      setCartItems([...cartItems, { product, selectedSize: size, selectedColor: color, quantity: 1 }]);
    }
  };

  const handleUpdateCartQuantity = (index: number, qty: number) => {
    const updated = [...cartItems];
    updated[index].quantity = qty;
    setCartItems(updated);
  };

  const handleRemoveCartItem = (index: number) => {
    setCartItems(cartItems.filter((_, i) => i !== index));
  };

  const handleToggleWishlist = (productId: string) => {
    if (wishlistIds.includes(productId)) {
      setWishlistIds(wishlistIds.filter((id) => id !== productId));
    } else {
      setWishlistIds([...wishlistIds, productId]);
    }
  };

  const handlePlaceOrder = (newOrder: Order) => {
    setOrders([newOrder, ...orders]);
    setCartItems([]);
    // Add audit log
    const newLog: AuditLog = {
      id: `LOG-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      user: currentUser.name,
      action: 'New Order Placed',
      details: `Order #${newOrder.id} placed for ${newOrder.city} (ZMW ${newOrder.totalAmount})`,
      category: 'Sales',
    };
    setAuditLogs([newLog, ...auditLogs]);
  };

  const handleAddProduct = (newProduct: Product) => {
    setProducts([newProduct, ...products]);
    const newLog: AuditLog = {
      id: `LOG-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      user: currentUser.name,
      action: 'Inventory Added',
      details: `Added new product: ${newProduct.name} (${newProduct.branch})`,
      category: 'Inventory',
    };
    setAuditLogs([newLog, ...auditLogs]);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(products.filter((p) => p.id !== productId));
  };

  const handleUpdateDeliveryStatus = (orderId: string, status: Order['deliveryStatus']) => {
    setOrders(
      orders.map((o) => (o.id === orderId ? { ...o, deliveryStatus: status } : o))
    );
  };

  const handleCreateTicket = (ticket: SupportTicket) => {
    setTickets([ticket, ...tickets]);
  };

  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans">
      
      {/* Navbar */}
      <Navbar
        currentUser={currentUser}
        onSwitchRole={handleSwitchRole}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartItems={cartItems}
        wishlistIds={wishlistIds}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setActiveTab('portal')}
        onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeStorefront
            products={products}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            setActiveTab={setActiveTab}
            setSelectedCategory={setSelectedCategory}
          />
        )}

        {activeTab === 'shop' && (
          <ShopCatalogue
            products={products}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        )}

        {activeTab === 'portal' && (
          <CustomerPortal
            currentUser={currentUser}
            orders={orders}
            wishlistProducts={wishlistProducts}
            onSelectProduct={(p) => setSelectedProduct(p)}
          />
        )}

        {activeTab === 'inventory' && (
          <InventoryManager
            products={products}
            onAddProduct={handleAddProduct}
            onDeleteProduct={handleDeleteProduct}
            userRole={currentUser.role}
          />
        )}

        {activeTab === 'pos' && (
          <PosSystem
            products={products}
            onCompletePosSale={handlePlaceOrder}
            branchName={currentUser.branch || 'Lusaka Main'}
          />
        )}

        {activeTab === 'orders' && (
          <OrderManagement
            orders={orders}
            onUpdateDeliveryStatus={handleUpdateDeliveryStatus}
          />
        )}

        {activeTab === 'ceo' && (
          <CeoCommandCentre
            products={products}
            orders={orders}
            employees={employees}
            auditLogs={auditLogs}
          />
        )}

        {activeTab === 'support' && (
          <SupportDesk
            tickets={tickets}
            onCreateTicket={handleCreateTicket}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-amber-500/20 py-12 text-zinc-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <h3 className="font-serif font-bold text-base text-zinc-100">INNOWEAR FASHION COLLECTION</h3>
            <p className="text-zinc-400">Ultimate Enterprise Fashion E-Commerce & Business Management Platform in Zambia (ZMW).</p>
            <p className="text-amber-400 font-semibold">innowearfashioncollection.com</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-zinc-200">Flagship & Branches</h4>
            <p>Lusaka Flagship: Kabulonga Road</p>
            <p>Kitwe Branch: Freedom Avenue</p>
            <p>Ndola Boutique: President Avenue</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-zinc-200">Operating Schedule</h4>
            <p>Opening Time: 07:00 CAT</p>
            <p>Closing Time: 21:00 CAT</p>
            <p>After Hours: Admin & CEO Security Only</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-zinc-200">Secure Payments</h4>
            <p>MTN Mobile Money & Airtel Money</p>
            <p>Zanaco / Stanbic Bank Transfer</p>
            <p>Encrypted Database & Cloud Backups</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 mt-8 border-t border-zinc-900 text-center text-zinc-500">
          © 2026 INNOWEAR FASHION COLLECTION. All Rights Reserved.
        </div>
      </footer>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          isWishlisted={wishlistIds.includes(selectedProduct.id)}
        />
      )}

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
        currentUserEmail={currentUser.email}
        currentUserName={currentUser.name}
      />

      {/* AI Assistant Modal */}
      <AiAssistantModal
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen(false)}
      />

    </div>
  );
}
