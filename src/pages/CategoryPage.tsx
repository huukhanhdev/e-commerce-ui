import { useEffect, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/product/ProductCard';
import { Button } from '../components/common/Button';
import { Dropdown } from '../components/common/Dropdown';

interface CategoryPageProps {
  onNavigate?: (page: string, productId?: string) => void;
}

export function CategoryPage({ onNavigate }: CategoryPageProps) {
  const [showFilters, setShowFilters] = useState(true);
  const [selectedAge, setSelectedAge] = useState<string>('');
  const [selectedGoal, setSelectedGoal] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('');
  const [selectedPrice, setSelectedPrice] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    import('../api').then(({ getProducts }) => {
      getProducts().then(list => {
        if (!mounted) return;
        setProducts(list);
      }).catch(() => {
        if (!mounted) return;
        setProducts([]);
      }).finally(() => mounted && setLoading(false));
    });
    return () => { mounted = false; };
  }, []);

  const categories = Array.from(new Set(products.map(p => p.category))).filter(Boolean);

  const filteredProducts = products.filter(p => {
    // Category filter
    if (selectedCategory && p.category !== selectedCategory) return false;

    // Price filter
    if (selectedPrice) {
      const price = Number(p.price || 0);
      if (selectedPrice === 'under-300' && !(price < 300000)) return false;
      if (selectedPrice === '300-500' && !(price >= 300000 && price <= 500000)) return false;
      if (selectedPrice === '500-700' && !(price > 500000 && price <= 700000)) return false;
      if (selectedPrice === 'over-700' && !(price > 700000)) return false;
    }

    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const hay = (p.name + ' ' + (p.description || '')).toLowerCase();
      if (!hay.includes(q)) return false;
    }

    return true;
  });

  const ageOptions = [
    { value: 'infant', label: 'Trẻ sơ sinh (0-1 tuổi)' },
    { value: 'toddler', label: 'Trẻ nhỏ (1-3 tuổi)' },
    { value: 'child', label: 'Trẻ em (3-12 tuổi)' },
    { value: 'teen', label: 'Thiếu niên (12-18 tuổi)' },
    { value: 'adult', label: 'Người lớn (18-60 tuổi)' },
    { value: 'senior', label: 'Người cao tuổi (60+ tuổi)' }
  ];

  const goalOptions = [
    { value: 'weight-gain', label: 'Tăng cân' },
    { value: 'weight-loss', label: 'Giảm cân' },
    { value: 'muscle', label: 'Tăng cơ' },
    { value: 'bone', label: 'Xương khớp' },
    { value: 'immunity', label: 'Tăng cường miễn dịch' },
    { value: 'beauty', label: 'Làm đẹp' },
    { value: 'brain', label: 'Phát triển trí não' }
  ];

  const typeOptions = [
    { value: 'milk', label: 'Sữa' },
    { value: 'powder', label: 'Bột dinh dưỡng' },
    { value: 'vitamin', label: 'Vitamin' },
    { value: 'supplement', label: 'Thực phẩm bổ sung' },
    { value: 'protein', label: 'Protein' }
  ];

  const priceOptions = [
    { value: 'under-300', label: 'Dưới 300.000₫' },
    { value: '300-500', label: '300.000₫ - 500.000₫' },
    { value: '500-700', label: '500.000₫ - 700.000₫' },
    { value: 'over-700', label: 'Trên 700.000₫' }
  ];

  const clearFilters = () => {
    setSelectedAge('');
    setSelectedGoal('');
    setSelectedType('');
    setSelectedPrice('');
  };

  const hasActiveFilters = selectedAge || selectedGoal || selectedType || selectedPrice;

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
            <span className="text-[#474747]">Sản phẩm</span>
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="mb-2">Tất cả sản phẩm</h2>
            <p className="text-[#6b6b6b]">Tìm thấy {filteredProducts.length} sản phẩm</p>
          </div>
          
          <div className="flex items-center gap-4">
            <Dropdown
              options={[
                { value: 'popular', label: 'Phổ biến nhất' },
                { value: 'latest', label: 'Mới nhất' },
                { value: 'price-low', label: 'Giá thấp đến cao' },
                { value: 'price-high', label: 'Giá cao đến thấp' },
                { value: 'rating', label: 'Đánh giá cao nhất' }
              ]}
              placeholder="Sắp xếp"
              className="w-48"
            />
            
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Bộ lọc
            </Button>
            <div className="hidden lg:block">
              <input
                type="search"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Tìm kiếm sản phẩm, mô tả..."
                className="border rounded-lg px-3 py-2 w-64"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className={`lg:block ${showFilters ? 'block' : 'hidden'}`}>
            <div className="bg-white rounded-xl p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h4>Bộ lọc</h4>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-[#0A9E4B] hover:text-[#088a3f] flex items-center gap-1"
                  >
                    <X className="w-4 h-4" />
                    Xóa
                  </button>
                )}
              </div>

              <div className="space-y-6">
                {/* Category filter derived from products */}
                <div>
                  <h6 className="mb-3 text-[#474747]">Danh mục</h6>
                  <Dropdown
                    options={[{ value: '', label: 'Tất cả' }, ...categories.map(c => ({ value: c, label: c }))]}
                    value={selectedCategory}
                    onChange={setSelectedCategory}
                    placeholder="Chọn danh mục"
                  />
                </div>
                {/* Age Filter */}
                <div>
                  <h6 className="mb-3 text-[#474747]">Độ tuổi</h6>
                  <Dropdown
                    options={ageOptions}
                    value={selectedAge}
                    onChange={setSelectedAge}
                    placeholder="Chọn độ tuổi"
                  />
                </div>

                {/* Health Goal Filter */}
                <div>
                  <h6 className="mb-3 text-[#474747]">Mục tiêu sức khỏe</h6>
                  <Dropdown
                    options={goalOptions}
                    value={selectedGoal}
                    onChange={setSelectedGoal}
                    placeholder="Chọn mục tiêu"
                  />
                </div>

                {/* Product Type Filter */}
                <div>
                  <h6 className="mb-3 text-[#474747]">Loại sản phẩm</h6>
                  <Dropdown
                    options={typeOptions}
                    value={selectedType}
                    onChange={setSelectedType}
                    placeholder="Chọn loại"
                  />
                </div>

                {/* Price Filter */}
                <div>
                  <h6 className="mb-3 text-[#474747]">Khoảng giá</h6>
                  <Dropdown
                    options={priceOptions}
                    value={selectedPrice}
                    onChange={setSelectedPrice}
                    placeholder="Chọn giá"
                  />
                </div>

                {/* Promo Filter */}
                <div>
                  <h6 className="mb-3 text-[#474747]">Khuyến mãi</h6>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-[#0A9E4B] rounded" />
                      <span className="text-sm text-[#474747]">Đang giảm giá</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-[#0A9E4B] rounded" />
                      <span className="text-sm text-[#474747]">Miễn phí vận chuyển</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-[#0A9E4B] rounded" />
                      <span className="text-sm text-[#474747]">Combo tiết kiệm</span>
                    </label>
                  </div>
                </div>

                <Button variant="primary" fullWidth onClick={clearFilters}>
                  Đặt lại bộ lọc
                </Button>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="lg:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                  <div className="col-span-3 text-center py-8">Đang tải...</div>
                ) : (
                  filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      {...product}
                      onClick={() => onNavigate?.('product', product.id)}
                    />
                  ))
                )}
              </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 mt-12">
              <button className="px-4 py-2 border border-[#e5e7eb] rounded-lg hover:border-[#0A9E4B] hover:text-[#0A9E4B] transition-colors">
                Trước
              </button>
              <button className="px-4 py-2 bg-[#0A9E4B] text-white rounded-lg">
                1
              </button>
              <button className="px-4 py-2 border border-[#e5e7eb] rounded-lg hover:border-[#0A9E4B] hover:text-[#0A9E4B] transition-colors">
                2
              </button>
              <button className="px-4 py-2 border border-[#e5e7eb] rounded-lg hover:border-[#0A9E4B] hover:text-[#0A9E4B] transition-colors">
                3
              </button>
              <button className="px-4 py-2 border border-[#e5e7eb] rounded-lg hover:border-[#0A9E4B] hover:text-[#0A9E4B] transition-colors">
                Sau
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
