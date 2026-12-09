export type UserRole = 'ceo' | 'admin' | 'employee' | 'customer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  branch?: string;
  avatar?: string;
}

export interface Product {
  id: string;
  barcode: string;
  name: string;
  category: 'Men' | 'Women' | 'Shoes' | 'Accessories' | 'Couture';
  purchasePrice: number; // in ZMW
  sellingPrice: number; // in ZMW
  sizes: string[];
  colors: string[];
  stockQuantity: number;
  lowStockThreshold: number;
  supplier: string;
  branch: 'Lusaka Main' | 'Kitwe Branch' | 'Ndola Boutique';
  image: string;
  description: string;
  featured?: boolean;
  newArrival?: boolean;
  salesCount: number;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  city: string;
  address: string;
  items: {
    productId: string;
    productName: string;
    price: number;
    size: string;
    color: string;
    quantity: number;
  }[];
  totalAmount: number; // in ZMW
  paymentMethod: 'MTN Mobile Money' | 'Airtel Money' | 'Bank Transfer (Zanaco/Stanbic)' | 'Cash on Delivery' | 'POS Cash';
  paymentStatus: 'Paid' | 'Pending' | 'Failed';
  deliveryStatus: 'Processing' | 'Dispatched' | 'Out for Delivery' | 'Delivered';
  courier: string;
  date: string;
  branch: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  branch: string;
  salesMade: number;
  status: 'Active' | 'On Leave' | 'Off Duty';
  phone: string;
  email: string;
}

export interface SupportTicket {
  id: string;
  customerName: string;
  subject: string;
  message: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  date: string;
  reply?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  details: string;
  category: 'Security' | 'Inventory' | 'Sales' | 'Finance';
}
