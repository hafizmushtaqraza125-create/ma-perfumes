import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Check,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Minus,
  Pencil,
  Plus,
  ShoppingBag,
  Smartphone,
  Trash2,
  Truck,
  Wallet,
} from 'lucide-react';
import { BRAND, PAKISTAN_CITIES } from '../constants';
import { useStore } from '../context/StoreContext';
import type { Order, PaymentMethod, Route } from '../types';
import {
  buildOrderWhatsAppMessage,
  buildWhatsAppUrl,
  formatPKR,
  getDiscountedPrice,
} from '../utils/format';
import { LabeledPerfumeBottle } from '../components/LabeledPerfumeBottle';
import { BrandLogo } from '../components/BrandLogo';

interface CheckoutPageProps {
  onNavigate: (route: Route) => void;
}

const DELIVERY_PAYMENT_OPTIONS: Array<{
  method: PaymentMethod;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { method: 'COD (Cash on Delivery)', icon: Truck },
  { method: 'EasyPaisa', icon: Smartphone },
  { method: 'JazzCash', icon: Wallet },
  { method: 'Bank Transfer', icon: Building2 },
];

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onNavigate }) => {
  const {
    cart,
    cartTotals,
    preferredPaymentMethod,
    setPreferredPaymentMethod,
    updateCartQuantity,
    removeFromCart,
    placeOrder,
    updateOrderPaymentDetails,
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(preferredPaymentMethod);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // Post-confirmation payment details state
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [paymentServiceName, setPaymentServiceName] = useState('');
  const [senderName, setSenderName] = useState('');
  const [senderAccount, setSenderAccount] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [paymentNote, setPaymentNote] = useState('');
  const [paymentFormError, setPaymentFormError] = useState<string | null>(null);

  useEffect(() => {
    setPaymentMethod(preferredPaymentMethod);
  }, [preferredPaymentMethod]);

  const amountForFreeShipping = Math.max(
    0,
    BRAND.freeDeliveryThreshold - cartTotals.subtotal
  );

  const handleSelectPayment = (method: PaymentMethod) => {
    setPaymentMethod(method);
    setPreferredPaymentMethod(method);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (cart.length === 0) {
      setFormError('Your bag is currently empty.');
      return;
    }
    if (!customerName.trim() || !phone.trim() || !city.trim() || !address.trim()) {
      setFormError('Please fill in your name, phone number, city, and full delivery address.');
      return;
    }

    const order = placeOrder({
      customerName,
      phone,
      city,
      address,
      notes,
      paymentMethod,
    });
    setConfirmedOrder(order);

    const needsPaymentDetails = order.paymentMethod !== 'COD (Cash on Delivery)';
    setPaymentServiceName(
      order.paymentMethod === 'Bank Transfer' ? '' : order.paymentMethod
    );
    setSenderName(order.customerName);
    setSenderAccount('');
    setTransactionId('');
    setPaymentNote('');
    setPaymentFormError(null);
    setShowPaymentForm(needsPaymentDetails);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitPaymentDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmedOrder) return;
    setPaymentFormError(null);

    if (!paymentServiceName.trim()) {
      setPaymentFormError(
        confirmedOrder.paymentMethod === 'Bank Transfer'
          ? 'Please enter the bank name you are paying from.'
          : 'Please enter the payment service name.'
      );
      return;
    }
    if (!senderName.trim()) {
      setPaymentFormError('Please enter the account holder or sender name.');
      return;
    }
    if (!transactionId.trim()) {
      setPaymentFormError('Please enter the transaction or reference ID.');
      return;
    }

    const payload = {
      bankName: paymentServiceName.trim(),
      senderName: senderName.trim(),
      senderAccount: senderAccount.trim(),
      transactionId: transactionId.trim(),
      paymentNote: paymentNote.trim(),
    };

    updateOrderPaymentDetails(confirmedOrder.id, payload);
    setConfirmedOrder({
      ...confirmedOrder,
      bankName: payload.bankName,
      senderName: payload.senderName,
      senderAccount: payload.senderAccount || undefined,
      transactionId: payload.transactionId,
      paymentNote: payload.paymentNote || undefined,
      paymentDetailsSubmitted: true,
    });
    setShowPaymentForm(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Post-confirmation flow
  if (confirmedOrder) {
    const isDigitalMethod = confirmedOrder.paymentMethod !== 'COD (Cash on Delivery)';

    if (isDigitalMethod && showPaymentForm) {
      return (
        <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6 lg:px-8 animate-fade-in">
          <div className="border border-[#D4AF37]/40 bg-[#141414] p-6 sm:p-10">
            <div className="flex flex-col items-center text-center">
              <BrandLogo size="lg" className="mb-3" />
              <CheckCircle2 className="h-8 w-8 text-[#D4AF37]" />
              <p className="mt-3 text-xs tracking-[0.16em] text-[#D4AF37] uppercase">
                Order Confirmed · Step 2 of 2
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#F5F2EA]">
                Complete Payment Details
              </h1>
              <p className="mt-2 max-w-md text-xs sm:text-sm text-[#A39E93]">
                Order <span className="font-semibold text-[#F5F2EA] tabular-nums">#{confirmedOrder.id}</span>{' '}
                is confirmed for{' '}
                <span className="font-semibold text-[#E6C766] tabular-nums">
                  {formatPKR(confirmedOrder.total)}
                </span>{' '}
                via <span className="text-[#F5F2EA]">{confirmedOrder.paymentMethod}</span>.
              </p>
            </div>

            <form onSubmit={handleSubmitPaymentDetails} className="mt-8 space-y-4">
              {paymentFormError && (
                <div className="border border-red-500/40 bg-red-950/30 px-4 py-3 text-xs text-red-200">
                  {paymentFormError}
                </div>
              )}

              <div>
                <label
                  htmlFor="payment-service-name"
                  className="block text-xs tracking-[0.06em] text-[#C8C3B8]"
                >
                  {confirmedOrder.paymentMethod === 'Bank Transfer'
                    ? 'Bank Name You Are Paying From *'
                    : 'Payment Service / Bank Name *'}
                </label>
                <input
                  id="payment-service-name"
                  type="text"
                  required
                  value={paymentServiceName}
                  onChange={(e) => setPaymentServiceName(e.target.value)}
                  placeholder={
                    confirmedOrder.paymentMethod === 'Bank Transfer'
                      ? 'Enter your bank name'
                      : 'Enter payment service or bank name'
                  }
                  className="mt-1.5 h-11 w-full border border-[#262420] bg-[#0d0d0d] px-3.5 text-sm text-[#F5F2EA] placeholder:text-[#6E6A60] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="sender-name"
                    className="block text-xs tracking-[0.06em] text-[#C8C3B8]"
                  >
                    Account Holder / Sender Name *
                  </label>
                  <input
                    id="sender-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Name on account or wallet"
                    className="mt-1.5 h-11 w-full border border-[#262420] bg-[#0d0d0d] px-3.5 text-sm text-[#F5F2EA] placeholder:text-[#6E6A60] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="sender-account"
                    className="block text-xs tracking-[0.06em] text-[#C8C3B8]"
                  >
                    Sender Account / Mobile (Optional)
                  </label>
                  <input
                    id="sender-account"
                    type="text"
                    value={senderAccount}
                    onChange={(e) => setSenderAccount(e.target.value)}
                    placeholder="Account or mobile used to pay"
                    className="mt-1.5 h-11 w-full border border-[#262420] bg-[#0d0d0d] px-3.5 text-sm text-[#F5F2EA] placeholder:text-[#6E6A60] tabular-nums focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="payment-tid"
                  className="block text-xs tracking-[0.06em] text-[#C8C3B8]"
                >
                  Transaction ID / Reference Number *
                </label>
                <input
                  id="payment-tid"
                  type="text"
                  required
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  placeholder="Enter transaction or reference ID"
                  className="mt-1.5 h-11 w-full border border-[#262420] bg-[#0d0d0d] px-3.5 text-sm text-[#F5F2EA] placeholder:text-[#6E6A60] tabular-nums focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="payment-note"
                  className="block text-xs tracking-[0.06em] text-[#C8C3B8]"
                >
                  Payment Note (Optional)
                </label>
                <textarea
                  id="payment-note"
                  rows={2}
                  value={paymentNote}
                  onChange={(e) => setPaymentNote(e.target.value)}
                  placeholder="Branch, date/time, or any extra verification detail"
                  className="mt-1.5 w-full border border-[#262420] bg-[#0d0d0d] p-3.5 text-sm text-[#F5F2EA] placeholder:text-[#6E6A60] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="inline-flex h-12 flex-1 items-center justify-center bg-[#D4AF37] px-6 text-xs font-semibold tracking-[0.08em] text-[#0a0a0a] transition-colors hover:bg-[#E6C766] uppercase cursor-pointer whitespace-nowrap"
                >
                  Submit Payment Details
                </button>
                <button
                  type="button"
                  onClick={() => setShowPaymentForm(false)}
                  className="inline-flex h-12 items-center justify-center border border-[#2f2c26] px-5 text-xs text-[#A39E93] hover:border-[#D4AF37]/50 hover:text-[#F5F2EA] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Skip for now
                </button>
              </div>
            </form>
          </div>
        </div>
      );
    }

    const waUrl = buildWhatsAppUrl(buildOrderWhatsAppMessage(confirmedOrder));
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 animate-fade-in">
        <div className="border border-[#D4AF37]/40 bg-[#141414] p-8 sm:p-10">
          <div className="flex flex-col items-center text-center">
            <BrandLogo size="lg" className="mb-3" />
            <CheckCircle2 className="h-8 w-8 text-[#D4AF37]" />
            <p className="mt-3 text-xs tracking-[0.16em] text-[#D4AF37] uppercase">
              Order Recorded · Confirmed
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#F5F2EA]">
              Thank you, {confirmedOrder.customerName}
            </h1>
            <p className="mt-3 max-w-lg text-sm text-[#A39E93]">
              Your order{' '}
              <span className="font-semibold text-[#F5F2EA] tabular-nums">#{confirmedOrder.id}</span>{' '}
              has been saved for dispatch from {BRAND.locationShort}.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2.5 bg-[#D4AF37] px-8 text-xs font-semibold tracking-[0.08em] text-[#0a0a0a] transition-colors hover:bg-[#E6C766] uppercase whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Confirm Order via WhatsApp</span>
              </a>
              {isDigitalMethod && (
                <button
                  type="button"
                  onClick={() => setShowPaymentForm(true)}
                  className="inline-flex h-12 items-center justify-center gap-2 border border-[#D4AF37]/50 px-6 text-xs font-medium tracking-[0.06em] text-[#E6C766] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-colors uppercase cursor-pointer whitespace-nowrap"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>
                    {confirmedOrder.transactionId
                      ? 'Edit Payment Details'
                      : 'Complete Payment Details'}
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-10 border-t border-[#262420] pt-6">
            <h2 className="font-serif text-2xl text-[#F5F2EA]">Order Receipt Summary</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 text-xs text-[#C8C3B8] sm:grid-cols-2">
              <div>
                <span className="block text-[#7F7A6F] uppercase tracking-[0.08em]">Delivery To</span>
                <span className="mt-1 block text-[#F5F2EA]">{confirmedOrder.customerName}</span>
                <span className="block tabular-nums">{confirmedOrder.phone}</span>
                <span className="block">
                  {confirmedOrder.address}, {confirmedOrder.city}
                </span>
              </div>
              <div className="space-y-0.5">
                <span className="block text-[#7F7A6F] uppercase tracking-[0.08em]">Payment</span>
                <span className="mt-1 block text-[#F5F2EA]">{confirmedOrder.paymentMethod}</span>
                {confirmedOrder.bankName && (
                  <span className="block text-[#C8C3B8]">
                    Bank / Service: {confirmedOrder.bankName}
                  </span>
                )}
                {confirmedOrder.senderName && (
                  <span className="block text-[#C8C3B8]">
                    Sender: {confirmedOrder.senderName}
                  </span>
                )}
                {confirmedOrder.senderAccount && (
                  <span className="block text-[#A39E93] tabular-nums">
                    Account / Mobile: {confirmedOrder.senderAccount}
                  </span>
                )}
                {confirmedOrder.transactionId && (
                  <span className="block text-[#E6C766] tabular-nums">
                    TID / Ref: {confirmedOrder.transactionId}
                  </span>
                )}
                {confirmedOrder.paymentNote && (
                  <span className="block text-[#A39E93]">
                    Payment Note: {confirmedOrder.paymentNote}
                  </span>
                )}
                <span className="mt-1 block text-[#D4AF37] tabular-nums">
                  Order ID: #{confirmedOrder.id}
                </span>
                {confirmedOrder.notes && (
                  <span className="block text-[#A39E93]">Note: {confirmedOrder.notes}</span>
                )}
              </div>
            </div>

            <ul className="mt-6 divide-y divide-[#262420] border-y border-[#262420]">
              {confirmedOrder.items.map((item) => (
                <li key={item.key} className="flex items-start justify-between gap-4 py-3 text-sm">
                  <div>
                    <p className="text-[#F5F2EA]">
                      {item.name} <span className="text-xs text-[#A39E93]">({item.sizeLabel})</span>
                    </p>
                    <p className="text-xs text-[#A39E93] tabular-nums">Qty: {item.quantity}</p>
                    {item.customDetails && (
                      <p className="mt-0.5 text-[11px] text-[#8C877C]">{item.customDetails}</p>
                    )}
                  </div>
                  <span className="text-[#F5F2EA] tabular-nums whitespace-nowrap">
                    {formatPKR(item.salePrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-2 text-sm">
              <div className="flex justify-between text-[#A39E93]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatPKR(confirmedOrder.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#A39E93]">
                <span>Delivery Charges</span>
                <span className="tabular-nums">
                  {confirmedOrder.deliveryFee === 0 ? 'Free' : formatPKR(confirmedOrder.deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#262420] pt-3 text-base font-semibold text-[#F5F2EA]">
                <span>Total Payable</span>
                <span className="text-[#E6C766] tabular-nums">
                  {formatPKR(confirmedOrder.total)}
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-between gap-3">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex h-11 items-center gap-2 border border-[#2f2c26] px-5 text-xs font-medium text-[#F5F2EA] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Continue Shopping</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmedOrder(null)}
                className="text-xs text-[#A39E93] hover:text-[#D4AF37] transition-colors cursor-pointer"
              >
                Start a New Order
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <section className="border-b border-[#262420] bg-[#0e0e0e]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center gap-3.5">
            <BrandLogo size="md" />
            <div>
              <span className="block font-serif text-xl font-medium text-[#F5F2EA]">
                {BRAND.name}
              </span>
              <span className="block text-xs tracking-[0.14em] text-[#D4AF37] uppercase">
                Order &amp; Checkout · {BRAND.locationShort}
              </span>
            </div>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#F5F2EA]">
            Your Shopping Bag
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {cart.length === 0 ? (
          <div className="border border-[#262420] bg-[#141414] px-6 py-20 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-[#D4AF37]/70" />
            <h2 className="mt-4 font-serif text-3xl text-[#F5F2EA]">Your bag is empty</h2>
            <p className="mt-2 text-sm text-[#A39E93]">
              Explore our signature 30ml, 50ml, and 100ml perfumes dispatched from{' '}
              {BRAND.locationShort}.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex h-11 items-center bg-[#D4AF37] px-6 text-xs font-semibold tracking-[0.06em] text-[#0a0a0a] hover:bg-[#E6C766] transition-colors uppercase cursor-pointer"
              >
                Shop Fragrances
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex h-11 items-center border border-[#2f2c26] px-6 text-xs font-medium tracking-[0.06em] text-[#F5F2EA] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors uppercase cursor-pointer"
              >
                Contact Concierge
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Cart Items Column */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between gap-3 border border-[#262420] bg-[#141414] px-5 py-3.5 text-xs text-[#C8C3B8]">
                {amountForFreeShipping === 0 ? (
                  <span className="text-[#E6C766]">
                    Your order qualifies for complimentary nationwide delivery.
                  </span>
                ) : (
                  <span>
                    Add{' '}
                    <span className="font-semibold text-[#E6C766] tabular-nums">
                      {formatPKR(amountForFreeShipping)}
                    </span>{' '}
                    more for complimentary delivery across Pakistan.
                  </span>
                )}
              </div>

              {cart.map((item) => {
                const itemPrice = getDiscountedPrice(item.unitPrice);
                return (
                  <article
                    key={item.key}
                    className="flex gap-4 border border-[#262420] bg-[#141414] p-4"
                  >
                    <div className="h-28 w-21 shrink-0 overflow-hidden bg-[#0c0c0c]">
                      <LabeledPerfumeBottle
                        name={item.name}
                        sizeLabel={item.sizeLabel}
                        image={item.image}
                        category={item.category}
                        compact
                      />
                    </div>
                    <div className="flex flex-1 flex-col min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="block text-[10px] tracking-[0.12em] text-[#D4AF37] uppercase">
                            {item.category} · {item.sizeLabel}
                          </span>
                          <h3 className="mt-0.5 truncate font-serif text-xl text-[#F5F2EA]">
                            {item.name}
                          </h3>
                          {item.customDetails && (
                            <p className="mt-1 text-[11px] leading-snug text-[#8C877C]">
                              {item.customDetails}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1 text-[#7F7A6F] hover:text-red-400 transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                        <div className="inline-flex items-center border border-[#262420] bg-[#0f0f0f]">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="flex h-8 w-8 items-center justify-center text-[#C8C3B8] hover:text-[#D4AF37] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium text-[#F5F2EA] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="flex h-8 w-8 items-center justify-center text-[#C8C3B8] hover:text-[#D4AF37] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#F5F2EA] tabular-nums">
                          {formatPKR(itemPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}

              {/* Summary Box */}
              <div className="border border-[#262420] bg-[#141414] p-5 space-y-2.5 text-sm">
                <div className="flex justify-between text-[#C8C3B8]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatPKR(cartTotals.subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#C8C3B8]">
                  <span>Delivery Charges</span>
                  <span className="tabular-nums">
                    {cartTotals.deliveryFee === 0 ? 'Free' : formatPKR(cartTotals.deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#262420] pt-3 text-base font-semibold text-[#F5F2EA]">
                  <span>Total Payable</span>
                  <span className="text-[#E6C766] tabular-nums">
                    {formatPKR(cartTotals.total)}
                  </span>
                </div>
                <p className="flex items-center gap-1.5 pt-1 text-[11px] text-[#8C877C]">
                  <MapPin className="h-3 w-3 text-[#D4AF37]" />
                  <span>Dispatched from {BRAND.location}</span>
                </p>
              </div>
            </div>

            {/* Checkout Form Column */}
            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmitOrder}
                className="border border-[#262420] bg-[#141414] p-6 sm:p-8 space-y-5"
              >
                <div className="border-b border-[#262420] pb-4">
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#F5F2EA]">
                    Delivery Details
                  </h2>
                  <p className="mt-1 text-xs text-[#A39E93]">
                    Enter your delivery information and select how you want your payment handled.
                  </p>
                </div>

                {formError && (
                  <div className="border border-red-500/40 bg-red-950/30 px-4 py-3 text-xs text-red-200">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs tracking-[0.06em] text-[#C8C3B8]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Hamza Raza"
                      className="mt-1.5 h-11 w-full border border-[#262420] bg-[#0d0d0d] px-3.5 text-sm text-[#F5F2EA] placeholder:text-[#6E6A60] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.06em] text-[#C8C3B8]">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Enter your phone number"
                      className="mt-1.5 h-11 w-full border border-[#262420] bg-[#0d0d0d] px-3.5 text-sm text-[#F5F2EA] placeholder:text-[#6E6A60] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs tracking-[0.06em] text-[#C8C3B8]">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    list="pakistan-cities"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Select or type your city"
                    className="mt-1.5 h-11 w-full border border-[#262420] bg-[#0d0d0d] px-3.5 text-sm text-[#F5F2EA] placeholder:text-[#6E6A60] focus:border-[#D4AF37] focus:outline-none"
                  />
                  <datalist id="pakistan-cities">
                    {PAKISTAN_CITIES.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block text-xs tracking-[0.06em] text-[#C8C3B8]">
                    Full Delivery Address *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / Flat #, Street, Block / Sector, Nearest Landmark"
                    className="mt-1.5 w-full border border-[#262420] bg-[#0d0d0d] p-3.5 text-sm text-[#F5F2EA] placeholder:text-[#6E6A60] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs tracking-[0.06em] text-[#C8C3B8]">
                    Order Notes (Optional)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Preferred delivery time, gift note, etc."
                    className="mt-1.5 h-11 w-full border border-[#262420] bg-[#0d0d0d] px-3.5 text-sm text-[#F5F2EA] placeholder:text-[#6E6A60] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                {/* Delivery & Payment Options — Strictly 4 clean selectable options */}
                <div>
                  <span className="block text-xs font-medium tracking-[0.06em] text-[#C8C3B8]">
                    Delivery &amp; Payment Options
                  </span>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {DELIVERY_PAYMENT_OPTIONS.map(({ method, icon: Icon }) => {
                      const active = paymentMethod === method;
                      return (
                        <button
                          key={method}
                          type="button"
                          onClick={() => handleSelectPayment(method)}
                          aria-pressed={active}
                          className={`flex items-center justify-between gap-3 border px-4 py-3.5 text-left text-xs transition-colors cursor-pointer ${
                            active
                              ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#E6C766]'
                              : 'border-[#262420] bg-[#0d0d0d] text-[#C8C3B8] hover:border-[#D4AF37]/45'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <Icon className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                            <span className="font-medium leading-snug">{method}</span>
                          </span>
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center border transition-colors ${
                              active
                                ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0a0a0a]'
                                : 'border-[#3a3630] bg-transparent'
                            }`}
                          >
                            {active && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex h-12 w-full items-center justify-center bg-[#D4AF37] px-6 text-xs font-semibold tracking-[0.08em] text-[#0a0a0a] transition-colors hover:bg-[#E6C766] uppercase cursor-pointer"
                >
                  Confirm Order · {formatPKR(cartTotals.total)}
                </button>
              </form>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
