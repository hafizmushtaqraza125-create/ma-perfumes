import React from 'react';
import { Building2, Check, Smartphone, Truck, Wallet } from 'lucide-react';
import { BRAND, DELIVERY_TIMELINES } from '../constants';
import { useStore } from '../context/StoreContext';
import type { PaymentMethod } from '../types';

interface DeliveryPaymentSectionProps {
  compact?: boolean;
  onStartOrder?: () => void;
}

const PAYMENT_OPTIONS: Array<{
  method: PaymentMethod;
  icon: React.ComponentType<{ className?: string }>;
  shortNote: string;
}> = [
  {
    method: 'COD (Cash on Delivery)',
    icon: Truck,
    shortNote: 'Pay when your parcel arrives.',
  },
  {
    method: 'EasyPaisa',
    icon: Smartphone,
    shortNote: 'Select now and complete payment details after order confirmation.',
  },
  {
    method: 'JazzCash',
    icon: Wallet,
    shortNote: 'Select now and complete payment details after order confirmation.',
  },
  {
    method: 'Bank Transfer',
    icon: Building2,
    shortNote: 'Select now and enter your bank details after order confirmation.',
  },
];

export const DeliveryPaymentSection: React.FC<DeliveryPaymentSectionProps> = ({
  compact = false,
  onStartOrder,
}) => {
  const { preferredPaymentMethod, setPreferredPaymentMethod } = useStore();

  return (
    <section className={compact ? 'py-12' : 'border-t border-[#262420] bg-[#0c0c0c] py-20'}>
      <div className={compact ? '' : 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'}>
        {/* Heading */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#262420] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs tracking-[0.16em] text-[#D4AF37] uppercase">
              Dispatched from {BRAND.locationShort}
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#F5F2EA]">
              Delivery &amp; Payment Options
            </h2>
            <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#A39E93]">
              Choose how you would like your delivery and payment handled. Payment details are
              completed only after you confirm your order.
            </p>
          </div>
          {onStartOrder && (
            <button
              type="button"
              onClick={onStartOrder}
              className="inline-flex h-10 items-center border border-[#D4AF37]/60 px-5 text-xs font-medium tracking-[0.06em] text-[#E6C766] hover:bg-[#D4AF37] hover:text-[#0a0a0a] transition-colors uppercase cursor-pointer whitespace-nowrap"
            >
              Continue to Checkout
            </button>
          )}
        </div>

        {/* Four Clean Selectable Options */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PAYMENT_OPTIONS.map(({ method, icon: Icon, shortNote }) => {
            const active = preferredPaymentMethod === method;
            return (
              <button
                key={method}
                type="button"
                onClick={() => setPreferredPaymentMethod(method)}
                aria-pressed={active}
                className={`flex flex-col border p-6 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                    : 'border-[#262420] bg-[#141414] hover:border-[#D4AF37]/45'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <Icon className="h-5 w-5 text-[#D4AF37]" />
                  <span
                    className={`flex h-5 w-5 items-center justify-center border transition-colors ${
                      active
                        ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0a0a0a]'
                        : 'border-[#3a3630] bg-transparent'
                    }`}
                  >
                    {active && <Check className="h-3 w-3 stroke-[2.5]" />}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl text-[#F5F2EA]">{method}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A39E93]">{shortNote}</p>
              </button>
            );
          })}
        </div>

        {/* Delivery Timelines Strip */}
        <div className="mt-6 grid grid-cols-1 gap-4 border border-[#262420] bg-[#0e0e0e] p-5 md:grid-cols-3">
          {DELIVERY_TIMELINES.map((item, idx) => (
            <div
              key={item.region}
              className={idx > 0 ? 'md:border-l md:border-[#262420] md:pl-5' : ''}
            >
              <span className="block text-[11px] text-[#A39E93]">{item.region}</span>
              <span className="mt-1 block text-sm font-semibold text-[#F5F2EA] tabular-nums">
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
