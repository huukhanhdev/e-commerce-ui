import React from 'react';

interface AboutPageProps {
  onNavigate?: (page: string, id?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="container-custom py-12">
      <div className="bg-white p-8 rounded shadow">
        <h1 className="text-2xl font-bold mb-4">Về chúng tôi</h1>
        <p className="text-base text-[#4b5563] leading-relaxed">
          Chúng tôi cung cấp các sản phẩm dinh dưỡng chất lượng cao, cam kết
          mang đến sức khỏe và hạnh phúc cho gia đình bạn. Liên hệ với chúng tôi
          để biết thêm chi tiết về sản phẩm và chương trình khuyến mãi.
        </p>
        <div className="mt-6">
          <button
            className="px-4 py-2 bg-[#0A9E4B] text-white rounded"
            onClick={() => onNavigate?.('home')}
          >
            Quay lại trang chủ
          </button>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
