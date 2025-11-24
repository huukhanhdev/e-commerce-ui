import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '../components/common/Button';
import { InputField } from '../components/common/InputField';
import { updateProfile, type ShippingAddress, type UserProfile } from '../api';

interface AccountPageProps {
  user: UserProfile | null;
  onNavigate?: (page: string) => void;
  onUserUpdate?: (user: UserProfile) => void;
}

type ShippingForm = Required<ShippingAddress>;

const emptyShipping: ShippingForm = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
  ward: '',
  district: '',
  province: ''
};

export function AccountPage({ user, onNavigate, onUserUpdate }: AccountPageProps) {
  const [basicInfo, setBasicInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [shipping, setShipping] = useState<ShippingForm>(emptyShipping);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setBasicInfo({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || ''
    });
    setShipping({
      fullName: user?.shippingAddress?.fullName || user?.name || '',
      phone: user?.shippingAddress?.phone || user?.phone || '',
      email: user?.shippingAddress?.email || user?.email || '',
      address: user?.shippingAddress?.address || '',
      ward: user?.shippingAddress?.ward || '',
      district: user?.shippingAddress?.district || '',
      province: user?.shippingAddress?.province || ''
    });
  }, [user]);

  const handleSave = async () => {
    if (!user) {
      toast.error('Vui lòng đăng nhập để cập nhật thông tin');
      onNavigate?.('login');
      return;
    }
    const token = localStorage.getItem('auth_token');
    if (!token) {
      toast.error('Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại');
      onNavigate?.('login');
      return;
    }

    setSaving(true);
    try {
      const updated = await updateProfile(token, {
        name: basicInfo.name,
        email: basicInfo.email,
        phone: basicInfo.phone,
        shippingAddress: shipping
      });
      onUserUpdate?.(updated);
      toast.success('Đã cập nhật thông tin tài khoản');
    } catch (err: any) {
      toast.error(err.message || 'Không thể cập nhật thông tin');
    } finally {
      setSaving(false);
    }
  };

  if (!user) {
    return (
      <div className="bg-[#F5F6F7] min-h-screen flex items-center justify-center">
        <div className="bg-white rounded-xl p-10 shadow-lg text-center space-y-4">
          <h2 className="text-2xl font-semibold text-[#0A9E4B]">Vui lòng đăng nhập</h2>
          <p className="text-[#6b6b6b]">
            Bạn cần đăng nhập để quản lý thông tin tài khoản và địa chỉ giao hàng.
          </p>
          <Button variant="primary" size="lg" onClick={() => onNavigate?.('login')}>
            Đăng nhập ngay
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F6F7] min-h-screen">
      <div className="bg-white border-b border-[#e5e7eb]">
        <div className="container-custom py-4">
          <div className="flex items-center gap-2 text-sm text-[#6b6b6b]">
            <button onClick={() => onNavigate?.('home')} className="hover:text-[#0A9E4B]">
              Trang chủ
            </button>
            <span>/</span>
            <span className="text-[#474747]">Tài khoản của tôi</span>
          </div>
        </div>
      </div>

      <div className="container-custom py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-[#0A9E4B]">Thông tin cá nhân</h3>
                  <p className="text-sm text-[#6b6b6b]">Tên, email và số điện thoại liên hệ</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  label="Họ và tên"
                  value={basicInfo.name}
                  onChange={(e) => setBasicInfo((prev) => ({ ...prev, name: e.target.value }))}
                  required
                />
                <InputField
                  label="Số điện thoại"
                  value={basicInfo.phone}
                  onChange={(e) => setBasicInfo((prev) => ({ ...prev, phone: e.target.value }))}
                  placeholder="Ví dụ: 0901234567"
                />
                <InputField
                  label="Email"
                  type="email"
                  className="md:col-span-2"
                  value={basicInfo.email}
                  onChange={(e) => setBasicInfo((prev) => ({ ...prev, email: e.target.value }))}
                  required
                />
              </div>
            </section>

            <section className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-[#0A9E4B]">Địa chỉ giao hàng mặc định</h3>
                  <p className="text-sm text-[#6b6b6b]">Thông tin sẽ tự động điền khi thanh toán</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField
                  label="Tên người nhận"
                  value={shipping.fullName}
                  onChange={(e) => setShipping((prev) => ({ ...prev, fullName: e.target.value }))}
                  required
                />
                <InputField
                  label="Số điện thoại người nhận"
                  value={shipping.phone}
                  onChange={(e) => setShipping((prev) => ({ ...prev, phone: e.target.value }))}
                  required
                />
                <InputField
                  label="Email nhận thông báo"
                  type="email"
                  value={shipping.email}
                  onChange={(e) => setShipping((prev) => ({ ...prev, email: e.target.value }))}
                />
                <InputField
                  label="Địa chỉ cụ thể"
                  className="md:col-span-2"
                  value={shipping.address}
                  onChange={(e) => setShipping((prev) => ({ ...prev, address: e.target.value }))}
                  placeholder="Số nhà, tên đường..."
                  required
                />
                <InputField
                  label="Phường/Xã"
                  value={shipping.ward}
                  onChange={(e) => setShipping((prev) => ({ ...prev, ward: e.target.value }))}
                  required
                />
                <InputField
                  label="Quận/Huyện"
                  value={shipping.district}
                  onChange={(e) => setShipping((prev) => ({ ...prev, district: e.target.value }))}
                  required
                />
                <InputField
                  label="Tỉnh/Thành phố"
                  value={shipping.province}
                  onChange={(e) => setShipping((prev) => ({ ...prev, province: e.target.value }))}
                  required
                />
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="text-lg font-semibold text-[#474747] mb-2">Tóm tắt</h4>
              <p className="text-sm text-[#6b6b6b] mb-4">
                Giữ thông tin của bạn luôn chính xác giúp việc giao hàng nhanh chóng và chính xác hơn.
              </p>
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
              </Button>
              <Button
                variant="outline"
                size="lg"
                fullWidth
                className="mt-3"
                onClick={() => onNavigate?.('home')}
              >
                Tiếp tục mua sắm
              </Button>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm text-sm text-[#6b6b6b] space-y-2">
              <p>• Bạn có thể thay đổi thông tin bất cứ lúc nào.</p>
              <p>• Địa chỉ mặc định sẽ tự động áp dụng cho mỗi lần thanh toán.</p>
              <p>• Nếu cần thêm nhiều địa chỉ, vui lòng liên hệ hỗ trợ.</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default AccountPage;

