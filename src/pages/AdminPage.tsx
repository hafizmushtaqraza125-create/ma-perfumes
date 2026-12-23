import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Building2,
  Download,
  Lock,
  LogOut,
  MessageCircle,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { BRAND, IMAGES } from '../constants';
import { useStore } from '../context/StoreContext';
import type {
  BankAccountInfo,
  OrderStatus,
  PerfumeCategory,
  Product,
  ProductSizeOption,
} from '../types';
import {
  buildWhatsAppUrl,
  formatPKR,
  formatShortDate,
  getDiscountedPrice,
} from '../utils/format';
import { LabeledPerfumeBottle } from '../components/LabeledPerfumeBottle';
import { BrandLogo } from '../components/BrandLogo';

type AdminTab = 'products' | 'orders' | 'store';

const STATUS_OPTIONS: OrderStatus[] = ['Pending', 'Confirmed', 'Shipped', 'Delivered'];
const CATEGORY_OPTIONS: PerfumeCategory[] = ['Men', 'Women', 'Unisex', 'Oud', 'Testers'];

const STUDIO_BOTTLE_STYLES = [
  { label: 'Obsidian Black Flacon', src: IMAGES.flaconObsidian },
  { label: 'Midnight Navy Flacon', src: IMAGES.flaconCobalt },
  { label: 'Amber Oud Flacon', src: IMAGES.flaconAmberOud },
  { label: 'Crystal Rose Flacon', src: IMAGES.flaconCrystalWomen },
  { label: 'Honey Gold Flacon', src: IMAGES.flaconHoney },
  { label: '5ml Glass Tester Vial', src: IMAGES.flaconTester },
];

interface ProductFormState {
  editingId: string | null;
  name: string;
  inspiredBy: string;
  category: PerfumeCategory;
  description: string;
  topNotes: string;
  heartNotes: string;
  baseNotes: string;
  longevity: string;
  image: string;
  bestseller: boolean;
  inStock: boolean;
  price5ml: string;
  price30ml: string;
  price50ml: string;
  price100ml: string;
}

const EMPTY_FORM: ProductFormState = {
  editingId: null,
  name: '',
  inspiredBy: '',
  category: 'Unisex',
  description: '',
  topNotes: 'Bergamot, Saffron',
  heartNotes: 'Rose, Amber',
  baseNotes: 'Oud, Vanilla, Musk',
  longevity: '10–12 Hours',
  image: IMAGES.flaconObsidian,
  bestseller: false,
  inStock: true,
  price5ml: '',
  price30ml: '2400',
  price50ml: '3600',
  price100ml: '6200',
};

function productToForm(p: Product): ProductFormState {
  const findPrice = (label: string) => {
    const match = p.sizes.find((s) => s.label.toLowerCase().includes(label));
    return match ? String(match.price) : '';
  };
  return {
    editingId: p.id,
    name: p.name,
    inspiredBy: p.inspiredBy ?? '',
    category: p.category,
    description: p.description,
    topNotes: p.topNotes,
    heartNotes: p.heartNotes,
    baseNotes: p.baseNotes,
    longevity: p.longevity,
    image: p.image,
    bestseller: p.bestseller,
    inStock: p.inStock,
    price5ml: findPrice('5ml'),
    price30ml: findPrice('30ml'),
    price50ml: findPrice('50ml'),
    price100ml: findPrice('100ml'),
  };
}

interface BankAccountEditorCardProps {
  account: BankAccountInfo;
  onSave: (updated: BankAccountInfo) => void;
}

