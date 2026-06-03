export interface Product {
  id: number;
  name: string;
  price: number;
  description: string | null;
  image_url: string | null;
  brand: string;
  popularity: number;
  category: string;
  stock: number;
  created_at: string;
}

export interface User {
  id: number;
  email: string;
  full_name: string | null;
  is_admin: boolean;
  is_active: boolean;
  created_at: string;
}

export interface CartItem {
  id: number;
  product_id: number;
  quantity: number;
  product: Product;
}

export interface CartSummary {
  items: CartItem[];
  subtotal: number;
  total_items: number;
}
