import { BRAND } from '../constants';
import type { CartItem, Order } from '../types';

export function getDiscountedPrice(price: number): number {
  if (!BRAND.discountRate) return Math.round(price);
  return Math.round(price * (1 - BRAND.discountRate));
}

export function formatPKR(amount: number): string {
  return `PKR ${Math.round(amount).toLocaleString('en-PK')}`;
}

export function generateOrderId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `MA-${num}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppMessage(
  productName: string,
  sizeLabel: string,
  price: number,
  quantity = 1
): string {
  return [
    `Assalam-o-Alaikum *${BRAND.name} (${BRAND.locationShort})*,`,
    `I would like to order:`,
    `• Fragrance: ${productName}`,
    `• Size: ${sizeLabel}`,
    `• Quantity: ${quantity}`,
    `• Total: ${formatPKR(price * quantity)}`,
    ``,
    `Please confirm availability and delivery details.`,
  ].join('\n');
}

export function buildOrderWhatsAppMessage(order: Order): string {
  const itemLines = order.items.map(
    (item: CartItem, idx: number) =>
      `${idx + 1}. ${item.name} (${item.sizeLabel}) × ${item.quantity} — ${formatPKR(item.salePrice * item.quantity)}${
        item.customDetails ? `\n   Details: ${item.customDetails}` : ''
      }`
  );

  return [
    `Assalam-o-Alaikum *${BRAND.name} (${BRAND.locationShort})*,`,
    `I have placed Order *#${order.id}*.`,
    ``,
    `*Order Items:*`,
    ...itemLines,
    ``,
    `Subtotal: ${formatPKR(order.subtotal)}`,
    `Delivery: ${order.deliveryFee === 0 ? 'Free' : formatPKR(order.deliveryFee)}`,
    `*Total Payable: ${formatPKR(order.total)}*`,
    `Payment Method: ${order.paymentMethod}`,
    order.bankName ? `Bank / Service: ${order.bankName}` : '',
    order.bankBranch ? `Branch: ${order.bankBranch}` : '',
    order.senderName ? `Sender Name: ${order.senderName}` : '',
    order.senderAccount ? `Sender Account / Mobile: ${order.senderAccount}` : '',
    order.transactionId ? `Transaction ID: ${order.transactionId}` : '',
    order.paymentNote ? `Payment Note: ${order.paymentNote}` : '',
    ``,
    `*Delivery Details:*`,
    `Name: ${order.customerName}`,
    `Phone: ${order.phone}`,
    `City: ${order.city}`,
    `Address: ${order.address}`,
    order.notes ? `Notes: ${order.notes}` : '',
    ``,
    `Please confirm my order.`,
  ]
    .filter(Boolean)
    .join('\n');
}

export function formatShortDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-PK', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

export function normalizeSizePrintLabel(sizeLabel: string): string {
  const raw = sizeLabel.trim();
  if (!raw) return '50 ML';
  const match = raw.match(/(\d+)\s*ml/i);
  if (match) {
    const isTester = raw.toLowerCase().includes('tester');
    return isTester ? `${match[1]} ML TESTER` : `${match[1]} ML`;
  }
  return raw.toUpperCase();
}
