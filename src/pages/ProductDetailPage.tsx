import { useState, useEffect } from 'react';
import { Minus, Plus, ShoppingCart, Heart, Share2, CheckCircle, Shield, Truck, Phone } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Rating } from '../components/common/Rating';
import { Badge } from '../components/common/Badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface ProductDetailPageProps {
  productId?: string | null;
  onNavigate?: (page: string) => void;
}

export function ProductDetailPage({ productId, onNavigate }: ProductDetailPageProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    if (!productId) {
      if (mounted) setLoading(false);
      return;
    }
    
    import('../api').then(({ getProduct }) => {
      getProduct(productId)
        .then((data) => {
          if (mounted) {
            setProduct({
              ...data,
              images: [data.image, data.image, data.image]
            });
          }
        })
        .catch(() => {
          if (mounted) setProduct(null);
        })
        .finally(() => mounted && setLoading(false));
    });

    return () => { mounted = false; };
  }, [productId]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Đang tải...</div>;
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-[#6b6b6b]">Sản phẩm không tìm thấy</p>
          <Button variant="primary" onClick={() => onNavigate?.('category')} className="mt-4">
            Quay lại
          </Button>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const nutritionData = [
    { name: 'Năng lượng', value: '450 kcal', daily: '22%' },
    { name: 'Protein', value: '18g', daily: '36%' },
    { name: 'Chất béo', value: '12g', daily: '18%' },
    { name: 'Carbohydrate', value: '65g', daily: '21%' },
    { name: 'Canxi', value: '800mg', daily: '80%' },
    { name: 'Vitamin D', value: '15mcg', daily: '75%' },
    { name: 'Vitamin C', value: '60mg', daily: '100%' },
    { name: 'Sắt', value: '12mg', daily: '67%' }
  ];

  const features = [
    'Công thức dinh dưỡng cân bằng với 26 vitamin và khoáng chất',
    'Bổ sung Canxi và Vitamin D3 tăng cường xương chắc khỏe',
    'Chứa Omega-3, DHA hỗ trợ não bộ và tim mạch',
    'Protein chất lượng cao giúp duy trì cơ bắp',
    'Chất xơ hòa tan hỗ trợ tiêu hóa',
    'Không chứa đường hóa học, phù hợp cho người tiểu đường'
  ];

  const relatedProducts = [
    {
      id: '2',
      image: 'https://images.unsplash.com/photo-1623707430616-d9f956bcac2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwZm9ybXVsYSUyMG1pbGt8ZW58MXx8fHwxNzYzOTcxNTg4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Sữa Bột Cho Bé',
      price: 380000,
      rating: 4.9,
      reviews: 532
    },
    {
      id: '3',
      image: 'https://images.unsplash.com/photo-1693996047008-1b6210099be1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxudXRyaXRpb25hbCUyMHN1cHBsZW1lbnQlMjBwb3dkZXJ8ZW58MXx8fHwxNzYzOTcxNTg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Bột Dinh Dưỡng',
      price: 520000,
      rating: 4.7,
      reviews: 189
    },
    {
      id: '4',
      image: 'https://images.unsplash.com/photo-1704650311540-e3b58fa6dc74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm90ZWluJTIwcG93ZGVyJTIwbnV0cml0aW9ufGVufDF8fHx8MTc2Mzk3MTU4OHww&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Protein Organic',
      price: 680000,
      rating: 4.6,
      reviews: 324
    },
    {
      id: '5',
      image: 'https://images.unsplash.com/photo-1743187248538-26f91f86c9a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXRhbWluJTIwc3VwcGxlbWVudCUyMGJvdHRsZXxlbnwxfHx8fDE3NjM5NTU4Njh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Vitamin Tổng Hợp',
      price: 320000,
      rating: 4.5,
      reviews: 412
    }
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
            <button onClick={() => onNavigate?.('category')} className="hover:text-[#0A9E4B]">
              Sản phẩm
            </button>
            <span>/</span>
            <span className="text-[#474747]">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        {/* Product Main Section */}
        <div className="bg-white rounded-xl p-8 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div>
              <div className="aspect-square rounded-xl overflow-hidden bg-[#F5F6F7] mb-4">
                <ImageWithFallback
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? 'border-[#0A9E4B]'
                        : 'border-[#e5e7eb] hover:border-[#0A9E4B]/50'
                    }`}
                  >
                    <ImageWithFallback
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  {product.badge && <Badge variant={product.badge === 'bestseller' ? 'bestseller' : product.badge}>{product.badge === 'bestseller' ? 'Bán chạy' : product.badge}</Badge>}
                  {discount > 0 && <Badge variant="sale">-{discount}%</Badge>}
                </div>
                <h2 className="mb-3">{product.name}</h2>
                <p className="text-[#6b6b6b] mb-4">{product.description}</p>
                
                <div className="flex items-center gap-4 mb-4">
                  <Rating rating={product.rating} reviews={product.reviews} size="lg" />
                  {product.sku && <span className="text-sm text-[#6b6b6b]">SKU: {product.sku}</span>}
                </div>
              </div>

              <div className="border-t border-[#e5e7eb] pt-6">
                <div className="flex items-baseline gap-4 mb-2">
                  <div className="text-4xl font-bold text-[#0A9E4B]">
                    {product.price.toLocaleString('vi-VN')}₫
                  </div>
                  {product.originalPrice && (
                    <div className="text-xl text-[#9a9a9a] line-through">
                      {product.originalPrice.toLocaleString('vi-VN')}₫
                    </div>
                  )}
                </div>
                {product.originalPrice && (
                  <p className="text-sm text-[#6b6b6b]">
                    Tiết kiệm: {(product.originalPrice - product.price).toLocaleString('vi-VN')}₫
                  </p>
                )}
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-2 text-[#0A9E4B]">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">
                  {product.inStock ? 'Còn hàng' : 'Hết hàng'}
                  {product.stockCount && ` (${product.stockCount} sản phẩm)`}
                </span>
              </div>

              {/* Quantity Selector */}
              <div>
                <label className="block text-sm font-medium text-[#474747] mb-2">
                  Số lượng
                </label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-[#e5e7eb] rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-[#F5F6F7] transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-16 text-center border-x border-[#e5e7eb] py-3 focus:outline-none"
                    />
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-[#F5F6F7] transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-[#6b6b6b]">
                    Tổng: <span className="text-[#0A9E4B] font-bold">
                      {(product.price * quantity).toLocaleString('vi-VN')}₫
                    </span>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button 
                  variant="primary" 
                  size="lg" 
                  className="flex-1"
                  onClick={() => onNavigate?.('cart')}
                >
                  <ShoppingCart className="w-5 h-5" />
                  Thêm vào giỏ hàng
                </Button>
                <Button variant="outline" size="lg" className="!p-4">
                  <Heart className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="lg" className="!p-4">
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#e5e7eb]">
                <div className="text-center p-4 bg-[#F5F6F7] rounded-lg">
                  <Shield className="w-8 h-8 text-[#0A9E4B] mx-auto mb-2" />
                  <p className="text-xs text-[#6b6b6b]">Chính hãng 100%</p>
                </div>
                <div className="text-center p-4 bg-[#F5F6F7] rounded-lg">
                  <Truck className="w-8 h-8 text-[#0A9E4B] mx-auto mb-2" />
                  <p className="text-xs text-[#6b6b6b]">Giao hàng nhanh</p>
                </div>
                <div className="text-center p-4 bg-[#F5F6F7] rounded-lg">
                  <CheckCircle className="w-8 h-8 text-[#0A9E4B] mx-auto mb-2" />
                  <p className="text-xs text-[#6b6b6b]">Đổi trả 30 ngày</p>
                </div>
              </div>

              {/* Expert Consultation */}
              <div className="bg-gradient-to-r from-[#0A9E4B]/10 to-[#0EC869]/10 rounded-xl p-6 border border-[#0A9E4B]/20">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#0A9E4B] rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h5 className="text-[#474747] mb-1">Cần tư vấn chuyên môn?</h5>
                    <p className="text-sm text-[#6b6b6b] mb-3">
                      Đội ngũ chuyên gia dinh dưỡng sẵn sàng hỗ trợ bạn
                    </p>
                    <Button variant="primary" size="sm">
                      Gọi ngay: 1800-xxxx
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="bg-white rounded-xl p-8 mb-8">
          <div className="border-b border-[#e5e7eb] mb-8">
            <div className="flex gap-8">
              <button className="pb-4 border-b-2 border-[#0A9E4B] text-[#0A9E4B] font-medium">
                Thông tin chi tiết
              </button>
              <button className="pb-4 text-[#6b6b6b] hover:text-[#0A9E4B]">
                Thành phần dinh dưỡng
              </button>
              <button className="pb-4 text-[#6b6b6b] hover:text-[#0A9E4B]">
                Đánh giá ({product.reviews})
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="mb-8">
            <h4 className="mb-4">Đặc điểm nổi bật</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#0A9E4B] flex-shrink-0 mt-0.5" />
                  <span className="text-[#6b6b6b]">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Nutrition Table */}
          <div className="mb-8">
            <h4 className="mb-4">Thành phần dinh dưỡng (100g)</h4>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#e5e7eb]">
                    <th className="text-left py-3 px-4 bg-[#F5F6F7]">Thành phần</th>
                    <th className="text-left py-3 px-4 bg-[#F5F6F7]">Hàm lượng</th>
                    <th className="text-left py-3 px-4 bg-[#F5F6F7]">% Nhu cầu hàng ngày</th>
                  </tr>
                </thead>
                <tbody>
                  {nutritionData.map((item, index) => (
                    <tr key={index} className="border-b border-[#e5e7eb]">
                      <td className="py-3 px-4 text-[#474747]">{item.name}</td>
                      <td className="py-3 px-4 text-[#6b6b6b]">{item.value}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-[#F5F6F7] rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-[#0A9E4B] rounded-full"
                              style={{ width: item.daily }}
                            />
                          </div>
                          <span className="text-[#0A9E4B] font-medium text-sm">{item.daily}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Scientific Notes */}
          <div className="bg-[#F5F6F7] rounded-xl p-6">
            <h5 className="text-[#474747] mb-3 flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#0A9E4B]" />
              Ghi chú khoa học
            </h5>
            <div className="space-y-2 text-sm text-[#6b6b6b]">
              <p>
                • Sản phẩm được nghiên cứu và phát triển bởi đội ngũ chuyên gia dinh dưỡng 
                với hơn 20 năm kinh nghiệm.
              </p>
              <p>
                • Đã được kiểm nghiệm và chứng nhận bởi các tổ chức y tế quốc tế: FDA, WHO, ISO.
              </p>
              <p>
                • Sản xuất tại nhà máy đạt chuẩn GMP với quy trình kiểm soát chất lượng nghiêm ngặt.
              </p>
              <p>
                • Khuyến nghị: Tham khảo ý kiến bác sĩ hoặc chuyên gia dinh dưỡng trước khi sử dụng.
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="bg-white rounded-xl p-8">
          <h3 className="mb-6">Sản phẩm liên quan</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <div 
                key={relatedProduct.id}
                className="border border-[#e5e7eb] rounded-xl overflow-hidden hover:shadow-md transition-all cursor-pointer"
              >
                <div className="aspect-square overflow-hidden bg-[#F5F6F7]">
                  <ImageWithFallback
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h5 className="text-[#474747] mb-2 line-clamp-2">
                    {relatedProduct.name}
                  </h5>
                  <Rating rating={relatedProduct.rating} reviews={relatedProduct.reviews} size="sm" />
                  <div className="text-xl font-bold text-[#0A9E4B] mt-2">
                    {relatedProduct.price.toLocaleString('vi-VN')}₫
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
