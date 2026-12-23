import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { BRAND, DEFAULT_BANK_ACCOUNTS, IMAGES } from '../constants';
import { DEFAULT_ORDERS, DEFAULT_PRODUCTS } from '../data/defaultCatalog';
import type {
  BankAccountInfo,
  CartItem,
  ContactInquiry,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  StoreBackupData,
} from '../types';
import { generateOrderId, getDiscountedPrice } from '../utils/format';

const STORAGE_KEYS = {
  store: 'ma_perfumes_store_v1',
  cart: 'ma_perfumes_cart_v1',
  adminAuth: 'ma_perfumes_admin_auth_v1',
};

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'gold' | 'error' | 'neutral';
}

interface PersistedStore {
  products: Product[];
  orders: Order[];
  inquiries: ContactInquiry[];
  bankAccounts: BankAccountInfo[];
  adminPasscode: string;
  testersCleanedV2?: boolean;
  flaconsUpgradedV3?: boolean;
}

const DEFAULT_IMAGE_MAP = new Map(DEFAULT_PRODUCTS.map((p) => [p.id, p.image]));

function isTesterSize(label: string): boolean {
  const lower = label.toLowerCase();
  return lower.includes('5ml') || lower.includes('tester');
}

function isTesterCartItem(item: CartItem): boolean {
  return (
    item.category === 'Testers' ||
    item.productId.startsWith('box-') ||
    item.productId === 'custom-5ml-box' ||
    isTesterSize(item.sizeLabel)
  );
}

function upgradeLegacyImage(product: Product): string {
  const mapped = DEFAULT_IMAGE_MAP.get(product.id);
  if (mapped && (product.image.includes('perfume_') || product.image.includes('tester_gift_box'))) {
    return mapped;
  }
  if (product.image.includes('perfume_fresh_blue')) return IMAGES.flaconCobalt;
  if (product.image.includes('perfume_floral_gold')) return IMAGES.flaconCrystalWomen;
  if (product.image.includes('perfume_royal_amber')) return IMAGES.flaconAmberOud;
  if (product.image.includes('perfume_dark_oud')) return IMAGES.flaconObsidian;
  return product.image;
}

function loadInitialStore(): PersistedStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.store);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedStore>;
      if (Array.isArray(parsed.products) && parsed.products.length > 0) {
        const needsTesterClean = !parsed.testersCleanedV2;
        const needsFlaconUpgrade = !parsed.flaconsUpgradedV3;

        let migratedProducts = parsed.products;
        if (needsTesterClean) {
          migratedProducts = migratedProducts
            .filter((p) => p.category !== 'Testers')
            .map((p) => {
              const keptSizes = p.sizes.filter((s) => !isTesterSize(s.label));
              return {
                ...p,
                sizes: keptSizes.length > 0 ? keptSizes : p.sizes,
              };
            });
        }
        if (needsFlaconUpgrade) {
          migratedProducts = migratedProducts.map((p) => ({
            ...p,
            image: upgradeLegacyImage(p),
          }));
        }

        const normalizePaymentMethod = (method: string): PaymentMethod => {
          if (method === 'EasyPaisa' || method === 'JazzCash' || method === 'Bank Transfer') {
            return method;
          }
          if (method === 'Online Bank Transfer') return 'Bank Transfer';
          return 'COD (Cash on Delivery)';
        };

        const migratedOrders = (
          Array.isArray(parsed.orders)
            ? needsTesterClean
              ? parsed.orders.filter(
                  (o) =>
                    !(o.id === 'MA-1043' && o.items.some((i) => i.productId === 'box-grand-five'))
                )
              : parsed.orders
            : DEFAULT_ORDERS
        ).map((o) => ({
          ...o,
          paymentMethod: normalizePaymentMethod(String(o.paymentMethod)),
        }));

        return {
          products: migratedProducts,
          orders: migratedOrders,
          inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
          bankAccounts:
            Array.isArray(parsed.bankAccounts) && parsed.bankAccounts.length > 0
              ? parsed.bankAccounts
              : DEFAULT_BANK_ACCOUNTS,
          adminPasscode:
            typeof parsed.adminPasscode === 'string' && parsed.adminPasscode.trim()
              ? parsed.adminPasscode
              : BRAND.defaultAdminPasscode,
          testersCleanedV2: true,
          flaconsUpgradedV3: true,
        };
      }
    }
  } catch {
    // Fall back to default catalog
  }
  return {
    products: DEFAULT_PRODUCTS,
    orders: DEFAULT_ORDERS,
    inquiries: [],
    bankAccounts: DEFAULT_BANK_ACCOUNTS,
    adminPasscode: BRAND.defaultAdminPasscode,
    testersCleanedV2: true,
    flaconsUpgradedV3: true,
  };
}

