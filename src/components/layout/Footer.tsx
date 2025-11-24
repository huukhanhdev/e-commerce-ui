import React from 'react';
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#F5F6F7] border-t border-[#e5e7eb] mt-16">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#0A9E4B] rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold text-white">N</span>
              </div>
              <div>
                <div className="text-xl font-bold text-[#0A9E4B]">Nutifood</div>
                <div className="text-xs text-[#6b6b6b]">Store</div>
              </div>
            </div>
            <p className="text-[#6b6b6b] text-sm mb-4">
              Dinh dưỡng chuẩn khoa học — Vì sức khỏe người Việt
            </p>
            <div className="flex items-center gap-3">
              <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#0A9E4B] hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#0A9E4B] hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-[#0A9E4B] hover:text-white transition-colors">
                <Youtube className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h5 className="font-medium text-[#474747] mb-4">Liên kết nhanh</h5>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-[#6b6b6b] hover:text-[#0A9E4B] text-sm transition-colors">
                  Giới thiệu
                </a>
              </li>
              <li>
                <a href="#" className="text-[#6b6b6b] hover:text-[#0A9E4B] text-sm transition-colors">
                  Sản phẩm
                </a>
              </li>
              <li>
                <a href="#" className="text-[#6b6b6b] hover:text-[#0A9E4B] text-sm transition-colors">
                  Gói đăng ký
                </a>
              </li>
              <li>
                <a href="#" className="text-[#6b6b6b] hover:text-[#0A9E4B] text-sm transition-colors">
                  Kiến thức dinh dưỡng
                </a>
              </li>
              <li>
                <a href="#" className="text-[#6b6b6b] hover:text-[#0A9E4B] text-sm transition-colors">
                  Liên hệ
                </a>
              </li>
            </ul>
          </div>
          
          {/* Customer Support */}
          <div>
            <h5 className="font-medium text-[#474747] mb-4">Hỗ trợ khách hàng</h5>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-[#6b6b6b] hover:text-[#0A9E4B] text-sm transition-colors">
                  Chính sách đổi trả
                </a>
              </li>
              <li>
                <a href="#" className="text-[#6b6b6b] hover:text-[#0A9E4B] text-sm transition-colors">
                  Chính sách bảo mật
                </a>
              </li>
              <li>
                <a href="#" className="text-[#6b6b6b] hover:text-[#0A9E4B] text-sm transition-colors">
                  Điều khoản sử dụng
                </a>
              </li>
              <li>
                <a href="#" className="text-[#6b6b6b] hover:text-[#0A9E4B] text-sm transition-colors">
                  Hướng dẫn mua hàng
                </a>
              </li>
              <li>
                <a href="#" className="text-[#6b6b6b] hover:text-[#0A9E4B] text-sm transition-colors">
                  Tra cứu đơn hàng
                </a>
              </li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h5 className="font-medium text-[#474747] mb-4">Thông tin liên hệ</h5>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0A9E4B] flex-shrink-0 mt-0.5" />
                <span className="text-[#6b6b6b] text-sm">
                  Số 123, Đường ABC, Quận XYZ, TP.HCM
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#0A9E4B]" />
                <span className="text-[#6b6b6b] text-sm">
                  Hotline: 1800-xxxx
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#0A9E4B]" />
                <span className="text-[#6b6b6b] text-sm">
                  support@nutifood.com
                </span>
              </li>
            </ul>
            
            <div className="mt-6">
              <h6 className="text-sm font-medium text-[#474747] mb-3">Chứng nhận</h6>
              <div className="flex items-center gap-2">
                <div className="w-16 h-16 bg-white rounded border border-[#e5e7eb] flex items-center justify-center">
                  <span className="text-xs text-[#9a9a9a]">ISO</span>
                </div>
                <div className="w-16 h-16 bg-white rounded border border-[#e5e7eb] flex items-center justify-center">
                  <span className="text-xs text-[#9a9a9a]">FDA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-[#e5e7eb] mt-8 pt-8 text-center">
          <p className="text-[#6b6b6b] text-sm">
            © 2024 Nutifood Store. Tất cả quyền được bảo lưu.
          </p>
        </div>
      </div>
    </footer>
  );
}