const BankAccountEditorCard: React.FC<BankAccountEditorCardProps> = ({ account, onSave }) => {
  const [accountTitle, setAccountTitle] = useState(account.accountTitle);
  const [accountNumber, setAccountNumber] = useState(account.accountNumber);
  const [iban, setIban] = useState(account.iban);

  useEffect(() => {
    setAccountTitle(account.accountTitle);
    setAccountNumber(account.accountNumber);
    setIban(account.iban);
  }, [account]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...account,
      accountTitle: accountTitle.trim() || BRAND.fullName,
      accountNumber: accountNumber.trim(),
      iban: iban.trim(),
    });
  };

  return (
    <form
      onSubmit={handleSave}
      className="border border-[#262420] bg-[#0d0d0d] p-4 space-y-3"
    >
      <div className="flex items-start justify-between gap-2 border-b border-[#262420] pb-2.5">
        <div>
          <p className="font-serif text-lg text-[#F5F2EA]">{account.bankName}</p>
          <p className="text-[11px] text-[#A39E93]">
            {account.branchName} · Code{' '}
            <span className="text-[#E6C766] tabular-nums">{account.branchCode}</span>
          </p>
        </div>
        <span className="text-[10px] tracking-[0.08em] text-[#8C877C] uppercase whitespace-nowrap">
          {account.accountNumber ? 'Configured' : 'Via WhatsApp'}
        </span>
      </div>

      <div className="space-y-2.5 text-xs">
        <div>
          <label className="block text-[11px] text-[#A39E93]">Account Title</label>
          <input
            type="text"
            value={accountTitle}
            onChange={(e) => setAccountTitle(e.target.value)}
            placeholder={BRAND.fullName}
            className="mt-1 h-9 w-full border border-[#262420] bg-[#141414] px-3 text-xs text-[#F5F2EA] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-[11px] text-[#A39E93]">Account Number</label>
          <input
            type="text"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
            placeholder="Leave blank to share via WhatsApp"
            className="mt-1 h-9 w-full border border-[#262420] bg-[#141414] px-3 text-xs text-[#F5F2EA] placeholder:text-[#6E6A60] tabular-nums focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-[11px] text-[#A39E93]">IBAN (Optional)</label>
          <input
            type="text"
            value={iban}
            onChange={(e) => setIban(e.target.value)}
            placeholder="PKXX XXXX XXXX XXXX XXXX XXXX"
            className="mt-1 h-9 w-full border border-[#262420] bg-[#141414] px-3 text-xs text-[#F5F2EA] placeholder:text-[#6E6A60] tabular-nums focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex h-9 w-full items-center justify-center border border-[#D4AF37]/60 bg-[#D4AF37]/10 px-4 text-[11px] font-medium text-[#E6C766] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-colors whitespace-nowrap cursor-pointer"
      >
        Save Bank Details
      </button>
    </form>
  );
};

