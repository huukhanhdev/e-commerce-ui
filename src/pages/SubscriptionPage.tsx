import { useState } from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '../components/common/Button';

interface SubscriptionPageProps {
  onNavigate?: (page: string) => void;
}

export function SubscriptionPage({ onNavigate }: SubscriptionPageProps) {
  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'premium'>('basic');

  const plans = [
    {
      id: 'basic',
      name: 'Gói Cơ Bản',
      discount: '-15%',
      price: 399000,
      items: 1,
      unit: 'sản phẩm/tháng'
    },
    {
      id: 'premium',
      name: 'Gói Gia Đình',
      discount: '-25%',
      price: 999000,
      items: 3,
      unit: 'sản phẩm/tháng'
    }
  ];

  const benefits = [
    'Miễn phí vận chuyển toàn quốc',
    'Ưu tiên từ vận định dưỡng 24/7',
    'Quà tặng đặc biệt mỗi tháng'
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
            <span className="text-[#474747]">Gói đăng ký</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container-custom py-16">
        {/* Hero Section */}
        <div className="bg-[#0A9E4B] rounded-3xl p-12 mb-16 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-block bg-[#005C2F] text-white px-4 py-2 rounded-lg text-sm font-medium mb-6">
                Gói đăng ký
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Tiết kiệm đến 25% với gói đăng ký hàng tháng
              </h1>
              
              <p className="text-white/95 text-lg mb-8">
                Nhận sản phẩm định kỳ, không lo gián đoạn dinh dưỡng. Linh hoạt thay đổi, tạm dừng hoặc hủy bất cứ lúc nào.
              </p>

              <div className="space-y-4 mb-8">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-white">
                    <CheckCircle className="w-6 h-6 flex-shrink-0" />
                    <span className="text-lg">{benefit}</span>
                  </div>
                ))}
              </div>

              <Button
                variant="outline"
                size="lg"
                className="bg-white text-[#0A9E4B] hover:bg-[#F5F6F7]"
                onClick={() => {
                  const element = document.getElementById('plans');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Tìm hiểu thêm
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>

            {/* Right - Plans Preview */}
            <div className="space-y-4">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  className={`rounded-2xl p-6 transition-all cursor-pointer border-2 ${
                    selectedPlan === plan.id
                      ? 'bg-white/25 border-white'
                      : 'bg-white/15 border-white/30 hover:bg-white/20'
                  }`}
                  onClick={() => setSelectedPlan(plan.id as 'basic' | 'premium')}
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                    <span className="bg-[#005C2F] text-white px-3 py-1 rounded-lg text-sm font-semibold">
                      {plan.discount}
                    </span>
                  </div>
                  <p className="text-white/90 text-sm mb-3">{plan.items} {plan.unit}</p>
                  <p className="text-3xl font-bold text-white">
                    {plan.price.toLocaleString('vi-VN')}₫<span className="text-base font-normal text-white/90">/tháng</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Plans Section */}
        <div id="plans" className="mb-16">
          <h2 className="text-3xl font-bold text-[#474747] text-center mb-12">Chọn Gói Của Bạn</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-2xl p-8 transition-all border-2 cursor-pointer ${
                  selectedPlan === plan.id
                    ? 'border-[#0A9E4B] bg-[#0A9E4B]/5 shadow-lg scale-105'
                    : 'border-[#e5e7eb] bg-white hover:border-[#0A9E4B]'
                }`}
                onClick={() => setSelectedPlan(plan.id as 'basic' | 'premium')}
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-[#474747] mb-2">{plan.name}</h3>
                    <p className="text-[#6b6b6b]">{plan.items} {plan.unit}</p>
                  </div>
                  <span className="bg-[#0A9E4B] text-white px-4 py-2 rounded-lg text-sm font-bold">
                    {plan.discount}
                  </span>
                </div>

                <div className="mb-8">
                  <p className="text-5xl font-bold text-[#0A9E4B]">
                    {plan.price.toLocaleString('vi-VN')}₫
                  </p>
                  <p className="text-[#6b6b6b] mt-2">/tháng</p>
                </div>

                <div className="mb-8 pb-8 border-b border-[#e5e7eb]">
                  <p className="text-sm text-[#6b6b6b] mb-4">Bao gồm:</p>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-[#474747]">
                      <CheckCircle className="w-5 h-5 text-[#0A9E4B] flex-shrink-0" />
                      <span>Giao hàng miễn phí toàn quốc</span>
                    </li>
                    <li className="flex items-center gap-3 text-[#474747]">
                      <CheckCircle className="w-5 h-5 text-[#0A9E4B] flex-shrink-0" />
                      <span>Hỗ trợ 24/7 từ chuyên gia dinh dưỡng</span>
                    </li>
                    <li className="flex items-center gap-3 text-[#474747]">
                      <CheckCircle className="w-5 h-5 text-[#0A9E4B] flex-shrink-0" />
                      <span>Quà tặng đặc biệt mỗi tháng</span>
                    </li>
                    <li className="flex items-center gap-3 text-[#474747]">
                      <CheckCircle className="w-5 h-5 text-[#0A9E4B] flex-shrink-0" />
                      <span>Linh hoạt thay đổi hoặc hủy bất cứ lúc nào</span>
                    </li>
                  </ul>
                </div>

                <Button
                  variant={selectedPlan === plan.id ? 'primary' : 'outline'}
                  size="lg"
                  fullWidth
                >
                  {selectedPlan === plan.id ? 'Đã chọn' : 'Chọn gói này'}
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-2xl p-12 mb-16">
          <h2 className="text-3xl font-bold text-[#474747] text-center mb-12">Cách Thức Hoạt Động</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Chọn Gói',
                desc: 'Chọn gói phù hợp với nhu cầu của bạn'
              },
              {
                step: '2',
                title: 'Đăng Ký',
                desc: 'Hoàn tất đăng ký và thanh toán'
              },
              {
                step: '3',
                title: 'Nhận Sản Phẩm',
                desc: 'Nhận hàng định kỳ mỗi tháng'
              },
              {
                step: '4',
                title: 'Quản Lý',
                desc: 'Thay đổi, tạm dừng hoặc hủy khi cần'
              }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-[#0A9E4B] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h4 className="text-lg font-bold text-[#474747] mb-2">{item.title}</h4>
                <p className="text-[#6b6b6b]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-[#474747] text-center mb-12">Câu Hỏi Thường Gặp</h2>
          
          <div className="space-y-6 max-w-3xl mx-auto">
            {[
              {
                q: 'Tôi có thể thay đổi gói hay hủy bất cứ lúc nào không?',
                a: 'Có, bạn hoàn toàn linh hoạt. Bạn có thể nâng cấp, hạ cấp hoặc hủy gói bất cứ lúc nào mà không tính phí'
              },
              {
                q: 'Shipping miễn phí áp dụng cho tất cả gói không?',
                a: 'Vâng, tất cả các gói đăng ký đều có miễn phí vận chuyển toàn quốc'
              },
              {
                q: 'Làm sao nếu tôi muốn tạm dừng gói?',
                a: 'Bạn có thể tạm dừng gói tối đa 3 tháng, sau đó nó sẽ tự động hủy nếu không kích hoạt lại'
              },
              {
                q: 'Có hỗ trợ khách hàng nào không?',
                a: 'Có, chúng tôi cung cấp hỗ trợ 24/7 từ chuyên gia dinh dưỡng để giúp bạn lựa chọn sản phẩm phù hợp'
              }
            ].map((item, idx) => (
              <div key={idx} className="border-b border-[#e5e7eb] pb-6 last:border-0">
                <h4 className="text-lg font-bold text-[#474747] mb-3">{item.q}</h4>
                <p className="text-[#6b6b6b]">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
