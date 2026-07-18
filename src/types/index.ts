// User and Authentication Types
export type User = {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  phone?: string;
  role: 'user' | 'admin';
  created_at: string;
  updated_at: string;
};

export type AuthUser = {
  id: string;
  email?: string;
  user_metadata?: {
    full_name?: string;
    avatar_url?: string;
  };
};

// Product Types
export type Category = {
  id: string;
  name: string;
  description: string;
  image_url?: string;
  slug: string;
  created_at: string;
  updated_at: string;
};

export type ProductImage = {
  id: string;
  product_id: string;
  image_url: string;
  alt_text?: string;
  is_primary: boolean;
  order: number;
  created_at: string;
};

export type ProductSpecification = {
  key: string;
  value: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  category_id: string;
  category?: Category;
  category_name?: string;
  brand: string;
  price: number;
  discount_percentage?: number;
  discount_price?: number;
  stock_quantity: number;
  rating: number;
  average_rating?: number;
  review_count: number;
  specifications: ProductSpecification[];
  images: ProductImage[];
  primary_image_url?: string;
  is_available: boolean;
  created_at: string;
  updated_at: string;
};

// Shopping Cart Types
export type CartItem = {
  product_id: string;
  name: string;
  price: number;
  discount_price?: number;
  image_url?: string;
  quantity: number;
  added_at?: string;
};

export type Cart = {
  items: CartItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
};

// Address Types
export type Address = {
  id: string;
  user_id: string;
  full_name: string;
  email: string;
  phone: string;
  street_address: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
};

// Order Types
export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  brand: string;
  price: number;
  quantity: number;
  subtotal: number;
};

export type Order = {
  id: string;
  order_number: string;
  user_id: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  status: OrderStatus;
  payment_status: PaymentStatus;
  shipping_address: Address;
  notes?: string;
  created_at: string;
  updated_at: string;
};

// Review Types
export type Review = {
  id: string;
  product_id: string;
  user_id: string;
  user_name: string;
  rating: number;
  title: string;
  comment: string;
  helpful_count: number;
  created_at: string;
  updated_at: string;
};

// Wishlist Types
export type WishlistItem = {
  id: string;
  user_id: string;
  product_id: string;
  product: Product;
  added_at: string;
};

// Inventory Types
export type InventoryLog = {
  id: string;
  product_id: string;
  quantity_changed: number;
  reason: string;
  previous_quantity: number;
  new_quantity: number;
  created_at: string;
};

// API Response Types
export type ApiResponse<T = unknown> = {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
};

// Search Types
export type SearchFilters = {
  query?: string;
  category_id?: string;
  brand?: string;
  min_price?: number;
  max_price?: number;
  min_rating?: number;
  in_stock_only?: boolean;
};

export type SearchParams = SearchFilters & {
  sort_by?: 'newest' | 'price_low' | 'price_high' | 'rating' | 'popular';
  page?: number;
  limit?: number;
};

// Admin Types
export type DashboardStats = {
  total_revenue: number;
  total_orders: number;
  total_customers: number;
  total_products: number;
  average_order_value: number;
  monthly_sales: Array<{ month: string; sales: number }>;
};

export type AnalyticsData = {
  date: string;
  revenue: number;
  orders: number;
  customers: number;
};
