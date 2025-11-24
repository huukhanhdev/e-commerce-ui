import { useState, useEffect } from 'react';
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, CreditCard, Truck, CheckCircle } from 'lucide-react';
import { Button } from '../components/common/Button';
import { InputField } from '../components/common/InputField';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { getCart, removeFromCart, type UserProfile } from '../api';
import { toast } from 'sonner';

interface CartCheckoutPageProps {
  onNavigate?: (page: string) => void;
  user?: UserProfile | null;
}

interface CartItem {
  id: string;
  image: string;
  name: string;
  price: number;
  quantity: number;
}

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  ward: string;
  district: string;
  province: string;
}

export function CartCheckoutPage({ onNavigate, user }: CartCheckoutPageProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loadingCart, setLoadingCart] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState('');
  
  // Form state
  const [form, setForm] = useState<FormData>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    ward: '',
    district: '',
    province: ''
  });
  
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('cod');

  // Prefill checkout info from user profile/default shipping
  useEffect(() => {
    if (!user) return;
    setForm((prev) => ({
      fullName: prev.fullName || user.shippingAddress?.fullName || user.name || '',
      phone: prev.phone || user.shippingAddress?.phone || user.phone || '',
      email: prev.email || user.shippingAddress?.email || user.email || '',
      address: prev.address || user.shippingAddress?.address || '',
      ward: prev.ward || user.shippingAddress?.ward || '',
      district: prev.district || user.shippingAddress?.district || '',
      province: prev.province || user.shippingAddress?.province || ''
    }));
  }, [user]);

  const emitCartCount = (items: CartItem[]) => {
    const total = items.reduce((sum, item) => sum + item.quantity, 0);
    window.dispatchEvent(new CustomEvent('cart:updated', { detail: total }));
  };

  // Fetch cart from backend
  useEffect(() => {
    let mounted = true;
    const loadCart = async () => {
      try {
        const data = await getCart();
        if (mounted) {
          const items = data.map((item: any) => ({
            id: item.productId,
            image: item.product?.image || '',
            name: item.product?.name || '',
            price: item.product?.price || 0,
            quantity: item.qty
          }));
          setCartItems(items);
          emitCartCount(items);
        }
      } catch (err) {
        if (mounted) {
          setCartItems([]);
          emitCartCount([]);
          // toast.error('Không thể tải giỏ hàng');
        }
      } finally {
        if (mounted) setLoadingCart(false);
      }
    };
    loadCart();
    return () => { mounted = false; };
  }, []);

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems((prevItems: CartItem[]) => {
      const nextItems = prevItems.map((item: CartItem) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      );
      emitCartCount(nextItems);
      return nextItems;
    });
  };

  const removeItem = async (id: string) => {
    try {
      await removeFromCart(id);
      setCartItems((prevItems: CartItem[]) => {
        const nextItems = prevItems.filter((item: CartItem) => item.id !== id);
        emitCartCount(nextItems);
        return nextItems;
      });
      toast.success('Đã xóa khỏi giỏ hàng');
    } catch (err) {
      toast.error('Lỗi khi xóa sản phẩm');
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev: FormData) => ({ ...prev, [name]: value }));
  };

  const submitOrder = async () => {
    if (!form.fullName || !form.phone || !form.email || !form.address) {
      toast.error('Vui lòng điền đầy đủ thông tin');
      return;
    }
    
    if (cartItems.length === 0) {
      toast.error('Giỏ hàng trống');
      return;
    }

    try {
      setSubmitting(true);
      
      // Generate order ID
      const newOrderId = `ORD-${Date.now()}`;
      
      // Simulate order submission
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setOrderId(newOrderId);
      setStep('success');
      setCartItems([]);
      emitCartCount([]);
      toast.success('Đặt hàng thành công!');
    } catch (err) {
      toast.error('Lỗi khi đặt hàng, vui lòng thử lại');
    } finally {
      setSubmitting(false);
    }
  };

  const subtotal = cartItems.reduce((sum: number, item: CartItem) => sum + (item.price * item.quantity), 0);
  const shippingCost = shippingMethod === 'express' ? 50000 : subtotal >= 500000 ? 0 : 30000;
  const total = subtotal + shippingCost;

  // Success Step
  if (step === 'success') {
    return (
      <div className="bg-[#F5F6F7] min-h-screen">
        <div className="bg-white border-b border-[#e5e7eb]">
          <div className="container-custom py-4">
            <div className="flex items-center gap-2 text-sm text-[#6b6b6b]">
              <button onClick={() => onNavigate?.('home')} className="hover:text-[#0A9E4B]">
                Trang chủ
              </button>
              <span>/</span>
              <span className="text-[#474747]">Đặt hàng thành công</span>
            </div>
          </div>
        </div>

        <div className="container-custom py-16">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {/* Success Header */}
              <div className="bg-gradient-to-r from-[#0A9E4B] to-[#0d7a3a] px-8 py-16 text-center">
                <div className="flex justify-center mb-6">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <CheckCircle className="w-14 h-14 text-[#0A9E4B]" strokeWidth={1.5} />
                  </div>
                </div>
                
                <h1 className="text-4xl font-bold text-white mb-3">Đặt hàng thành công!</h1>
                <p className="text-white/90 text-lg">Cảm ơn bạn đã tin tưởng chúng tôi</p>
              </div>

              {/* Order Details */}
              <div className="px-8 py-12 bg-[#F5F6F7]">
                <h3 className="text-lg font-semibold text-[#474747] mb-6">Chi tiết đơn hàng</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="bg-white rounded-lg p-5 border-l-4 border-[#0A9E4B]">
                    <p className="text-sm text-[#6b6b6b] font-medium mb-2 uppercase tracking-wide">Mã đơn hàng</p>
                    <p className="text-2xl font-bold text-[#0A9E4B] break-all">{orderId}</p>
                  </div>
                  <div className="bg-white rounded-lg p-5 border-l-4 border-[#0A9E4B]">
                    <p className="text-sm text-[#6b6b6b] font-medium mb-2 uppercase tracking-wide">Tổng cộng</p>
                    <p className="text-2xl font-bold text-[#474747]">{total.toLocaleString('vi-VN')}₫</p>
                  </div>
                  <div className="bg-white rounded-lg p-5 border-l-4 border-[#0A9E4B] md:col-span-2">
                    <p className="text-sm text-[#6b6b6b] font-medium mb-2 uppercase tracking-wide">Khách hàng</p>
                    <p className="text-lg font-semibold text-[#474747]">{form.fullName}</p>
                  </div>
                  <div className="bg-white rounded-lg p-5 border-l-4 border-[#0A9E4B] md:col-span-2">
                    <p className="text-sm text-[#6b6b6b] font-medium mb-2 uppercase tracking-wide">Địa chỉ giao hàng</p>
                    <p className="text-lg font-semibold text-[#474747]">{form.address}</p>
                  </div>
                </div>

                {/* Next Steps */}
                <h3 className="text-lg font-semibold text-[#474747] mb-6">Các bước tiếp theo</h3>
                <div className="space-y-4">
                  <div className="flex gap-4 items-start bg-white rounded-lg p-5">
                    <div className="flex-shrink-0 w-8 h-8 bg-[#0A9E4B] rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-white" strokeWidth={2.5} />
                    </div>
                    <div>
                      <p className="font-semibold text-[#474747] mb-1">Xác nhận đơn hàng</p>
                      <p className="text-sm text-[#6b6b6b]">Chúng tôi sẽ gọi xác nhận trong vòng 30 phút</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start bg-white rounded-lg p-5">
                    <div className="flex-shrink-0 w-8 h-8 bg-[#0A9E4B] rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-white" strokeWidth={2.5} />
                    </div>
                    <div>
                      <p className="font-semibold text-[#474747] mb-1">Giao hàng</p>
                      <p className="text-sm text-[#6b6b6b]">Giao hàng dự kiến: 2-3 ngày làm việc</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start bg-white rounded-lg p-5">
                    <div className="flex-shrink-0 w-8 h-8 bg-[#0A9E4B] rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-white" strokeWidth={2.5} />
                    </div>
                    <div>
                      <p className="font-semibold text-[#474747] mb-1">Email xác nhận</p>
                      <p className="text-sm text-[#6b6b6b]">Đã gửi đến {form.email}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="px-8 py-10 space-y-3 bg-white">
                <Button 
                  variant="primary" 
                  size="lg" 
                  fullWidth
                  onClick={() => onNavigate?.('home')}
                >
                  Tiếp tục mua sắm
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  fullWidth
                  onClick={() => onNavigate?.('category')}
                >
                  Xem sản phẩm khác
                </Button>
              </div>
            </div>

            {/* Support Info */}
            <div className="mt-8 text-center text-[#6b6b6b] text-sm">
              <p className="mb-2">Cần hỗ trợ? Liên hệ với chúng tôi</p>
              <p className="font-semibold text-[#474747]">Hotline: 1800-xxxx | Email: support@nutifood.com</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Cart Step
  if (step === 'cart') {
    return (
      <div className="bg-[#F5F6F7] min-h-screen">
        <div className="bg-white border-b border-[#e5e7eb]">
          <div className="container-custom py-4">
            <div className="flex items-center gap-2 text-sm text-[#6b6b6b]">
              <button onClick={() => onNavigate?.('home')} className="hover:text-[#0A9E4B]">
                Trang chủ
              </button>
              <span>/</span>
              <span className="text-[#474747]">Giỏ hàng</span>
            </div>
          </div>
        </div>

        <div className="container-custom py-8">
          <h2 className="mb-8">Giỏ hàng của bạn ({cartItems.length} sản phẩm)</h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {loadingCart ? (
                <div className="bg-white rounded-xl p-12 text-center">
                  <p className="text-[#6b6b6b]">Đang tải giỏ hàng...</p>
                </div>
              ) : cartItems.length === 0 ? (
                <div className="bg-white rounded-xl p-12 text-center">
                  <p className="text-[#6b6b6b] mb-6">Giỏ hàng của bạn đang trống</p>
                  <Button 
                    variant="primary"
                    onClick={() => onNavigate?.('category')}
                  >
                    Tiếp tục mua sắm
                  </Button>
                </div>
              ) : (
                cartItems.map((item: CartItem) => (
                  <div key={item.id} className="bg-white rounded-xl p-6 flex gap-6">
                    <div className="w-24 h-24 rounded-lg overflow-hidden bg-[#F5F6F7] flex-shrink-0">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h5 className="text-[#474747]">{item.name}</h5>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-[#dc2626] hover:text-[#b91c1c] transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-xl font-bold text-[#0A9E4B]">
                          {item.price.toLocaleString('vi-VN')}₫
                        </div>
                        
                        <div className="flex items-center border border-[#e5e7eb] rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 hover:bg-[#F5F6F7] transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                            className="w-12 text-center border-x border-[#e5e7eb] py-2 focus:outline-none"
                          />
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 hover:bg-[#F5F6F7] transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      
                      <div className="text-sm text-[#6b6b6b] mt-2">
                        Tổng: {(item.price * item.quantity).toLocaleString('vi-VN')}₫
                      </div>
                    </div>
                  </div>
                ))
              )}

              {cartItems.length > 0 && (
                <Button 
                  variant="outline"
                  onClick={() => onNavigate?.('category')}
                  className="w-full"
                >
                  Tiếp tục mua sắm
                </Button>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="lg:col-span-1">
                <div className="bg-white rounded-xl p-6 sticky top-24">
                  <h4 className="mb-6">Tóm tắt đơn hàng</h4>
                  
                  <div className="space-y-4 mb-6 pb-6 border-b border-[#e5e7eb]">
                    <div className="flex items-center justify-between text-[#6b6b6b]">
                      <span>Tạm tính</span>
                      <span>{subtotal.toLocaleString('vi-VN')}₫</span>
                    </div>
                    <div className="flex items-center justify-between text-[#6b6b6b]">
                      <span>Phí vận chuyển</span>
                      <span>
                        {shippingCost === 0 ? (
                          <span className="text-[#0A9E4B]">Miễn phí</span>
                        ) : (
                          `${shippingCost.toLocaleString('vi-VN')}₫`
                        )}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-medium text-[#474747]">Tổng cộng</span>
                    <span className="text-2xl font-bold text-[#0A9E4B]">
                      {total.toLocaleString('vi-VN')}₫
                    </span>
                  </div>

                  {subtotal < 500000 && (
                    <div className="bg-[#0A9E4B]/10 rounded-lg p-4 mb-6 text-sm text-[#0A9E4B]">
                      Mua thêm {(500000 - subtotal).toLocaleString('vi-VN')}₫ để được miễn phí vận chuyển
                    </div>
                  )}
                  
                  <Button 
                    variant="primary" 
                    size="lg" 
                    fullWidth
                    onClick={() => setStep('checkout')}
                  >
                    Tiến hành thanh toán
                    <ArrowRight className="w-5 h-5" />
                  </Button>

                  <div className="mt-6 pt-6 border-t border-[#e5e7eb] space-y-3">
                    <div className="flex items-center gap-3 text-sm text-[#6b6b6b]">
                      <ShieldCheck className="w-5 h-5 text-[#0A9E4B]" />
                      <span>Thanh toán an toàn & bảo mật</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-[#6b6b6b]">
                      <Truck className="w-5 h-5 text-[#0A9E4B]" />
                      <span>Giao hàng toàn quốc</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Checkout Step
  return (
    <div className="bg-[#F5F6F7] min-h-screen">
      <div className="bg-white border-b border-[#e5e7eb]">
        <div className="container-custom py-4">
          <div className="flex items-center gap-2 text-sm text-[#6b6b6b]">
            <button onClick={() => onNavigate?.('home')} className="hover:text-[#0A9E4B]">
              Trang chủ
            </button>
            <span>/</span>
            <button onClick={() => setStep('cart')} className="hover:text-[#0A9E4B]">
              Giỏ hàng
            </button>
            <span>/</span>
            <span className="text-[#474747]">Thanh toán</span>
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        <h2 className="mb-8">Thanh toán</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Information */}
            <div className="bg-white rounded-xl p-6">
              <h4 className="mb-6">Thông tin khách hàng</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  label="Họ và tên"
                  placeholder="Nguyễn Văn A"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleFormChange}
                  required
                />
                <InputField
                  label="Số điện thoại"
                  type="tel"
                  placeholder="0987654321"
                  name="phone"
                  value={form.phone}
                  onChange={handleFormChange}
                  required
                />
                <InputField
                  label="Email"
                  type="email"
                  placeholder="example@email.com"
                  name="email"
                  value={form.email}
                  onChange={handleFormChange}
                  className="md:col-span-2"
                />
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white rounded-xl p-6">
              <h4 className="mb-6">Địa chỉ giao hàng</h4>
              <div className="space-y-4">
                <InputField
                  label="Tỉnh/Thành phố"
                  placeholder="TP. Hồ Chí Minh"
                  name="province"
                  value={form.province}
                  onChange={handleFormChange}
                />
                <InputField
                  label="Quận/Huyện"
                  placeholder="Quận 1"
                  name="district"
                  value={form.district}
                  onChange={handleFormChange}
                />
                <InputField
                  label="Phường/Xã"
                  placeholder="Phường Bến Nghé"
                  name="ward"
                  value={form.ward}
                  onChange={handleFormChange}
                />
                <InputField
                  label="Địa chỉ cụ thể"
                  placeholder="Số nhà, tên đường..."
                  name="address"
                  value={form.address}
                  onChange={handleFormChange}
                  required
                />
              </div>
            </div>

            {/* Shipping Method */}
            <div className="bg-white rounded-xl p-6">
              <h4 className="mb-6">Phương thức vận chuyển</h4>
              <div className="space-y-3">
                <label className="flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-[#0A9E4B] has-[:checked]:border-[#0A9E4B] has-[:checked]:bg-[#0A9E4B]/5">
                  <input
                    type="radio"
                    name="shipping"
                    value="standard"
                    checked={shippingMethod === 'standard'}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setShippingMethod(e.target.value)}
                    className="w-5 h-5 text-[#0A9E4B]"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-[#474747]">Giao hàng tiêu chuẩn</div>
                        <div className="text-sm text-[#6b6b6b]">Giao trong 3-5 ngày làm việc</div>
                      </div>
                      <div className="font-medium text-[#0A9E4B]">
                        {subtotal >= 500000 ? 'Miễn phí' : '30.000₫'}
                      </div>
                    </div>
                  </div>
                </label>

                <label className="flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-[#0A9E4B] has-[:checked]:border-[#0A9E4B] has-[:checked]:bg-[#0A9E4B]/5">
                  <input
                    type="radio"
                    name="shipping"
                    value="express"
                    checked={shippingMethod === 'express'}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setShippingMethod(e.target.value)}
                    className="w-5 h-5 text-[#0A9E4B]"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-[#474747]">Giao hàng nhanh</div>
                        <div className="text-sm text-[#6b6b6b]">Giao trong 24h</div>
                      </div>
                      <div className="font-medium text-[#0A9E4B]">50.000₫</div>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-xl p-6">
              <h4 className="mb-6">Phương thức thanh toán</h4>
              <div className="space-y-3">
                <label className="flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-[#0A9E4B] has-[:checked]:border-[#0A9E4B] has-[:checked]:bg-[#0A9E4B]/5">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPaymentMethod(e.target.value)}
                    className="w-5 h-5 text-[#0A9E4B]"
                  />
                  <Truck className="w-6 h-6 text-[#0A9E4B]" />
                  <div className="flex-1">
                    <div className="font-medium text-[#474747]">Thanh toán khi nhận hàng (COD)</div>
                    <div className="text-sm text-[#6b6b6b]">Thanh toán bằng tiền mặt khi nhận hàng</div>
                  </div>
                </label>

                <label className="flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-[#0A9E4B] has-[:checked]:border-[#0A9E4B] has-[:checked]:bg-[#0A9E4B]/5">
                  <input
                    type="radio"
                    name="payment"
                    value="transfer"
                    checked={paymentMethod === 'transfer'}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPaymentMethod(e.target.value)}
                    className="w-5 h-5 text-[#0A9E4B]"
                  />
                  <CreditCard className="w-6 h-6 text-[#0A9E4B]" />
                  <div className="flex-1">
                    <div className="font-medium text-[#474747]">Chuyển khoản ngân hàng</div>
                    <div className="text-sm text-[#6b6b6b]">Chuyển khoản qua Internet Banking</div>
                  </div>
                </label>

                <label className="flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-[#0A9E4B] has-[:checked]:border-[#0A9E4B] has-[:checked]:bg-[#0A9E4B]/5">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPaymentMethod(e.target.value)}
                    className="w-5 h-5 text-[#0A9E4B]"
                  />
                  <CreditCard className="w-6 h-6 text-[#0A9E4B]" />
                  <div className="flex-1">
                    <div className="font-medium text-[#474747]">Thẻ ATM/Visa/Mastercard</div>
                    <div className="text-sm text-[#6b6b6b]">Thanh toán trực tuyến an toàn</div>
                  </div>
                </label>
              </div>

              <div className="mt-6 pt-6 border-t border-[#e5e7eb]">
                <div className="flex items-center gap-4 justify-center flex-wrap">
                  <div className="w-16 h-10 bg-[#F5F6F7] rounded flex items-center justify-center border border-[#e5e7eb]">
                    <span className="text-xs text-[#9a9a9a]">VISA</span>
                  </div>
                  <div className="w-16 h-10 bg-[#F5F6F7] rounded flex items-center justify-center border border-[#e5e7eb]">
                    <span className="text-xs text-[#9a9a9a]">MC</span>
                  </div>
                  <div className="w-16 h-10 bg-[#F5F6F7] rounded flex items-center justify-center border border-[#e5e7eb]">
                    <span className="text-xs text-[#9a9a9a]">ATM</span>
                  </div>
                  <div className="w-16 h-10 bg-[#F5F6F7] rounded flex items-center justify-center border border-[#e5e7eb]">
                    <span className="text-xs text-[#9a9a9a]">MOMO</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 sticky top-24">
              <h4 className="mb-6">Đơn hàng của bạn</h4>
              
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {cartItems.map((item: CartItem) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#F5F6F7] flex-shrink-0">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h6 className="text-sm text-[#474747] line-clamp-1">{item.name}</h6>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-sm text-[#6b6b6b]">x{item.quantity}</span>
                        <span className="text-sm font-medium text-[#0A9E4B]">
                          {(item.price * item.quantity).toLocaleString('vi-VN')}₫
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 mb-6 pb-6 border-b border-[#e5e7eb]">
                <div className="flex items-center justify-between text-[#6b6b6b]">
                  <span>Tạm tính</span>
                  <span>{subtotal.toLocaleString('vi-VN')}₫</span>
                </div>
                <div className="flex items-center justify-between text-[#6b6b6b]">
                  <span>Phí vận chuyển</span>
                  <span>
                    {shippingCost === 0 ? (
                      <span className="text-[#0A9E4B]">Miễn phí</span>
                    ) : (
                      `${shippingCost.toLocaleString('vi-VN')}₫`
                    )}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-between mb-6">
                <span className="font-medium text-[#474747]">Tổng cộng</span>
                <span className="text-2xl font-bold text-[#0A9E4B]">
                  {total.toLocaleString('vi-VN')}₫
                </span>
              </div>
              
              <Button 
                variant="primary" 
                size="lg" 
                fullWidth
                onClick={submitOrder}
                disabled={submitting}
              >
                {submitting ? 'Đang xử lý...' : 'Hoàn tất đặt hàng'}
                <ShieldCheck className="w-5 h-5" />
              </Button>

              <button 
                onClick={() => setStep('cart')}
                className="w-full text-center text-[#0A9E4B] text-sm mt-4 hover:underline"
              >
                Quay lại giỏ hàng
              </button>

              <div className="mt-6 pt-6 border-t border-[#e5e7eb] text-xs text-[#6b6b6b]">
                <p>
                  Bằng việc tiến hành đặt hàng, bạn đồng ý với{' '}
                  <a href="#" className="text-[#0A9E4B] hover:underline">
                    Điều khoản sử dụng
                  </a>{' '}
                  và{' '}
                  <a href="#" className="text-[#0A9E4B] hover:underline">
                    Chính sách bảo mật
                  </a>{' '}
                  của chúng tôi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
