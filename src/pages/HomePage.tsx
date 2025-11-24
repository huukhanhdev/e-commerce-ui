import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle, TrendingUp, Award, ShieldCheck, Users } from 'lucide-react';
import { Button } from '../components/common/Button';
import { ProductCard } from '../components/product/ProductCard';
import { Badge } from '../components/common/Badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface HomePageProps {
  onNavigate?: (page: string, productId?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);

  useEffect(() => {
    let mounted = true;
    import('../api').then(({ getProducts }) => {
      getProducts().then((list) => {
        if (!mounted) return;
        setFeaturedProducts(list.slice(0, 4));
      }).catch(() => {
        if (!mounted) return;
        setFeaturedProducts([]);
      }).finally(() => mounted && setLoadingFeatured(false));
    });
    return () => { mounted = false; };
  }, []);

  const categories = [
    { name: 'Mẹ & Bé', icon: '👶', products: 45, color: 'bg-pink-50' },
    { name: 'Người Cao Tuổi', icon: '👴', products: 32, color: 'bg-blue-50' },
    { name: 'Sức Khỏe Toàn Diện', icon: '💪', products: 58, color: 'bg-green-50' },
    { name: 'Tăng Cân', icon: '📈', products: 21, color: 'bg-yellow-50' },
    { name: 'Giảm Cân', icon: '🏃', products: 28, color: 'bg-purple-50' },
    { name: 'Vitamin & Khoáng Chất', icon: '💊', products: 36, color: 'bg-orange-50' }
  ];

  const blogs = [
    {
      id: '1',
      image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBkcmlua2luZyUyMG1pbGslMjBoZWFsdGh5fGVufDF8fHx8MTc2Mzk3MjA2NHww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Dinh dưỡng khoa học cho trẻ trong giai đoạn phát triển',
      excerpt: 'Tìm hiểu về những nguyên tắc dinh dưỡng cơ bản giúp trẻ phát triển toàn diện...',
      date: '20/11/2024',
      readTime: '5 phút đọc'
    },
    {
      id: '2',
      image: 'https://images.unsplash.com/photo-1743187248538-26f91f86c9a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXRhbWluJTIwc3VwcGxlbWVudCUyMGJvdHRsZXxlbnwxfHx8fDE3NjM5NTU4Njh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Vai trò của vitamin D trong sức khỏe xương khớp',
      excerpt: 'Vitamin D không chỉ quan trọng với xương khớp mà còn hỗ trợ hệ miễn dịch...',
      date: '18/11/2024',
      readTime: '7 phút đọc'
    },
    {
      id: '3',
      image: 'https://images.unsplash.com/photo-1576186726188-c9d70843790f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWxrJTIwbnV0cml0aW9uJTIwYm90dGxlJTIwd2hpdGV8ZW58MXx8fHwxNzYzOTcxNTg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Lựa chọn sữa phù hợp cho từng độ tuổi',
      excerpt: 'Mỗi độ tuổi có nhu cầu dinh dưỡng khác nhau. Hãy tìm hiểu cách chọn...',
      date: '15/11/2024',
      readTime: '6 phút đọc'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0A9E4B]/5 to-[#0EC869]/5 py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="new">Sản phẩm mới 2025</Badge>
              <h1 className="text-5xl lg:text-6xl">
                Dinh dưỡng chuẩn khoa học — Vì sức khỏe người Việt
              </h1>
              <p className="text-xl text-[#6b6b6b]">
                Sản phẩm dinh dưỡng cao cấp được chứng nhận bởi các tổ chức y tế quốc tế, 
                mang đến giải pháp sức khỏe toàn diện cho mọi lứa tuổi.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  variant="primary" 
                  size="lg"
                  onClick={() => onNavigate?.('category')}
                >
                  Khám phá ngay
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="lg">
                  Tư vấn miễn phí
                </Button>
              </div>
              
              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-[#0A9E4B]" />
                  <span className="text-sm text-[#6b6b6b]">Chứng nhận FDA</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-6 h-6 text-[#0A9E4B]" />
                  <span className="text-sm text-[#6b6b6b]">Tiêu chuẩn ISO</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-6 h-6 text-[#0A9E4B]" />
                  <span className="text-sm text-[#6b6b6b]">1M+ khách hàng</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
                <ImageWithFallback
                  src="https://cdn.hstatic.net/products/200000821091/250722_gp_-do_ecom-sp_hinh-chinh_1__850g_23d9f72ffa3e4bbdadf8894b08a1d14a_master.png"
                  alt="Family drinking milk"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating Stats */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#0A9E4B]/10 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-[#0A9E4B]" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#0A9E4B]">98%</div>
                    <div className="text-sm text-[#6b6b6b]">Hài lòng</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="mb-4">Danh mục sản phẩm</h2>
            <p className="text-[#6b6b6b] max-w-2xl mx-auto">
              Tìm kiếm giải pháp dinh dưỡng phù hợp với nhu cầu của bạn
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => onNavigate?.('category')}
                className={`${category.color} p-6 rounded-xl hover:shadow-md transition-all text-center group`}
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h5 className="text-sm font-medium text-[#474747] mb-1">
                  {category.name}
                </h5>
                <p className="text-xs text-[#9a9a9a]">
                  {category.products} sản phẩm
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-[#F5F6F7]">
        <div className="container-custom">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="mb-2">Sản phẩm nổi bật</h2>
              <p className="text-[#6b6b6b]">
                Những sản phẩm được tin dùng nhất
              </p>
            </div>
            <Button 
              variant="outline"
              onClick={() => onNavigate?.('category')}
            >
              Xem tất cả
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {loadingFeatured ? (
              <div className="col-span-4 text-center py-8">Đang tải...</div>
            ) : (
              featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  {...product}
                  onClick={() => onNavigate?.('product', product.id)}
                />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Subscription Section */}
      <section className="py-16">
        <div className="container-custom">
          <div className="bg-gradient-to-br from-[#0A9E4B] to-[#0EC869] rounded-2xl p-12 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge variant="premium" className="mb-4">Gói đăng ký</Badge>
                <h2 className="text-white mb-4">
                  Tiết kiệm đến 25% với gói đăng ký hàng tháng
                </h2>
                <p className="text-white/90 mb-6 text-lg">
                  Nhận sản phẩm định kỳ, không lo gián đoạn dinh dưỡng. 
                  Linh hoạt thay đổi, tạm dừng hoặc hủy bất cứ lúc nào.
                </p>
                
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5" />
                    <span>Miễn phí vận chuyển toàn quốc</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5" />
                    <span>Ưu tiên tư vấn dinh dưỡng 24/7</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5" />
                    <span>Quà tặng đặc biệt mỗi tháng</span>
                  </div>
                </div>
                
                <Button variant="secondary" size="lg">
                  Tìm hiểu thêm
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-white">Gói Cơ Bản</h4>
                    <Badge variant="combo">-15%</Badge>
                  </div>
                  <p className="text-white/80 text-sm mb-3">1 sản phẩm/tháng</p>
                  <div className="text-3xl font-bold text-white">
                    399.000₫<span className="text-lg font-normal">/tháng</span>
                  </div>
                </div>
                
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 border-2 border-white/40">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-white">Gói Gia Đình</h4>
                    <Badge variant="bestseller">-25%</Badge>
                  </div>
                  <p className="text-white/80 text-sm mb-3">3 sản phẩm/tháng</p>
                  <div className="text-3xl font-bold text-white">
                    999.000₫<span className="text-lg font-normal">/tháng</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 bg-[#F5F6F7]">
        <div className="container-custom">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="mb-2">Kiến thức dinh dưỡng</h2>
              <p className="text-[#6b6b6b]">
                Cập nhật những thông tin hữu ích về sức khỏe
              </p>
            </div>
            <Button 
              variant="outline"
              onClick={() => onNavigate?.('blog')}
            >
              Xem tất cả
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <div 
                key={blog.id}
                onClick={() => onNavigate?.('blog', blog.id)}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="aspect-video overflow-hidden">
                  <ImageWithFallback
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-[#9a9a9a] mb-3">
                    <span>{blog.date}</span>
                    <span>•</span>
                    <span>{blog.readTime}</span>
                  </div>
                  <h4 className="text-[#474747] mb-2 line-clamp-2 group-hover:text-[#0A9E4B] transition-colors">
                    {blog.title}
                  </h4>
                  <p className="text-[#6b6b6b] text-sm line-clamp-2">
                    {blog.excerpt}
                  </p>
                  <button className="text-[#0A9E4B] text-sm font-medium flex items-center gap-2 mt-4 group-hover:gap-3 transition-all">
                    Đọc thêm
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container-custom">
          <div className="bg-gradient-to-r from-[#F5F6F7] to-white rounded-2xl p-12 text-center border border-[#e5e7eb]">
            <h2 className="mb-4">Cần tư vấn dinh dưỡng?</h2>
            <p className="text-[#6b6b6b] text-lg mb-8 max-w-2xl mx-auto">
              Đội ngũ chuyên gia dinh dưỡng của chúng tôi sẵn sàng tư vấn miễn phí 
              để tìm ra giải pháp phù hợp nhất cho bạn và gia đình.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button variant="primary" size="lg">
                Đặt lịch tư vấn
              </Button>
              <Button variant="outline" size="lg">
                Gọi hotline: 1800-xxxx
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}