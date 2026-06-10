import { CartItem, Product } from '../types';

export type PaymentMode =
  | 'google_pay'
  | 'phonepe'
  | 'razorpay'
  | 'paytm'
  | 'cash'
  | 'credit_card';

export interface CheckoutItem {
  product: Product;
  quantity: number;
}

export interface CheckoutCustomer {
  fullName: string;
  phone: string;
  age: string;
  address: string;
  city: string;
  postalCode: string;
  paymentMode: PaymentMode;
}

export interface SavedOrder {
  id: string;
  date: string;
  items: CheckoutItem[];
  total: number;
  customer: CheckoutCustomer;
  status: 'FINALIZED';
}

export const PENDING_CHECKOUT_KEY = 'capstore_pending_checkout';
export const ORDERS_KEY = 'capstore_orders';

export const paymentModeLabels: Record<PaymentMode, string> = {
  google_pay: 'Google Pay',
  phonepe: 'PhonePe',
  razorpay: 'Razorpay',
  paytm: 'Paytm',
  cash: 'Cash',
  credit_card: 'Credit Card',
};

export const createCheckoutItem = (product: Product, quantity: number): CheckoutItem => ({
  product,
  quantity,
});

export const cartItemsToCheckoutItems = (items: CartItem[]): CheckoutItem[] =>
  items.map((item) => ({
    product: item.product,
    quantity: item.quantity,
  }));

export const getCheckoutTotal = (items: CheckoutItem[]) =>
  items.reduce((total, item) => total + item.product.price * item.quantity, 0);

export const createOrderId = () =>
  `CS-${Date.now().toString().slice(-6)}`;
