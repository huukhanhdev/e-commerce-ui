
import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 5001;

app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:3001', 'http://127.0.0.1:3001', 'http://localhost:5001', 'http://127.0.0.1:5001'] }));
app.use(express.json());

const dataPath = path.join(__dirname, 'data', 'products.json');
const seedPath = path.join(__dirname, 'data', 'products.seed.json');
let products: any[] = [];
try {
  products = require(dataPath);
} catch (err) {
  // if products.json missing or invalid, try seed
  try {
    products = require(seedPath);
    fs.writeFileSync(dataPath, JSON.stringify(products, null, 2));
  } catch (e) {
    products = [];
  }
}

// Blog data (optional)
const blogDataPath = path.join(__dirname, 'data', 'blog.json');
const blogSeedPath = path.join(__dirname, 'data', 'blog.seed.json');
let blogPosts: any[] = [];
try {
  blogPosts = require(blogDataPath);
} catch (err) {
  try {
    blogPosts = require(blogSeedPath);
    fs.writeFileSync(blogDataPath, JSON.stringify(blogPosts, null, 2));
  } catch (e) {
    blogPosts = [];
  }
}

type CartItem = { productId: string; qty: number };
let cart: CartItem[] = [];

app.get('/api/products', (req, res) => {
  const q = (req.query.q as string | undefined)?.toLowerCase();
  const badge = req.query.badge as string | undefined;
  let result = products;
  if (q) {
    result = result.filter(p => (p.name + ' ' + p.description).toLowerCase().includes(q));
  }
  if (badge) {
    result = result.filter(p => p.badge === badge);
  }
  // support ordering: ?order=newest to reverse the result (newest first)
  const order = req.query.order as string | undefined;
  if (order === 'newest') {
    result = [...result].slice().reverse();
  }
  res.json(result);
});

app.get('/api/products/:id', (req, res) => {
  const p = products.find(x => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: 'Product not found' });
  res.json(p);
});

app.get('/api/cart', (req, res) => {
  const full = cart.map(item => {
    const prod = products.find(p => p.id === item.productId);
    return { ...item, product: prod };
  });
  res.json(full);
});

app.post('/api/cart/add', (req, res) => {
  const { productId, qty } = req.body as { productId: string; qty?: number };
  if (!productId) return res.status(400).json({ error: 'productId required' });
  const product = products.find(p => p.id === productId);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  const amount = typeof qty === 'number' && qty > 0 ? Math.floor(qty) : 1;
  const existing = cart.find(i => i.productId === productId);
  if (existing) existing.qty += amount;
  else cart.push({ productId, qty: amount });
  res.json({ success: true, cart });
});
// Endpoint listing for products
app.get('/api/products/endpoints', (req, res) => {
  res.json([
    { method: 'GET', path: '/api/products', description: 'List all products, supports ?q=search&badge=...' },
    { method: 'GET', path: '/api/products/:id', description: 'Get product by id' },
    { method: 'POST', path: '/api/seed', description: 'Reload products from seed file' },
    { method: 'GET', path: '/api/cart', description: 'Get current cart (in-memory)' },
    { method: 'POST', path: '/api/cart/add', description: 'Add product to cart (body: { productId, qty })' },
    { method: 'POST', path: '/api/cart/remove', description: 'Remove product from cart (body: { productId })' },
    { method: 'POST', path: '/api/cart/clear', description: 'Clear cart' },
    { method: 'GET', path: '/api/blog', description: 'List blog posts' },
    { method: 'GET', path: '/api/blog/:id', description: 'Get blog post by id' },
    { method: 'POST', path: '/api/auth/register', description: 'Register user (body: { email, password, name })' },
    { method: 'POST', path: '/api/auth/login', description: 'Login user (body: { email, password })' },
    { method: 'GET', path: '/api/auth/me', description: 'Get current user info (requires Bearer token)' }
  ]);
});
app.post('/api/cart/remove', (req, res) => {
  const { productId } = req.body as { productId: string };
  if (!productId) return res.status(400).json({ error: 'productId required' });
  cart = cart.filter(i => i.productId !== productId);
  res.json({ success: true, cart });
});

app.post('/api/cart/clear', (req, res) => {
  cart = [];
  res.json({ success: true });
});

// Seed endpoint: reload seed file into products and persist to products.json
app.post('/api/seed', (req, res) => {
  try {
    const seed = require(seedPath);
    fs.writeFileSync(dataPath, JSON.stringify(seed, null, 2));
    products = seed;
    // eslint-disable-next-line no-console
    console.log(`Seeded ${products.length} products`);
    res.json({ success: true, count: products.length });
  } catch (err) {
    res.status(500).json({ error: 'Failed to seed products', details: String(err) });
  }
});

