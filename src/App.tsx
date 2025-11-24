import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartCheckoutPage } from './pages/CartCheckoutPage';
import { BlogPage } from './pages/BlogPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { AuthPage } from './pages/AuthPage';
import { SubscriptionPage } from './pages/SubscriptionPage';
import { AboutPage } from './pages/AboutPage';
import { AccountPage } from './pages/AccountPage';
import { getCart, getMe, type UserProfile } from './api';

type Page =
  | 'home'
  | 'category'
  | 'product'
  | 'cart'
  | 'blog'
  | 'blog-detail'
  | 'subscription'
  | 'login'
  | 'about'
  | 'account';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [productId, setProductId] = useState<string | null>(null);
  const [blogId, setBlogId] = useState<string | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState<UserProfile | null>(null);
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (!token) return;
    getMe(token)
      .then(setUser)
      .catch(() => setUser(null));
  }, []);


  const refreshCartCount = useCallback(async () => {
    try {
      const items = await getCart();
      const total = items.reduce(
        (sum: number, item: any) => sum + (item.qty ?? item.quantity ?? 0),
        0
      );
      setCartCount(total);
    } catch {
      setCartCount(0);
    }
  }, []);

  useEffect(() => {
    refreshCartCount();
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<number | undefined>).detail;
      if (typeof detail === 'number') {
        setCartCount(detail);
      } else {
        refreshCartCount();
      }
    };
    window.addEventListener('cart:updated', handler);
    return () => {
      window.removeEventListener('cart:updated', handler);
    };
  }, [refreshCartCount]);

  const handleNavigate = (page: string, id?: string) => {
    setCurrentPage(page as Page);
    if (page === 'login') {
      // no-op id
    }
    if (page === 'product') {
      if (id) setProductId(id);
    }
    if (page === 'blog-detail') {
      if (id) setBlogId(id);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartCount={cartCount} user={user} onNavigate={handleNavigate} />
      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'category' && <CategoryPage onNavigate={handleNavigate} />}
        {currentPage === 'product' && <ProductDetailPage productId={productId} onNavigate={handleNavigate} />}
        {currentPage === 'cart' && <CartCheckoutPage onNavigate={handleNavigate} user={user} />}
        {currentPage === 'blog' && <BlogPage onNavigate={handleNavigate} />}
        {currentPage === 'blog-detail' && <BlogDetailPage id={blogId} onNavigate={handleNavigate} />}
        {currentPage === 'login' && <AuthPage onNavigate={handleNavigate} setUser={setUser} />}
        {currentPage === 'subscription' && <SubscriptionPage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'account' && (
          <AccountPage user={user} onNavigate={handleNavigate} onUserUpdate={setUser} />
        )}
      </main>
      <Footer />
    </div>
  );
}
