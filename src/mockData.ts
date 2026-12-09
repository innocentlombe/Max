import { Product, Order, Employee, SupportTicket, AuditLog, User } from './types';

export const currentUserMock: Record<string, User> = {
  ceo: {
    id: 'u-1',
    name: 'Chanda Mwansa (CEO)',
    email: 'ceo@innowearfashioncollection.com',
    role: 'ceo',
    branch: 'Lusaka Headquarters',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  },
  admin: {
    id: 'u-2',
    name: 'Mulenga Chileshe (Admin)',
    email: 'admin@innowearfashioncollection.com',
    role: 'admin',
    branch: 'Lusaka Main',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200'
  },
  employee: {
    id: 'u-3',
    name: 'Kasonde Banda (Cashier)',
    email: 'kasonde@innowearfashioncollection.com',
    role: 'employee',
    branch: 'Kitwe Branch',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
  },
  customer: {
    id: 'u-4',
    name: 'Natasha Phiri',
    email: 'natasha.phiri@gmail.com',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=200'
  }
};

export const initialProducts: Product[] = [
  {
    id: 'p-1',
    barcode: '6001019283401',
    name: 'Royal Ankara Velvet Blazer',
    category: 'Men',
    purchasePrice: 1200,
    sellingPrice: 2450,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Midnight Black', 'Royal Blue', 'Gold'],
    stockQuantity: 24,
    lowStockThreshold: 5,
    supplier: 'Abuja Luxury Textiles Ltd',
    branch: 'Lusaka Main',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
    description: 'Impeccably tailored luxury velvet blazer featuring authentic West African Ankara pattern accents and satin lapels. Designed for high-profile galas and executive boardrooms.',
    featured: true,
    newArrival: true,
    salesCount: 42
  },
  {
    id: 'p-2',
    barcode: '6001019283402',
    name: 'Zambezi Gold-Trimmed Silk Dress',
    category: 'Women',
    purchasePrice: 950,
    sellingPrice: 1950,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Gold', 'Emerald', 'Burgundy'],
    stockQuantity: 18,
    lowStockThreshold: 4,
    supplier: 'Milan Silk House',
    branch: 'Lusaka Main',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800',
    description: 'Flowing Italian silk evening dress with hand-stitched Zambian gold metallic embroidery along the neckline and hem. Ultimate elegance for discerning women.',
    featured: true,
    newArrival: true,
    salesCount: 58
  },
  {
    id: 'p-3',
    barcode: '6001019283403',
    name: 'Copperbelt Executive Three-Piece Suit',
    category: 'Men',
    purchasePrice: 2200,
    sellingPrice: 4800,
    sizes: ['38', '40', '42', '44', '46'],
    colors: ['Midnight Black', 'Royal Blue', 'Charcoal'],
    stockQuantity: 12,
    lowStockThreshold: 3,
    supplier: 'Savile Row Tailors',
    branch: 'Ndola Boutique',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=800',
    description: 'Supreme wool blend three-piece suit crafted for the modern Zambian CEO and business leader. Crisp silhouette with breathable inner lining.',
    featured: true,
    newArrival: false,
    salesCount: 31
  },
  {
    id: 'p-4',
    barcode: '6001019283404',
    name: 'Savannah Heritage Leather Handbag',
    category: 'Accessories',
    purchasePrice: 800,
    sellingPrice: 1800,
    sizes: ['One Size'],
    colors: ['Cognac Brown', 'Midnight Black', 'Gold'],
    stockQuantity: 30,
    lowStockThreshold: 6,
    supplier: 'Kafue Artisanal Leather',
    branch: 'Lusaka Main',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800',
    description: 'Handcrafted genuine calfskin leather handbag with custom gold-plated brass hardware and traditional geometric engravings.',
    featured: true,
    newArrival: true,
    salesCount: 65
  },
  {
    id: 'p-5',
    barcode: '6001019283405',
    name: 'Victoria Falls Evening Gown',
    category: 'Couture',
    purchasePrice: 2800,
    sellingPrice: 5500,
    sizes: ['S', 'M', 'L'],
    colors: ['Royal Blue', 'Ivory', 'Midnight Black'],
    stockQuantity: 8,
    lowStockThreshold: 2,
    supplier: 'Paris Haute Couture Studio',
    branch: 'Lusaka Main',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800',
    description: 'A breathtaking cascade of sparkling crystal beads and deep blue chiffon mimicking the majestic mists of Victoria Falls.',
    featured: true,
    newArrival: true,
    salesCount: 19
  },
  {
    id: 'p-6',
    barcode: '6001019283406',
    name: 'Kafue Traditional Modern Agbada',
    category: 'Men',
    purchasePrice: 1500,
    sellingPrice: 3200,
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Gold', 'Ivory', 'Royal Blue'],
    stockQuantity: 15,
    lowStockThreshold: 4,
    supplier: 'Lagos Heritage Wear',
    branch: 'Kitwe Branch',
    image: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&q=80&w=800',
    description: 'Regal three-piece Agbada set with intricate gold thread embroidery. Perfect for traditional weddings, ceremonies, and high-end receptions.',
    featured: false,
    newArrival: true,
    salesCount: 27
  },
  {
    id: 'p-7',
    barcode: '6001019283407',
    name: 'Livingstone Oxford Brogue Shoes',
    category: 'Shoes',
    purchasePrice: 650,
    sellingPrice: 1350,
    sizes: ['40', '41', '42', '43', '44', '45'],
    colors: ['Midnight Black', 'Cognac Brown'],
    stockQuantity: 22,
    lowStockThreshold: 5,
    supplier: 'Florence Footwear Artisans',
    branch: 'Ndola Boutique',
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=800',
    description: 'Hand-burnished full-grain leather oxford brogues with Goodyear welted soles for ultimate comfort and durability.',
    featured: false,
    newArrival: false,
    salesCount: 38
  },
  {
    id: 'p-8',
    barcode: '6001019283408',
    name: 'Zambia Eagle Executive Watch',
    category: 'Accessories',
    purchasePrice: 1400,
    sellingPrice: 2900,
    sizes: ['Standard'],
    colors: ['Gold & Black', 'Silver & Blue'],
    stockQuantity: 14,
    lowStockThreshold: 3,
    supplier: 'Geneva Swiss Horology',
    branch: 'Lusaka Main',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800',
    description: 'Automatic mechanical luxury timepiece with sapphire crystal glass, 18k gold plating, and exhibition case back.',
    featured: true,
    newArrival: true,
    salesCount: 25
  }
];