function loadInitialCart(alreadyUpgraded: boolean): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.cart);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        if (alreadyUpgraded) return parsed;
        return parsed
          .filter((i: CartItem) => !isTesterCartItem(i))
          .map((i: CartItem) => ({
            ...i,
            image: DEFAULT_IMAGE_MAP.get(i.productId) ?? i.image,
            salePrice: getDiscountedPrice(i.unitPrice),
          }));
      }
    }
  } catch {
    // Ignore storage parse failure
  }
  return [];
}

interface PlaceOrderPayload {
  customerName: string;
  phone: string;
  city: string;
  address: string;
  notes: string;
  paymentMethod: PaymentMethod;
}

interface PaymentDetailsPayload {
  bankName: string;
  senderName: string;
  senderAccount: string;
  transactionId: string;
  paymentNote: string;
}

export type AdminTabId = 'products' | 'orders' | 'store';

export type PendingAdminAction =
  | { type: 'none' }
  | { type: 'add-product'; category?: Product['category'] }
  | { type: 'edit-product'; productId: string };

interface StoreContextValue {
  products: Product[];
  orders: Order[];
  inquiries: ContactInquiry[];
  bankAccounts: BankAccountInfo[];
  updateBankAccount: (account: BankAccountInfo) => void;
  cart: CartItem[];
  cartCount: number;
  cartTotals: {
    subtotalOriginal: number;
    discountAmount: number;
    subtotal: number;
    deliveryFee: number;
    total: number;
  };
  adminAuthenticated: boolean;
  adminPasscode: string;
  preferredAdminTab: AdminTabId;
  setPreferredAdminTab: (tab: AdminTabId) => void;
  preferredPaymentMethod: PaymentMethod;
  setPreferredPaymentMethod: (method: PaymentMethod) => void;
  pendingAdminAction: PendingAdminAction;
  setPendingAdminAction: (action: PendingAdminAction) => void;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  notify: (text: string, tone?: ToastMessage['tone']) => void;
  addToCart: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  placeOrder: (payload: PlaceOrderPayload) => Order;
  updateOrderPaymentDetails: (orderId: string, details: PaymentDetailsPayload) => Order | null;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  deleteOrder: (orderId: string) => void;
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  addInquiry: (inquiry: Omit<ContactInquiry, 'id' | 'createdAt'>) => ContactInquiry;
  loginAdmin: (passcode: string) => boolean;
  logoutAdmin: () => void;
  setAdminPasscode: (nextPasscode: string) => void;
  exportBackup: () => StoreBackupData;
  importBackup: (jsonString: string) => { ok: boolean; message: string };
  resetToDefaults: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wasUpgraded] = useState<boolean>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.store);
      if (!raw) return false;
      const parsed = JSON.parse(raw) as Partial<PersistedStore>;
      return Boolean(parsed.testersCleanedV2 && parsed.flaconsUpgradedV3);
    } catch {
      return false;
    }
  });

  const [store, setStore] = useState<PersistedStore>(() => loadInitialStore());
  const [cart, setCart] = useState<CartItem[]>(() => loadInitialCart(wasUpgraded));
  const [preferredAdminTab, setPreferredAdminTab] = useState<AdminTabId>('products');
  const [preferredPaymentMethod, setPreferredPaymentMethod] = useState<PaymentMethod>(
    'COD (Cash on Delivery)'
  );
  const [pendingAdminAction, setPendingAdminAction] = useState<PendingAdminAction>({
    type: 'none',
  });
  const [adminAuthenticated, setAdminAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEYS.adminAuth) === '1';
    } catch {
      return false;
    }
  });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.store, JSON.stringify(store));
    } catch {
      // Storage quota warning ignored safely
    }
  }, [store]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage error
    }
  }, [cart]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback((text: string, tone: ToastMessage['tone'] = 'gold') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartTotals = useMemo(() => {
    const subtotalOriginal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const subtotal = cart.reduce(
      (sum, item) => sum + getDiscountedPrice(item.unitPrice) * item.quantity,
      0
    );
    const discountAmount = Math.max(0, subtotalOriginal - subtotal);
    const deliveryFee =
      cart.length === 0 || subtotal >= BRAND.freeDeliveryThreshold
        ? 0
        : BRAND.standardDeliveryFee;
    const total = subtotal + deliveryFee;
    return { subtotalOriginal, discountAmount, subtotal, deliveryFee, total };
  }, [cart]);

  const addToCart = useCallback(
    (item: Omit<CartItem, 'quantity'>, quantity = 1) => {
      const normalizedPrice = getDiscountedPrice(item.unitPrice);
      setCart((prev) => {
        const existingIndex = prev.findIndex((i) => i.key === item.key);
        if (existingIndex >= 0) {
          const next = [...prev];
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: next[existingIndex].quantity + quantity,
          };
          return next;
        }
        return [...prev, { ...item, salePrice: normalizedPrice, quantity }];
      });
      notify(`Added ${item.name} (${item.sizeLabel}) to bag`);
    },
    [notify]
  );

  const updateCartQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setCart((prev) => prev.map((i) => (i.key === key ? { ...i, quantity } : i)));
  }, []);

  const removeFromCart = useCallback(
    (key: string) => {
      setCart((prev) => prev.filter((i) => i.key !== key));
      notify('Item removed from bag', 'neutral');
    },
    [notify]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const placeOrder = useCallback(
    (payload: PlaceOrderPayload): Order => {
      const id = generateOrderId();
      const order: Order = {
        id,
        createdAt: new Date().toISOString(),
        customerName: payload.customerName.trim(),
        phone: payload.phone.trim(),
        city: payload.city.trim(),
        address: payload.address.trim(),
        notes: payload.notes.trim(),
        paymentMethod: payload.paymentMethod,
        paymentDetailsSubmitted: payload.paymentMethod === 'COD (Cash on Delivery)',
        items: cart.map((item) => ({
          ...item,
          salePrice: getDiscountedPrice(item.unitPrice),
        })),
        subtotalOriginal: cartTotals.subtotalOriginal,
        discountAmount: cartTotals.discountAmount,
        subtotal: cartTotals.subtotal,
        deliveryFee: cartTotals.deliveryFee,
        total: cartTotals.total,
        status: 'Pending',
      };
      setStore((prev) => ({ ...prev, orders: [order, ...prev.orders] }));
      setCart([]);
      notify(`Order #${order.id} confirmed`);
      return order;
    },
    [cart, cartTotals, notify]
  );

  const updateOrderPaymentDetails = useCallback(
    (orderId: string, details: PaymentDetailsPayload): Order | null => {
      let updatedOrder: Order | null = null;
      setStore((prev) => ({
        ...prev,
        orders: prev.orders.map((o) => {
          if (o.id !== orderId) return o;
          updatedOrder = {
            ...o,
            bankName: details.bankName.trim() || undefined,
            senderName: details.senderName.trim() || undefined,
            senderAccount: details.senderAccount.trim() || undefined,
            transactionId: details.transactionId.trim() || undefined,
            paymentNote: details.paymentNote.trim() || undefined,
            paymentDetailsSubmitted: true,
          };
          return updatedOrder;
        }),
      }));
      notify(`Payment details saved for Order #${orderId}`);
      return updatedOrder;
    },
    [notify]
  );

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      setStore((prev) => ({
        ...prev,
        orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
      }));
      notify(`Order #${orderId} marked as ${status}`);
    },
    [notify]
  );

  const deleteOrder = useCallback(
    (orderId: string) => {
      setStore((prev) => ({
        ...prev,
        orders: prev.orders.filter((o) => o.id !== orderId),
      }));
      notify(`Order #${orderId} deleted`, 'neutral');
    },
    [notify]
  );

  const addProduct = useCallback(
    (productData: Omit<Product, 'id' | 'createdAt'>) => {
      const slug = productData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const newProduct: Product = {
        ...productData,
        id: `ma-${slug || 'scent'}-${Date.now().toString(36)}`,
        createdAt: new Date().toISOString(),
      };
      setStore((prev) => ({ ...prev, products: [newProduct, ...prev.products] }));
      notify(`${newProduct.name} added to catalog`);
    },
    [notify]
  );

  const updateProduct = useCallback(
    (updated: Product) => {
      setStore((prev) => ({
        ...prev,
        products: prev.products.map((p) => (p.id === updated.id ? updated : p)),
      }));
      notify(`${updated.name} updated`);
    },
    [notify]
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      setStore((prev) => ({
        ...prev,
        products: prev.products.filter((p) => p.id !== productId),
      }));
      notify('Product removed from catalog', 'neutral');
    },
    [notify]
  );

  const addInquiry = useCallback(
    (inquiryData: Omit<ContactInquiry, 'id' | 'createdAt'>): ContactInquiry => {
      const inquiry: ContactInquiry = {
        ...inquiryData,
        id: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString(),
      };
      setStore((prev) => ({ ...prev, inquiries: [inquiry, ...prev.inquiries] }));
      notify('Inquiry sent. Our Nazimabad, Karachi concierge will respond shortly.');
      return inquiry;
    },
    [notify]
  );

  const loginAdmin = useCallback(
    (passcode: string): boolean => {
      if (passcode.trim() === store.adminPasscode) {
        setAdminAuthenticated(true);
        try {
          sessionStorage.setItem(STORAGE_KEYS.adminAuth, '1');
        } catch {
          // Ignore session storage error
        }
        return true;
      }
      return false;
    },
    [store.adminPasscode]
  );

  const logoutAdmin = useCallback(() => {
    setAdminAuthenticated(false);
    try {
      sessionStorage.removeItem(STORAGE_KEYS.adminAuth);
    } catch {
      // Ignore error
    }
  }, []);

  const setAdminPasscode = useCallback(
    (nextPasscode: string) => {
      const clean = nextPasscode.trim();
      if (clean.length < 4) {
        notify('Passcode must be at least 4 characters', 'error');
        return;
      }
      setStore((prev) => ({ ...prev, adminPasscode: clean }));
      notify('Admin passcode updated');
    },
    [notify]
  );

  const exportBackup = useCallback((): StoreBackupData => {
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      products: store.products,
      orders: store.orders,
      inquiries: store.inquiries,
      adminPasscode: store.adminPasscode,
    };
  }, [store]);

  const updateBankAccount = useCallback(
    (updated: BankAccountInfo) => {
      setStore((prev) => ({
        ...prev,
        bankAccounts: prev.bankAccounts.map((b) => (b.id === updated.id ? updated : b)),
      }));
      notify(`${updated.bankName} details updated`);
    },
    [notify]
  );

  const importBackup = useCallback(
    (jsonString: string): { ok: boolean; message: string } => {
      try {
        const parsed = JSON.parse(jsonString) as Partial<StoreBackupData>;
        if (!Array.isArray(parsed.products) || !Array.isArray(parsed.orders)) {
          return {
            ok: false,
            message: 'Invalid backup file. Missing products or orders arrays.',
          };
        }
        setStore((prev) => ({
          products: parsed.products!,
          orders: parsed.orders!,
          inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
          bankAccounts: prev.bankAccounts,
          adminPasscode:
            typeof parsed.adminPasscode === 'string' && parsed.adminPasscode.trim()
              ? parsed.adminPasscode
              : prev.adminPasscode,
          testersCleanedV2: true,
          flaconsUpgradedV3: true,
        }));
        notify(`Imported ${parsed.products.length} products and ${parsed.orders.length} orders`);
        return {
          ok: true,
          message: `Restored ${parsed.products.length} products and ${parsed.orders.length} orders.`,
        };
      } catch {
        return { ok: false, message: 'Could not read JSON file. Please verify its format.' };
      }
    },
    [notify]
  );

  const resetToDefaults = useCallback(() => {
    setStore({
      products: DEFAULT_PRODUCTS,
      orders: DEFAULT_ORDERS,
      inquiries: [],
      bankAccounts: DEFAULT_BANK_ACCOUNTS,
      adminPasscode: BRAND.defaultAdminPasscode,
      testersCleanedV2: true,
      flaconsUpgradedV3: true,
    });
    notify('Store reset to default MA Perfumes catalog', 'neutral');
  }, [notify]);

  const value = useMemo<StoreContextValue>(
    () => ({
      products: store.products,
      orders: store.orders,
      inquiries: store.inquiries,
      bankAccounts: store.bankAccounts,
      updateBankAccount,
      cart,
      cartCount,
      cartTotals,
      adminAuthenticated,
      adminPasscode: store.adminPasscode,
      preferredAdminTab,
      setPreferredAdminTab,
      preferredPaymentMethod,
      setPreferredPaymentMethod,
      pendingAdminAction,
      setPendingAdminAction,
      toasts,
      dismissToast,
      notify,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      placeOrder,
      updateOrderPaymentDetails,
      updateOrderStatus,
      deleteOrder,
      addProduct,
      updateProduct,
      deleteProduct,
      addInquiry,
      loginAdmin,
      logoutAdmin,
      setAdminPasscode,
      exportBackup,
      importBackup,
      resetToDefaults,
    }),
    [
      store,
      cart,
      cartCount,
      cartTotals,
      adminAuthenticated,
      preferredAdminTab,
      preferredPaymentMethod,
      pendingAdminAction,
      toasts,
      dismissToast,
      notify,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      placeOrder,
      updateOrderPaymentDetails,
      updateOrderStatus,
      deleteOrder,
      addProduct,
      updateProduct,
      deleteProduct,
      addInquiry,
      loginAdmin,
      logoutAdmin,
      setAdminPasscode,
      updateBankAccount,
      exportBackup,
      importBackup,
      resetToDefaults,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
