export type PerfumeCategory = 'Men' | 'Women' | 'Unisex' | 'Oud' | 'Testers';

export type OrderStatus = 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered';

export type PaymentMethod =
  | 'COD (Cash on Delivery)'
  | 'EasyPaisa'
  | 'JazzCash'
  | 'Bank Transfer';

export interface BankAccountInfo {
  id: string;
  bankName: string;
  branchName: string;
  branchCode: string;
  accountTitle: string;
  accountNumber: string; // Optional until owner sets real account number in Admin
  iban: string; // Optional until owner sets real IBAN in Admin
}

export type Route =
  | 'home'
  | 'shop'
  | 'testers'
  | 'checkout'
  | 'about'
  | 'contact'
  | 'admin';

export interface ProductSizeOption {
  label: string;
  price: number; // Regular price in PKR
}

export interface Product {
  id: string;
  name: string;
  inspiredBy?: string;
  category: PerfumeCategory;
  description: string;
  topNotes: string;
  heartNotes: string;
  baseNotes: string;
  longevity: string;
  image: string;
  bestseller: boolean;
  inStock: boolean;
  sizes: ProductSizeOption[];
  createdAt: string;
}

export interface CartItem {
  key: string; // unique composite key: productId + sizeLabel (+ custom bundle hash)
  productId: string;
  name: string;
  category: string;
  sizeLabel: string;
  unitPrice: number;
  salePrice: number;
  quantity: number;
  image: string;
  customDetails?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  notes: string;
  paymentMethod: PaymentMethod;
  bankName?: string;
  bankBranch?: string;
  senderName?: string;
  senderAccount?: string;
  transactionId?: string;
  paymentNote?: string;
  paymentDetailsSubmitted?: boolean;
  items: CartItem[];
  subtotalOriginal: number;
  discountAmount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
}

export interface ContactInquiry {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export interface TesterBoxPreset {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  vialsCount: number;
  originalPrice: number;
  scents: string[];
  image: string;
  tag: string;
}

export interface StoreBackupData {
  version: number;
  exportedAt: string;
  products: Product[];
  orders: Order[];
  inquiries: ContactInquiry[];
  adminPasscode?: string;
}
