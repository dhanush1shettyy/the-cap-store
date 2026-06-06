import { redirect } from 'next/navigation';

export default function CheckoutRoot() {
  redirect('/checkout/summary');
}