// Blog endpoints
app.get('/api/blog', (req, res) => {
  const q = (req.query.q as string | undefined)?.toLowerCase();
  let result = blogPosts;
  if (q) result = result.filter(b => (b.title + ' ' + (b.excerpt || '') + ' ' + (b.content || '')).toLowerCase().includes(q));
  res.json(result);
});

app.get('/api/blog/:id', (req, res) => {
  const post = blogPosts.find(p => p.id === req.params.id);
  if (!post) return res.status(404).json({ error: 'Article not found' });
  res.json(post);
});

// Users and simple auth
const usersDataPath = path.join(__dirname, 'data', 'users.json');
const usersSeedPath = path.join(__dirname, 'data', 'users.seed.json');
type ShippingAddress = {
  fullName?: string;
  phone?: string;
  email?: string;
  address?: string;
  ward?: string;
  district?: string;
  province?: string;
};
type UserRecord = {
  id: string;
  email: string;
  name: string;
  passwordHash?: string;
  phone?: string;
  shippingAddress?: ShippingAddress;
};
let users: UserRecord[] = [];
try {
  users = require(usersDataPath);
} catch (err) {
  try {
    users = require(usersSeedPath);
    fs.writeFileSync(usersDataPath, JSON.stringify(users, null, 2));
  } catch (e) {
    users = [];
  }
}

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';

function signToken(payload: object) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

function authMiddleware(req: any, res: any, next: any) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'Missing auth' });
  const m = auth.match(/^Bearer (.+)$/);
  if (!m) return res.status(401).json({ error: 'Invalid auth' });
  try {
    const data = jwt.verify(m[1], JWT_SECRET) as any;
    req.user = users.find(u => u.id === data.id) || null;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

app.post('/api/auth/register', async (req, res) => {
  const { email, password, name, phone, shippingAddress } = req.body as {
    email?: string;
    password?: string;
    name?: string;
    phone?: string;
    shippingAddress?: ShippingAddress;
  };
  if (!email || !password) return res.status(400).json({ error: 'email and password required' });
  const normalizedEmail = email.toLowerCase();
  const existing = users.find(u => u.email === normalizedEmail);
  if (existing) return res.status(400).json({ error: 'Email already registered' });
  const hash = await bcrypt.hash(password, 10);
  const user: UserRecord = {
    id: `u${Date.now()}`,
    email: normalizedEmail,
    name: name || '',
    passwordHash: hash,
    phone: phone || '',
    shippingAddress: shippingAddress || undefined
  };
  users.push(user);
  try { fs.writeFileSync(usersDataPath, JSON.stringify(users, null, 2)); } catch (e) { /* ignore */ }
  const token = signToken({ id: user.id });
  res.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      phone: user.phone || '',
      shippingAddress: user.shippingAddress || null
    },
    token
  });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body as { email?: string; password?: string };
  if (!email || !password) return res.status(400).json({ error: 'email and password required' });
  const user = users.find(u => u.email === email.toLowerCase());
  if (!user) return res.status(400).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash || '');
  if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
  const token = signToken({ id: user.id });
  res.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      phone: user.phone || '',
      shippingAddress: user.shippingAddress || null
    },
    token
  });
});

app.get('/api/auth/me', authMiddleware, (req, res) => {
  const u = req.user as UserRecord | null;
  if (!u) return res.status(401).json({ error: 'Not authenticated' });
  res.json({
    id: u.id,
    email: u.email,
    name: u.name,
    phone: u.phone || '',
    shippingAddress: u.shippingAddress || null
  });
});

app.patch('/api/auth/profile', authMiddleware, (req, res) => {
  const u = req.user as UserRecord | null;
  if (!u) return res.status(401).json({ error: 'Not authenticated' });
  const { name, email, phone, shippingAddress } = req.body as {
    name?: string;
    email?: string;
    phone?: string;
    shippingAddress?: ShippingAddress;
  };

  if (typeof name === 'string') {
    u.name = name;
  }
  if (typeof phone === 'string') {
    u.phone = phone;
  }
  if (typeof email === 'string' && email.toLowerCase() !== u.email) {
    const normalized = email.toLowerCase();
    const exists = users.find(user => user.email === normalized && user.id !== u.id);
    if (exists) {
      return res.status(400).json({ error: 'Email already registered' });
    }
    u.email = normalized;
  }
  if (shippingAddress && typeof shippingAddress === 'object') {
    u.shippingAddress = {
      ...u.shippingAddress,
      ...shippingAddress
    };
  }

  try { fs.writeFileSync(usersDataPath, JSON.stringify(users, null, 2)); } catch (e) { /* ignore */ }

  res.json({
    id: u.id,
    email: u.email,
    name: u.name,
    phone: u.phone || '',
    shippingAddress: u.shippingAddress || null
  });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend server listening on http://localhost:${PORT}`);
});