export const AdminPage: React.FC = () => {
  const {
    products,
    orders,
    inquiries,
    bankAccounts,
    updateBankAccount,
    adminAuthenticated,
    loginAdmin,
    logoutAdmin,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    deleteOrder,
    exportBackup,
    importBackup,
    resetToDefaults,
    setAdminPasscode,
    preferredAdminTab,
    setPreferredAdminTab,
    pendingAdminAction,
    setPendingAdminAction,
    notify,
  } = useStore();

  const [passcodeInput, setPasscodeInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const activeTab: AdminTab = preferredAdminTab;
  const setActiveTab = setPreferredAdminTab;
  const [form, setForm] = useState<ProductFormState>(EMPTY_FORM);
  const [showProductForm, setShowProductForm] = useState(false);
  const [previewSize, setPreviewSize] = useState<string>('50ml');
  const [newPasscode, setNewPasscode] = useState('');
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const [orderFilter, setOrderFilter] = useState<'All' | OrderStatus>('All');
  const [confirmReset, setConfirmReset] = useState(false);

  const imageFileInputRef = useRef<HTMLInputElement | null>(null);
  const backupFileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!adminAuthenticated || pendingAdminAction.type === 'none') return;
    setActiveTab('products');
    if (pendingAdminAction.type === 'add-product') {
      const cat = pendingAdminAction.category ?? 'Unisex';
      setForm({
        ...EMPTY_FORM,
        category: cat,
        image: cat === 'Testers' ? IMAGES.flaconTester : EMPTY_FORM.image,
      });
      setPreviewSize(cat === 'Testers' ? '5ml Tester' : '50ml');
      setShowProductForm(true);
    } else if (pendingAdminAction.type === 'edit-product') {
      const match = products.find((p) => p.id === pendingAdminAction.productId);
      if (match) {
        setForm(productToForm(match));
        const s50 = match.sizes.find((s) => s.label.toLowerCase().includes('50ml')) ?? match.sizes[0];
        setPreviewSize(s50?.label ?? '50ml');
        setShowProductForm(true);
      }
    }
    setPendingAdminAction({ type: 'none' });
  }, [adminAuthenticated, pendingAdminAction, products, setActiveTab, setPendingAdminAction]);

  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    const pendingOrders = orders.filter((o) => o.status === 'Pending').length;
    return {
      totalOrders: orders.length,
      pendingOrders,
      totalRevenue,
      totalProducts: products.length,
    };
  }, [orders, products]);

  const filteredOrders = useMemo(() => {
    if (orderFilter === 'All') return orders;
    return orders.filter((o) => o.status === orderFilter);
  }, [orders, orderFilter]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginAdmin(passcodeInput)) {
      setLoginError('');
      setPasscodeInput('');
    } else {
      setLoginError('Incorrect passcode. Please try again.');
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      notify('Please select an image smaller than 2MB for local storage.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, image: reader.result as string }));
        notify('Image loaded into product form');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    const sizes: ProductSizeOption[] = [];
    const pushSize = (label: string, val: string) => {
      const n = Number(val);
      if (val.trim() !== '' && Number.isFinite(n) && n > 0) {
        sizes.push({ label, price: Math.round(n) });
      }
    };
    pushSize('30ml', form.price30ml);
    pushSize('50ml', form.price50ml);
    pushSize('100ml', form.price100ml);
    pushSize('5ml Tester', form.price5ml);

    if (sizes.length === 0) {
      notify('Enter at least one valid PKR size price.', 'error');
      return;
    }

    const basePayload = {
      name: form.name.trim(),
      inspiredBy: form.inspiredBy.trim() || undefined,
      category: form.category,
      description: form.description.trim() || 'Fine Extrait de Parfum by MA Perfumes.',
      topNotes: form.topNotes.trim() || 'Bergamot',
      heartNotes: form.heartNotes.trim() || 'Amber, Floral',
      baseNotes: form.baseNotes.trim() || 'Oud, Musk',
      longevity: form.longevity.trim() || '10–12 Hours',
      image: form.image.trim() || IMAGES.flaconObsidian,
      bestseller: form.bestseller,
      inStock: form.inStock,
      sizes,
    };

    if (form.editingId) {
      const existing = products.find((p) => p.id === form.editingId);
      if (existing) {
        updateProduct({ ...existing, ...basePayload });
      }
    } else {
      addProduct(basePayload);
    }

    setForm(EMPTY_FORM);
    setShowProductForm(false);
  };

  const handleExportJson = () => {
    const data = exportBackup();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ma-perfumes-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    notify('Store backup exported as JSON');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const result = importBackup(reader.result);
        setImportStatus(result.message);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  if (!adminAuthenticated) {
    return (
      <div className="mx-auto flex min-h-[68vh] max-w-md items-center px-4 py-16 animate-fade-in">
        <div className="w-full border border-[#262420] bg-[#141414] p-8">
          <div className="flex items-center gap-3.5">
            <BrandLogo size="md" />
            <Lock className="h-5 w-5 text-[#D4AF37]" />
          </div>
          <h1 className="mt-4 font-serif text-3xl text-[#F5F2EA]">Store Control Panel</h1>
          <p className="mt-2 text-xs leading-relaxed text-[#A39E93]">
            Protected workspace for managing {BRAND.name} ({BRAND.locationShort}) products, live
            bottle labels, customer orders, and JSON backups.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs tracking-[0.06em] text-[#C8C3B8]">
                Admin Passcode
              </label>
              <input
                type="password"
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="Enter passcode"
                className="mt-1.5 h-11 w-full border border-[#262420] bg-[#0d0d0d] px-3.5 text-sm text-[#F5F2EA] focus:border-[#D4AF37] focus:outline-none"
                autoFocus
              />
            </div>

            {loginError && <p className="text-xs text-red-400">{loginError}</p>}

            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center bg-[#D4AF37] text-xs font-semibold tracking-[0.08em] text-[#0a0a0a] hover:bg-[#E6C766] transition-colors uppercase cursor-pointer"
            >
              Sign In
            </button>
          </form>

          <p className="mt-5 text-[11px] text-[#7F7A6F]">
            Default passcode:{' '}
            <span className="text-[#C8C3B8] font-mono">{BRAND.defaultAdminPasscode}</span> (can be
            updated in Store Control).
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <section className="border-b border-[#262420] bg-[#0e0e0e]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <BrandLogo size="md" />
              <div>
                <p className="text-xs tracking-[0.14em] text-[#D4AF37] uppercase">
                  {BRAND.name} · {BRAND.locationShort}
                </p>
                <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-medium text-[#F5F2EA]">
                  Control Panel
                </h1>
              </div>
            </div>
            <button
              type="button"
              onClick={logoutAdmin}
              className="inline-flex h-10 items-center gap-2 border border-[#2f2c26] px-4 text-xs text-[#C8C3B8] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Lock Panel</span>
            </button>
          </div>

          {/* Summary KPI Row */}
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="border border-[#262420] bg-[#141414] p-4">
              <span className="block text-[11px] tracking-[0.1em] text-[#A39E93] uppercase">
                Catalog Bottles
              </span>
              <span className="mt-1 block font-serif text-3xl text-[#F5F2EA] tabular-nums">
                {stats.totalProducts}
              </span>
            </div>
            <div className="border border-[#262420] bg-[#141414] p-4">
              <span className="block text-[11px] tracking-[0.1em] text-[#A39E93] uppercase">
                Total Orders
              </span>
              <span className="mt-1 block font-serif text-3xl text-[#F5F2EA] tabular-nums">
                {stats.totalOrders}
              </span>
            </div>
            <div className="border border-[#262420] bg-[#141414] p-4">
              <span className="block text-[11px] tracking-[0.1em] text-[#A39E93] uppercase">
                Pending Dispatch
              </span>
              <span className="mt-1 block font-serif text-3xl text-[#E6C766] tabular-nums">
                {stats.pendingOrders}
              </span>
            </div>
            <div className="border border-[#262420] bg-[#141414] p-4">
              <span className="block text-[11px] tracking-[0.1em] text-[#A39E93] uppercase">
                Order Volume
              </span>
              <span className="mt-1 block font-serif text-2xl sm:text-3xl text-[#F5F2EA] tabular-nums">
                {formatPKR(stats.totalRevenue)}
              </span>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="mt-8 flex flex-wrap gap-2" role="tablist">
            {(
              [
                { id: 'products', label: `Manage Products (${products.length})` },
                { id: 'orders', label: `Orders (${orders.length})` },
                { id: 'store', label: 'Store Control & Backup' },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`border px-5 py-2.5 text-xs font-medium tracking-[0.06em] transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0a0a0a]'
                      : 'border-[#262420] bg-[#141414] text-[#C8C3B8] hover:border-[#D4AF37]/50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* === PRODUCTS TAB === */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl text-[#F5F2EA]">Product Management</h2>
                <p className="text-xs text-[#A39E93]">
                  Add, edit, or delete perfumes. Every bottle label automatically syncs with its
                  exact product name and selected size.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setForm(EMPTY_FORM);
                  setPreviewSize('50ml');
                  setShowProductForm((v) => !v);
                }}
                className="inline-flex h-11 items-center gap-2 bg-[#D4AF37] px-6 text-xs font-semibold tracking-[0.04em] text-[#0a0a0a] hover:bg-[#E6C766] transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>{showProductForm && !form.editingId ? 'Close Form' : 'Add New Product'}</span>
              </button>
            </div>

            {showProductForm && (
              <form
                onSubmit={handleSaveProduct}
                className="grid grid-cols-1 gap-8 border border-[#D4AF37]/40 bg-[#141414] p-6 lg:grid-cols-12"
              >
                {/* Live Bottle Label Preview */}
                <div className="lg:col-span-4 space-y-3">
                  <span className="block text-[11px] tracking-[0.12em] text-[#D4AF37] uppercase">
                    Live Bottle Label Preview
                  </span>
                  <div className="aspect-[3/4] overflow-hidden border border-[#262420] bg-[#0c0c0c]">
                    <LabeledPerfumeBottle
                      name={form.name.trim() || 'Perfume Name'}
                      sizeLabel={previewSize}
                      image={form.image}
                      category={form.category}
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['30ml', '50ml', '100ml', '5ml Tester'].map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setPreviewSize(sz)}
                        className={`border px-2.5 py-1 text-[10px] cursor-pointer ${
                          previewSize === sz
                            ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#E6C766]'
                            : 'border-[#262420] bg-[#0d0d0d] text-[#A39E93]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Form Fields */}
                <div className="lg:col-span-8 space-y-5">
                  <h3 className="font-serif text-2xl text-[#E6C766]">
                    {form.editingId ? `Edit: ${form.name}` : 'Add New Perfume'}
                  </h3>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="block text-xs text-[#C8C3B8]">Perfume Name *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        placeholder="e.g. Royal Saffron Oud"
                        className="mt-1.5 h-10 w-full border border-[#262420] bg-[#0d0d0d] px-3 text-sm text-[#F5F2EA] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#C8C3B8]">Category *</label>
                      <select
                        value={form.category}
                        onChange={(e) => {
                          const cat = e.target.value as PerfumeCategory;
                          setForm((f) => ({
                            ...f,
                            category: cat,
                            image: cat === 'Testers' ? IMAGES.flaconTester : f.image,
                          }));
                          if (cat === 'Testers') setPreviewSize('5ml Tester');
                        }}
                        className="mt-1.5 h-10 w-full border border-[#262420] bg-[#0d0d0d] px-3 text-sm text-[#F5F2EA] focus:border-[#D4AF37] focus:outline-none"
                      >
                        {CATEGORY_OPTIONS.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-[#C8C3B8]">Longevity</label>
                      <input
                        type="text"
                        value={form.longevity}
                        onChange={(e) => setForm((f) => ({ ...f, longevity: e.target.value }))}
                        placeholder="10–12 Hours"
                        className="mt-1.5 h-10 w-full border border-[#262420] bg-[#0d0d0d] px-3 text-sm text-[#F5F2EA] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Product Picture Selector & Upload */}
                  <div>
                    <label className="block text-xs font-medium text-[#E6C766]">
                      Product Picture (Upload Photo from Device, Paste URL, or Pick Studio Bottle)
                    </label>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <select
                        value={
                          STUDIO_BOTTLE_STYLES.some((s) => s.src === form.image)
                            ? form.image
                            : ''
                        }
                        onChange={(e) => {
                          if (e.target.value) {
                            setForm((f) => ({ ...f, image: e.target.value }));
                          }
                        }}
                        className="h-10 w-full border border-[#262420] bg-[#0d0d0d] px-3 text-xs text-[#F5F2EA] focus:border-[#D4AF37] focus:outline-none"
                      >
                        <option value="">Choose realistic studio bottle...</option>
                        {STUDIO_BOTTLE_STYLES.map((style) => (
                          <option key={style.src} value={style.src}>
                            {style.label}
                          </option>
                        ))}
                      </select>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={form.image}
                          onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                          placeholder="Paste image URL"
                          className="h-10 flex-1 border border-[#262420] bg-[#0d0d0d] px-3 text-xs text-[#F5F2EA] focus:border-[#D4AF37] focus:outline-none"
                        />
                        <input
                          ref={imageFileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => imageFileInputRef.current?.click()}
                          className="inline-flex h-10 items-center gap-1.5 border border-[#D4AF37]/60 bg-[#D4AF37]/10 px-3.5 text-xs font-medium text-[#E6C766] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Upload className="h-3.5 w-3.5" />
                          <span>Upload Picture</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-[#C8C3B8]">Description</label>
                    <textarea
                      rows={2}
                      value={form.description}
                      onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                      placeholder="Concise luxury scent description..."
                      className="mt-1.5 w-full border border-[#262420] bg-[#0d0d0d] p-3 text-sm text-[#F5F2EA] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="block text-xs text-[#C8C3B8]">Top Notes</label>
                      <input
                        type="text"
                        value={form.topNotes}
                        onChange={(e) => setForm((f) => ({ ...f, topNotes: e.target.value }))}
                        className="mt-1.5 h-10 w-full border border-[#262420] bg-[#0d0d0d] px-3 text-xs text-[#F5F2EA] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#C8C3B8]">Heart Notes</label>
                      <input
                        type="text"
                        value={form.heartNotes}
                        onChange={(e) => setForm((f) => ({ ...f, heartNotes: e.target.value }))}
                        className="mt-1.5 h-10 w-full border border-[#262420] bg-[#0d0d0d] px-3 text-xs text-[#F5F2EA] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#C8C3B8]">Base Notes</label>
                      <input
                        type="text"
                        value={form.baseNotes}
                        onChange={(e) => setForm((f) => ({ ...f, baseNotes: e.target.value }))}
                        className="mt-1.5 h-10 w-full border border-[#262420] bg-[#0d0d0d] px-3 text-xs text-[#F5F2EA] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs text-[#C8C3B8]">
                      Bottle Prices in PKR (leave any size blank to omit)
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {(
                        [
                          ['30ml', 'price30ml', 'PKR'],
                          ['50ml', 'price50ml', 'PKR'],
                          ['100ml', 'price100ml', 'PKR'],
                          ['5ml Tester (Optional)', 'price5ml', 'Leave blank'],
                        ] as const
                      ).map(([label, key, placeholderText]) => (
                        <div key={key}>
                          <label className="block text-[11px] text-[#A39E93]">{label}</label>
                          <input
                            type="number"
                            min="0"
                            value={form[key]}
                            onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                            placeholder={placeholderText}
                            className="mt-1 h-10 w-full border border-[#262420] bg-[#0d0d0d] px-3 text-xs text-[#F5F2EA] tabular-nums focus:border-[#D4AF37] focus:outline-none"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 text-xs text-[#C8C3B8]">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.bestseller}
                        onChange={(e) => setForm((f) => ({ ...f, bestseller: e.target.checked }))}
                        className="accent-[#D4AF37]"
                      />
                      <span>Feature as Signature</span>
                    </label>
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.inStock}
                        onChange={(e) => setForm((f) => ({ ...f, inStock: e.target.checked }))}
                        className="accent-[#D4AF37]"
                      />
                      <span>In Stock &amp; Available</span>
                    </label>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="submit"
                      className="inline-flex h-10 items-center bg-[#D4AF37] px-6 text-xs font-semibold text-[#0a0a0a] hover:bg-[#E6C766] transition-colors cursor-pointer"
                    >
                      {form.editingId ? 'Save Changes' : 'Add Product to Store'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(EMPTY_FORM);
                        setShowProductForm(false);
                      }}
                      className="inline-flex h-10 items-center border border-[#2f2c26] px-5 text-xs text-[#C8C3B8] hover:text-[#F5F2EA] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* Product List Table with Labeled Bottle Thumbnails */}
            <div className="overflow-x-auto border border-[#262420] bg-[#141414]">
              <table className="w-full min-w-[700px] text-left text-xs">
                <thead className="border-b border-[#262420] bg-[#0f0f0f] text-[11px] tracking-[0.1em] text-[#A39E93] uppercase">
                  <tr>
                    <th className="px-4 py-3.5 font-medium">Fragrance &amp; Bottle</th>
                    <th className="px-4 py-3.5 font-medium">Category</th>
                    <th className="px-4 py-3.5 font-medium">Primary Price</th>
                    <th className="px-4 py-3.5 font-medium">Availability</th>
                    <th className="px-4 py-3.5 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1f1d1a]">
                  {products.map((product) => {
                    const s50 =
                      product.sizes.find((s) => s.label.includes('50ml')) ?? product.sizes[0];
                    return (
                      <tr key={product.id} className="hover:bg-[#191714] transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="h-14 w-11 shrink-0 overflow-hidden bg-[#0c0c0c]">
                              <LabeledPerfumeBottle
                                name={product.name}
                                sizeLabel={s50?.label ?? '50ml'}
                                image={product.image}
                                category={product.category}
                                compact
                              />
                            </div>
                            <div>
                              <p className="font-serif text-lg text-[#F5F2EA]">{product.name}</p>
                              <p className="text-[11px] text-[#8C877C]">
                                {product.sizes.map((s) => s.label).join(' · ')}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-[#C8C3B8]">{product.category}</td>
                        <td className="px-4 py-3 text-[#F5F2EA] tabular-nums">
                          {formatPKR(getDiscountedPrice(s50?.price ?? 0))}{' '}
                          <span className="text-[10px] text-[#8C877C]">({s50?.label})</span>
                        </td>
                        <td className="px-4 py-3 text-[#C8C3B8]">
                          {product.inStock ? 'In Stock' : 'Sold Out'}
                          {product.bestseller ? ' · Signature' : ''}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setForm(productToForm(product));
                                setPreviewSize(s50?.label ?? '50ml');
                                setShowProductForm(true);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }}
                              aria-label={`Edit ${product.name}`}
                              className="inline-flex h-8 items-center gap-1.5 border border-[#D4AF37]/45 px-3 text-[11px] font-medium text-[#E6C766] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-colors cursor-pointer"
                            >
                              <Pencil className="h-3 w-3" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteProduct(product.id)}
                              aria-label={`Delete ${product.name}`}
                              className="inline-flex h-8 items-center gap-1 border border-[#2f2c26] px-2.5 text-[11px] text-[#A39E93] hover:border-red-500/50 hover:text-red-400 transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-3 w-3" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* === ORDERS TAB === */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-serif text-2xl text-[#F5F2EA]">Customer Orders</h2>
              <div className="flex flex-wrap gap-1.5">
                {(['All', ...STATUS_OPTIONS] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setOrderFilter(status)}
                    className={`border px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                      orderFilter === status
                        ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#E6C766]'
                        : 'border-[#262420] bg-[#141414] text-[#A39E93] hover:text-[#F5F2EA]'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {filteredOrders.length === 0 ? (
              <div className="border border-[#262420] bg-[#141414] p-12 text-center text-sm text-[#A39E93]">
                No orders match this status yet.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredOrders.map((order) => {
                  const cleanPhone = order.phone.replace(/\D/g, '');
                  const waPhone = cleanPhone.startsWith('0')
                    ? `92${cleanPhone.slice(1)}`
                    : cleanPhone;
                  const waLink = buildWhatsAppUrl(
                    `Assalam-o-Alaikum ${order.customerName}, regarding your ${BRAND.name} (${BRAND.locationShort}) Order #${order.id} (Status: ${order.status}, Total: ${formatPKR(order.total)}).`
                  ).replace(BRAND.whatsappNumber, waPhone || BRAND.whatsappNumber);

                  return (
                    <article
                      key={order.id}
                      className="border border-[#262420] bg-[#141414] p-5 sm:p-6"
                    >
                      <div className="flex flex-col justify-between gap-4 border-b border-[#262420] pb-4 md:flex-row md:items-center">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A39E93]">
                            <span className="font-semibold text-[#E6C766] tabular-nums">
                              #{order.id}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{formatShortDate(order.createdAt)}</span>
                            <span aria-hidden="true">·</span>
                            <span>{order.paymentMethod}</span>
                          </div>
                          <h3 className="mt-1 font-serif text-2xl text-[#F5F2EA]">
                            {order.customerName}
                          </h3>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <select
                            aria-label={`Order status for ${order.id}`}
                            value={order.status}
                            onChange={(e) =>
                              updateOrderStatus(order.id, e.target.value as OrderStatus)
                            }
                            className="h-9 border border-[#D4AF37]/40 bg-[#0d0d0d] px-3 text-xs text-[#E6C766] focus:border-[#D4AF37] focus:outline-none cursor-pointer"
                          >
                            {STATUS_OPTIONS.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                          <a
                            href={waLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1.5 border border-[#2f2c26] px-3 text-xs text-[#F5F2EA] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Message</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => deleteOrder(order.id)}
                            aria-label={`Delete order ${order.id}`}
                            className="inline-flex h-9 w-9 items-center justify-center border border-[#2f2c26] text-[#8C877C] hover:border-red-500/50 hover:text-red-400 transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-12">
                        <div className="md:col-span-5 text-xs text-[#C8C3B8] space-y-1">
                          <p className="tabular-nums">Phone: {order.phone}</p>
                          <p>City: {order.city}</p>
                          <p>Address: {order.address}</p>
                          {order.bankName && (
                            <p className="text-[#E6C766]">
                              Bank / Service: {order.bankName}
                              {order.bankBranch ? ` (${order.bankBranch})` : ''}
                            </p>
                          )}
                          {order.senderName && (
                            <p className="text-[#C8C3B8]">Sender: {order.senderName}</p>
                          )}
                          {order.senderAccount && (
                            <p className="text-[#A39E93] tabular-nums">
                              Account / Mobile: {order.senderAccount}
                            </p>
                          )}
                          {order.transactionId && (
                            <p className="text-[#E6C766] tabular-nums">
                              TID / Ref: {order.transactionId}
                            </p>
                          )}
                          {order.paymentNote && (
                            <p className="text-[#A39E93]">Payment Note: {order.paymentNote}</p>
                          )}
                          {order.notes && <p className="text-[#A39E93]">Notes: {order.notes}</p>}
                        </div>

                        <div className="md:col-span-5 text-xs text-[#C8C3B8] space-y-1.5">
                          {order.items.map((item) => (
                            <div key={item.key} className="flex justify-between gap-2">
                              <span>
                                {item.name} ({item.sizeLabel}) × {item.quantity}
                              </span>
                              <span className="tabular-nums text-[#F5F2EA]">
                                {formatPKR(item.salePrice * item.quantity)}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="md:col-span-2 md:text-right">
                          <span className="block text-[10px] tracking-[0.12em] text-[#A39E93] uppercase">
                            Total
                          </span>
                          <span className="mt-1 block text-lg font-semibold text-[#E6C766] tabular-nums">
                            {formatPKR(order.total)}
                          </span>
                          <span className="block text-[10px] text-[#7F7A6F]">
                            {order.deliveryFee === 0
                              ? 'Free Delivery'
                              : `+${formatPKR(order.deliveryFee)} ship`}
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {inquiries.length > 0 && (
              <div className="pt-8 border-t border-[#262420]">
                <h3 className="font-serif text-2xl text-[#F5F2EA]">
                  Customer Inquiries ({inquiries.length})
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="border border-[#262420] bg-[#141414] p-5 text-xs">
                      <div className="flex items-center justify-between text-[#A39E93]">
                        <span className="text-[#D4AF37] tabular-nums">{inq.id}</span>
                        <span>{formatShortDate(inq.createdAt)}</span>
                      </div>
                      <p className="mt-2 font-serif text-xl text-[#F5F2EA]">{inq.name}</p>
                      <p className="mt-1 text-[#C8C3B8] tabular-nums">
                        {inq.phone} {inq.email ? `· ${inq.email}` : ''}
                      </p>
                      <p className="mt-1 text-[#D4AF37]">{inq.subject}</p>
                      <p className="mt-2 leading-relaxed text-[#A39E93]">{inq.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* === STORE CONTROL TAB === */}
        {activeTab === 'store' && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border border-[#262420] bg-[#141414] p-6 space-y-4">
              <h2 className="font-serif text-2xl text-[#F5F2EA]">Export &amp; Import Backup</h2>
              <p className="text-xs leading-relaxed text-[#A39E93]">
                Download a complete JSON backup of all {BRAND.name} products, orders, and inquiries
                regularly so no data is ever lost.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex h-10 items-center gap-2 bg-[#D4AF37] px-5 text-xs font-semibold text-[#0a0a0a] hover:bg-[#E6C766] transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Export JSON Backup</span>
                </button>

                <input
                  ref={backupFileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportJson}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => backupFileInputRef.current?.click()}
                  className="inline-flex h-10 items-center gap-2 border border-[#2f2c26] px-5 text-xs text-[#F5F2EA] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>Import JSON Backup</span>
                </button>
              </div>

              {importStatus && (
                <p className="border border-[#D4AF37]/30 bg-[#0d0d0d] px-3 py-2 text-xs text-[#E6C766]">
                  {importStatus}
                </p>
              )}
            </div>

            <div className="border border-[#262420] bg-[#141414] p-6 space-y-6">
              <div>
                <h2 className="font-serif text-2xl text-[#F5F2EA]">Update Admin Passcode</h2>
                <div className="mt-3 flex gap-2">
                  <input
                    type="password"
                    value={newPasscode}
                    onChange={(e) => setNewPasscode(e.target.value)}
                    placeholder="New passcode (min 4 chars)"
                    className="h-10 flex-1 border border-[#262420] bg-[#0d0d0d] px-3 text-xs text-[#F5F2EA] focus:border-[#D4AF37] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setAdminPasscode(newPasscode);
                      setNewPasscode('');
                    }}
                    className="h-10 border border-[#D4AF37] px-4 text-xs text-[#E6C766] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-colors cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              </div>

              <div className="border-t border-[#262420] pt-5">
                <h3 className="font-serif text-xl text-[#F5F2EA]">Reset Default Catalog</h3>
                <p className="mt-1 text-xs text-[#A39E93]">
                  Restore all 15 realistic labeled {BRAND.name} bottles (no tester bottles).
                </p>
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="mt-3 inline-flex h-10 items-center gap-2 border border-[#2f2c26] px-4 text-xs text-[#C8C3B8] hover:border-red-500/50 hover:text-red-300 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset Store Data</span>
                  </button>
                ) : (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        resetToDefaults();
                        setConfirmReset(false);
                      }}
                      className="h-9 bg-red-600 px-4 text-xs font-medium text-white hover:bg-red-500 cursor-pointer"
                    >
                      Confirm Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="h-9 border border-[#2f2c26] px-4 text-xs text-[#C8C3B8] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Bank Accounts Manager (Full Width) */}
            <div className="border border-[#262420] bg-[#141414] p-6 space-y-5 md:col-span-2">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#262420] pb-4">
                <div>
                  <h2 className="flex items-center gap-2 font-serif text-2xl text-[#F5F2EA]">
                    <Building2 className="h-5 w-5 text-[#D4AF37]" />
                    <span>Bank Accounts (Transfer Details)</span>
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#A39E93]">
                    Enter your real Account Number and IBAN for each Karachi branch below. Changes
                    immediately appear on the Delivery &amp; Payment section and Checkout page.
                    Leave blank to prompt customers to request details on WhatsApp (
                    <span className="tabular-nums text-[#C8C3B8]">{BRAND.phoneDisplay}</span>).
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {bankAccounts.map((account) => (
                  <BankAccountEditorCard
                    key={account.id}
                    account={account}
                    onSave={updateBankAccount}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