export const initialOrders: Order[] = [
  {
    id: 'ORD-8821',
    customerName: 'Natasha Phiri',
    customerEmail: 'natasha.phiri@gmail.com',
    customerPhone: '+260 97 1234567',
    city: 'Lusaka',
    address: 'Plot 451, Kabulonga Road',
    items: [
      { productId: 'p-2', productName: 'Zambezi Gold-Trimmed Silk Dress', price: 1950, size: 'M', color: 'Gold', quantity: 1 }
    ],
    totalAmount: 1950,
    paymentMethod: 'MTN Mobile Money',
    paymentStatus: 'Paid',
    deliveryStatus: 'Out for Delivery',
    courier: 'DHL Express Zambia',
    date: '2026-12-08 14:30',
    branch: 'Lusaka Main'
  },
  {
    id: 'ORD-8820',
    customerName: 'Dr. Mwila Chibesakunda',
    customerEmail: 'mwila.c@outlook.com',
    customerPhone: '+260 96 9876543',
    city: 'Kitwe',
    address: '12 Freedom Avenue, Nkana East',
    items: [
      { productId: 'p-1', productName: 'Royal Ankara Velvet Blazer', price: 2450, size: 'L', color: 'Royal Blue', quantity: 1 },
      { productId: 'p-4', productName: 'Savannah Heritage Leather Handbag', price: 1800, size: 'One Size', color: 'Cognac Brown', quantity: 1 }
    ],
    totalAmount: 4250,
    paymentMethod: 'Airtel Money',
    paymentStatus: 'Paid',
    deliveryStatus: 'Delivered',
    courier: 'ZamPost Courier',
    date: '2026-12-07 11:15',
    branch: 'Kitwe Branch'
  },
  {
    id: 'ORD-8819',
    customerName: 'Tembo Kachepa',
    customerEmail: 'tembo.k@yahoo.com',
    customerPhone: '+260 95 5544332',
    city: 'Ndola',
    address: '8 President Avenue',
    items: [
      { productId: 'p-3', productName: 'Copperbelt Executive Three-Piece Suit', price: 4800, size: '42', color: 'Midnight Black', quantity: 1 }
    ],
    totalAmount: 4800,
    paymentMethod: 'Bank Transfer (Zanaco/Stanbic)',
    paymentStatus: 'Paid',
    deliveryStatus: 'Dispatched',
    courier: 'Fastjet Cargo',
    date: '2026-12-06 16:45',
    branch: 'Ndola Boutique'
  }
];

