import { useEffect, useState } from 'react';
import { Calendar, Clock, ArrowRight, TrendingUp } from 'lucide-react';
import { Button } from '../components/common/Button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { getBlogList } from '../api';

interface BlogPageProps {
  onNavigate?: (page: string, id?: string) => void;
}

export function BlogPage({ onNavigate }: BlogPageProps) {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    getBlogList()
      .then((list) => setPosts(list))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  const featuredArticle = posts[0];
  const articles = posts.slice(1);

  const popularArticles = posts.slice(0, 3).map((p, i) => ({ id: p.id, title: p.title, views: p.views || (1000 - i * 100) }));

  const categories = [
    { name: 'Tất cả bài viết', count: posts.length },
    { name: 'Dinh dưỡng gia đình', count: 45 },
    { name: 'Mẹ & Bé', count: 38 },
    { name: 'Người cao tuổi', count: 22 },
    { name: 'Thể thao & sức khỏe', count: 28 },
    { name: 'Vitamin & khoáng chất', count: 19 },
    { name: 'Lựa chọn sản phẩm', count: 15 }
  ];

  return (
    <div className="bg-[#F5F6F7] min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-[#e5e7eb]">
        <div className="container-custom py-4">
          <div className="flex items-center gap-2 text-sm text-[#6b6b6b]">
            <button onClick={() => onNavigate?.('home')} className="hover:text-[#0A9E4B]">
              Trang chủ
            </button>
            <span>/</span>
            <span className="text-[#474747]">Kiến thức dinh dưỡng</span>
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h2 className="mb-4">Kiến thức dinh dưỡng</h2>
          <p className="text-[#6b6b6b] text-lg mx-auto">
            Cập nhật những thông tin khoa học và hữu ích về dinh dưỡng, sức khỏe từ đội ngũ chuyên gia
          </p>
        </div>

        {/* Featured Article */}
        {loading && <div>Đang tải bài viết...</div>}
        {!loading && featuredArticle && (
          <div className="bg-white rounded-xl overflow-hidden shadow-sm mb-12 hover:shadow-md transition-all">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-video lg:aspect-auto overflow-hidden">
                <ImageWithFallback
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 text-sm text-[#0A9E4B] bg-[#0A9E4B]/10 px-3 py-1 rounded-full w-fit mb-4">
                  <TrendingUp className="w-4 h-4" />
                  Bài viết nổi bật
                </div>
                {featuredArticle.category && <span className="text-sm text-[#0A9E4B] font-medium mb-3">{featuredArticle.category}</span>}
                <h3 className="mb-4">{featuredArticle.title}</h3>
                <p className="text-[#6b6b6b] mb-6">{featuredArticle.excerpt}</p>

                <div className="flex items-center gap-6 text-sm text-[#9a9a9a] mb-6">
                  <span>{featuredArticle.author}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {featuredArticle.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {featuredArticle.readTime}</span>
                </div>

                <Button variant="primary" onClick={() => onNavigate?.('blog-detail', featuredArticle.id)}>
                  Đọc bài viết
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Categories */}
            <div className="bg-white rounded-xl p-6">
              <h5 className="mb-4 text-[#474747]">Danh mục</h5>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button key={category.name} className="w-full flex items-center justify-between px-4 py-2 rounded-lg hover:bg-[#F5F6F7] transition-colors text-left group">
                    <span className="text-[#6b6b6b] group-hover:text-[#0A9E4B] transition-colors">{category.name}</span>
                    <span className="text-sm text-[#9a9a9a]">{category.count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Popular Articles */}
            <div className="bg-white rounded-xl p-6">
              <h5 className="mb-4 text-[#474747]">Bài viết phổ biến</h5>
              <div className="space-y-4">
                {popularArticles.map((article, index) => (
                  <div key={article.id} className="flex gap-3">
                    <div className="w-8 h-8 bg-[#0A9E4B] text-white rounded-lg flex items-center justify-center font-bold flex-shrink-0">{index + 1}</div>
                    <div className="flex-1">
                      <button onClick={() => onNavigate?.('blog-detail', article.id)} className="text-sm text-[#474747] hover:text-[#0A9E4B] transition-colors text-left line-clamp-2">{article.title}</button>
                      <div className="text-xs text-[#9a9a9a] mt-1">{article.views.toLocaleString()} lượt xem</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-gradient-to-br from-[#0A9E4B] to-[#0EC869] rounded-xl p-6 text-white">
              <h5 className="text-white mb-3">Đăng ký nhận tin</h5>
              <p className="text-white/90 text-sm mb-4">Nhận bài viết mới nhất về dinh dưỡng và sức khỏe</p>
              <input type="email" placeholder="Email của bạn" className="w-full px-4 py-2 rounded-lg mb-3 text-[#474747] focus:outline-none focus:ring-2 focus:ring-white/50" />
              <Button variant="secondary" size="sm" fullWidth>Đăng ký</Button>
            </div>
          </div>

          {/* Articles Grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {articles.map((article) => (
                <div key={article.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer group" onClick={() => onNavigate?.('blog-detail', article.id)}>
                  <div className="aspect-video overflow-hidden">
                    <ImageWithFallback src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="p-6">
                    {article.category && <span className="text-sm text-[#0A9E4B] font-medium">{article.category}</span>}
                    <h4 className="text-[#474747] my-3 line-clamp-2 group-hover:text-[#0A9E4B] transition-colors">{article.title}</h4>
                    <p className="text-[#6b6b6b] text-sm line-clamp-2 mb-4">{article.excerpt}</p>

                    <div className="flex items-center gap-4 text-xs text-[#9a9a9a] mb-4 pb-4 border-b border-[#e5e7eb]">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {article.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#6b6b6b]">{article.author}</span>
                      <div className="text-[#0A9E4B] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">Đọc thêm <ArrowRight className="w-4 h-4" /></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination (static for now) */}
            <div className="flex items-center justify-center gap-2">
              <button className="px-4 py-2 border border-[#e5e7eb] rounded-lg hover:border-[#0A9E4B] hover:text-[#0A9E4B] transition-colors bg-white">Trước</button>
              <button className="px-4 py-2 bg-[#0A9E4B] text-white rounded-lg">1</button>
              <button className="px-4 py-2 border border-[#e5e7eb] rounded-lg hover:border-[#0A9E4B] hover:text-[#0A9E4B] transition-colors bg-white">2</button>
              <button className="px-4 py-2 border border-[#e5e7eb] rounded-lg hover:border-[#0A9E4B] hover:text-[#0A9E4B] transition-colors bg-white">3</button>
              <button className="px-4 py-2 border border-[#e5e7eb] rounded-lg hover:border-[#0A9E4B] hover:text-[#0A9E4B] transition-colors bg-white">Sau</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}