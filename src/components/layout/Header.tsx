import { useState } from 'react';
import { Search, ShoppingCart, User, Heart, Menu, X, Phone } from 'lucide-react';
import { SearchBar } from '../common/SearchBar';

interface HeaderProps {
  cartCount?: number;
  onNavigate?: (page: string, id?: string) => void;
  user?: any;
}

export function Header({ cartCount = 0, onNavigate, user }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-[#e5e7eb] sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-[#0A9E4B] text-white">
        <div className="container-custom">
          <div className="py-2 flex items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>Hotline: 1800-xxxx</span>
              </div>
              <span>Miễn phí vận chuyển đơn từ 500.000₫</span>
            </div>
            <div className="flex items-center gap-4">
              <button className="hover:text-[#0EC869] transition-colors">
                Tra cứu đơn hàng
              </button>
              <button className="hover:text-[#0EC869] transition-colors">
                Hỗ trợ
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main Header */}
      <div className="container-custom">
        <div className="py-4 flex items-center justify-between gap-8">
          {/* Logo */}
          <button 
            onClick={() => onNavigate?.('home')}
            className="flex items-center gap-3 group"
          >
            <div className="w-12 h-12 bg-[#0A9E4B] rounded-lg flex items-center justify-center group-hover:bg-[#088a3f] transition-colors">
              <span className="text-2xl font-bold text-white">N</span>
            </div>
            <div className="text-left">
              <div className="text-xl font-bold text-[#0A9E4B]">Nutifood</div>
              <div className="text-xs text-[#6b6b6b]">Store</div>
            </div>
          </button>
          
          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <button 
              onClick={() => onNavigate?.('home')}
              className="text-[#474747] hover:text-[#0A9E4B] font-medium transition-colors"
            >
              Trang chủ
            </button>
            <button 
              onClick={() => onNavigate?.('category')}
              className="text-[#474747] hover:text-[#0A9E4B] font-medium transition-colors"
            >
              Sản phẩm
            </button>
            <button 
              onClick={() => onNavigate?.('subscription')}
              className="text-[#474747] hover:text-[#0A9E4B] font-medium transition-colors"
            >
              Gói đăng ký
            </button>
            <button 
              onClick={() => onNavigate?.('blog')}
              className="text-[#474747] hover:text-[#0A9E4B] font-medium transition-colors"
            >
              Kiến thức
            </button>
            <button onClick={() => onNavigate?.('about')} className="text-[#474747] hover:text-[#0A9E4B] font-medium transition-colors">
              Về chúng tôi
            </button>
          </nav>
          
          {/* Search Bar */}
          <div className="flex-1 max-w-xl hidden md:block">
            <SearchBar placeholder="Tìm kiếm sản phẩm dinh dưỡng..." />
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-[#F5F6F7] rounded-lg transition-colors hidden md:block">
              <Heart className="w-6 h-6 text-[#474747]" />
            </button>
            {user ? (
              <div className="flex items-center gap-2">
                <div className="hidden md:flex flex-col items-start">
                  <span className="text-xs text-[#6b6b6b]">Xin chào</span>
                  <button
                    className="text-sm font-semibold text-[#0A9E4B] hover:text-[#088a3f]"
                    onClick={() => onNavigate?.('account')}
                  >
                    {user.name || user.email}
                  </button>
                </div>
                <button
                  className="p-2 hover:bg-[#F5F6F7] rounded-lg transition-colors hidden md:block"
                  onClick={() => onNavigate?.('account')}
                >
                  <User className="w-5 h-5 text-[#0A9E4B]" />
                </button>
                <button
                  className="p-2 hover:bg-[#F5F6F7] rounded-lg transition-colors hidden md:block"
                  onClick={() => {
                    localStorage.removeItem('auth_token');
                    onNavigate?.('home');
                    window.location.reload();
                  }}
                >
                  Đăng xuất
                </button>
              </div>
            ) : (
              <button className="p-2 hover:bg-[#F5F6F7] rounded-lg transition-colors hidden md:block" onClick={() => onNavigate?.('login')}>
                <User className="w-6 h-6 text-[#474747]" />
              </button>
            )}
            <button 
              onClick={() => onNavigate?.('cart')}
              className="relative p-2 hover:bg-[#F5F6F7] rounded-lg transition-colors"
            >
              <ShoppingCart className="w-6 h-6 text-[#474747]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#dc2626] text-white text-xs rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              className="lg:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Search */}
        <div className="pb-4 md:hidden">
          <SearchBar placeholder="Tìm kiếm sản phẩm..." />
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-[#e5e7eb] bg-white">
          <div className="container-custom py-4">
            <nav className="flex flex-col gap-4">
              <button 
                onClick={() => {
                  onNavigate?.('home');
                  setIsMenuOpen(false);
                }}
                className="text-left text-[#474747] hover:text-[#0A9E4B] font-medium transition-colors py-2"
              >
                Trang chủ
              </button>
              <button 
                onClick={() => {
                  onNavigate?.('category');
                  setIsMenuOpen(false);
                }}
                className="text-left text-[#474747] hover:text-[#0A9E4B] font-medium transition-colors py-2"
              >
                Sản phẩm
              </button>
              <button 
                onClick={() => {
                  onNavigate?.('subscription');
                  setIsMenuOpen(false);
                }}
                className="text-left text-[#474747] hover:text-[#0A9E4B] font-medium transition-colors py-2"
              >
                Gói đăng ký
              </button>
              <button 
                onClick={() => {
                  onNavigate?.('blog');
                  setIsMenuOpen(false);
                }}
                className="text-left text-[#474747] hover:text-[#0A9E4B] font-medium transition-colors py-2"
              >
                Kiến thức
              </button>
              <button
                onClick={() => {
                  onNavigate?.('about');
                  setIsMenuOpen(false);
                }}
                className="text-left text-[#474747] hover:text-[#0A9E4B] font-medium transition-colors py-2"
              >
                Về chúng tôi
              </button>
              {user ? (
                <button
                  onClick={() => {
                    onNavigate?.('account');
                    setIsMenuOpen(false);
                  }}
                  className="text-left text-[#474747] hover:text-[#0A9E4B] font-medium transition-colors py-2"
                >
                  Tài khoản của tôi
                </button>
              ) : (
                <button
                  onClick={() => {
                    onNavigate?.('login');
                    setIsMenuOpen(false);
                  }}
                  className="text-left text-[#474747] hover:text-[#0A9E4B] font-medium transition-colors py-2"
                >
                  Đăng nhập
                </button>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