export const initialEmployees: Employee[] = [
  { id: 'emp-1', name: 'Kasonde Banda', role: 'Store Manager', branch: 'Lusaka Main', salesMade: 145000, status: 'Active', phone: '+260 97 1112223', email: 'kasonde@innowear.com' },
  { id: 'emp-2', name: 'Mutale Chanda', role: 'Senior Stylist', branch: 'Lusaka Main', salesMade: 98000, status: 'Active', phone: '+260 96 2223334', email: 'mutale@innowear.com' },
  { id: 'emp-3', name: 'Chileshe Mwewa', role: 'POS Cashier', branch: 'Kitwe Branch', salesMade: 76500, status: 'Active', phone: '+260 95 3334445', email: 'chileshe@innowear.com' },
  { id: 'emp-4', name: 'Bwalya Musonda', role: 'Inventory Officer', branch: 'Ndola Boutique', salesMade: 54200, status: 'Active', phone: '+260 97 4445556', email: 'bwalya@innowear.com' }
];

export const initialTickets: SupportTicket[] = [
  {
    id: 'TKT-101',
    customerName: 'Natasha Phiri',
    subject: 'Exchange size for Silk Dress',
    message: 'Hello, can I exchange size M for size L on my Zambezi Silk Dress before delivery?',
    status: 'Resolved',
    date: '2026-12-08',
    reply: 'Hello Natasha, we have updated your order to size L with our Lusaka dispatch team.'
  },
  {
    id: 'TKT-102',
    customerName: 'Kalu Kalusha',
    subject: 'Bulk order inquiry for wedding party',
    message: 'We need 6 pieces of the Kafue Agbada in Gold for groomsmen by next Friday.',
    status: 'In Progress',
    date: '2026-12-07'
  }
];

export const initialAuditLogs: AuditLog[] = [
  { id: 'LOG-501', timestamp: '2026-12-09 08:00:12', user: 'Chanda Mwansa (CEO)', action: 'System Login', details: 'Successful 2FA biometric login from Lusaka Headquarters', category: 'Security' },
  { id: 'LOG-502', timestamp: '2026-12-09 07:30:00', user: 'Mulenga Chileshe (Admin)', action: 'Inventory Restock', details: 'Added 10 units of Royal Ankara Velvet Blazer', category: 'Inventory' },
  { id: 'LOG-503', timestamp: '2026-12-08 18:15:40', user: 'Kasonde Banda (Cashier)', action: 'POS Sale', details: 'Processed retail sale ZMW 2,450.00 (Receipt #POS-902)', category: 'Sales' },
  { id: 'LOG-504', timestamp: '2026-12-08 12:10:05', user: 'Chanda Mwansa (CEO)', action: 'Financial Report Export', details: 'Generated weekly P&L and Cash Flow statement', category: 'Finance' }
];
