const API_BASE = (import.meta.env.VITE_API_BASE as string | undefined) || 'http://localhost:5001';

type Product = {
  id: string;
  image: string;
  name: string;
  description?: string;
  price: number;
  originalPrice?: number;
  rating?: number;
  reviews?: number;
  badge?: string;
  inStock?: boolean;
};

export type ShippingAddress = {
  fullName?: string;
  phone?: string;
  email?: string;
  address?: string;
  ward?: string;
  district?: string;
  province?: string;
};

export type UserProfile = {
  id: string;
  email: string;
  name: string;
  phone?: string;
  shippingAddress?: ShippingAddress | null;
};

export async function getProducts(q?: string, badge?: string): Promise<Product[]> {
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (badge) params.set('badge', badge);
  const url = `${API_BASE}/api/products${params.toString() ? `?${params.toString()}` : ''}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`${API_BASE}/api/products/${id}`);
  if (!res.ok) throw new Error('Failed to fetch product');
  return res.json();
}

export async function getCart() {
  const res = await fetch(`${API_BASE}/api/cart`);
  if (!res.ok) throw new Error('Failed to fetch cart');
  return res.json();
}

export async function addToCart(productId: string, qty = 1) {
  const res = await fetch(`${API_BASE}/api/cart/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId, qty })
  });
  if (!res.ok) throw new Error('Failed to add to cart');
  return res.json();
}

export async function removeFromCart(productId: string) {
  const res = await fetch(`${API_BASE}/api/cart/remove`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId })
  });
  if (!res.ok) throw new Error('Failed to remove from cart');
  return res.json();
}

export async function clearCart() {
  const res = await fetch(`${API_BASE}/api/cart/clear`, { method: 'POST' });
  if (!res.ok) throw new Error('Failed to clear cart');
  return res.json();
}

// Blog API
type BlogPost = {
  id: string;
  title: string;
  excerpt?: string;
  author?: string;
  date?: string;
  readTime?: string;
  image?: string;
  content?: string;
};

export async function getBlogList(q?: string): Promise<BlogPost[]> {
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  const url = `${API_BASE}/api/blog${params.toString() ? `?${params.toString()}` : ''}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch blog list');
  return res.json();
}

export async function getBlogById(id: string): Promise<BlogPost> {
  const res = await fetch(`${API_BASE}/api/blog/${id}`);
  if (!res.ok) throw new Error('Failed to fetch blog post');
  return res.json();
}

// Auth
export async function register(email: string, password: string, name?: string, phone?: string) {
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name, phone })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Registration failed');
  }
  return res.json();
}

export async function login(email: string, password: string) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Login failed');
  }
  return res.json();
}

export async function getMe(token: string): Promise<UserProfile> {
  const res = await fetch(`${API_BASE}/api/auth/me`, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error('Not authenticated');
  return res.json();
}

export async function updateProfile(token: string, payload: {
  name?: string;
  email?: string;
  phone?: string;
  shippingAddress?: ShippingAddress;
}): Promise<UserProfile> {
  const res = await fetch(`${API_BASE}/api/auth/profile`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Cập nhật không thành công');
  }
  return res.json();
}

export default API_BASE;
