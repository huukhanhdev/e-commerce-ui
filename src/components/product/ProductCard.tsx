import React, { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { Badge } from '../common/Badge';
import { Rating } from '../common/Rating';
import { Button } from '../common/Button';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { addToCart } from '../../api';
import { toast } from 'sonner';

interface ProductCardProps {
  id: string;
  image: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  badge?: 'bestseller' | 'combo' | 'premium' | 'sale' | 'new';
  inStock?: boolean;
  onClick?: () => void;
}

export function ProductCard({
  id,
  image,
  name,
  description,
  price,
  originalPrice,
  rating,
  reviews,
  badge,
  inStock = true,
  onClick
}: ProductCardProps) {
  const [adding, setAdding] = useState(false);
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
  
  return (
    <div 
      className="bg-white rounded-lg border border-[#e5e7eb] overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer group"
      onClick={onClick}
    >
      <div className="relative aspect-square overflow-hidden bg-[#F5F6F7]">
        <ImageWithFallback
          src={image}
          fallbackSrc={`https://picsum.photos/seed/${id}/800/800`}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {badge && (
          <div className="absolute top-3 left-3">
            <Badge variant={badge}>
              {badge === 'bestseller' && 'Bán chạy'}
              {badge === 'combo' && 'Combo'}
              {badge === 'premium' && 'Premium'}
              {badge === 'sale' && 'Giảm giá'}
              {badge === 'new' && 'Mới'}
            </Badge>
          </div>
        )}
        {discount > 0 && (
          <div className="absolute top-3 right-3">
            <Badge variant="sale">-{discount}%</Badge>
          </div>
        )}
        {!inStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white px-4 py-2 rounded text-sm font-medium">
              Hết hàng
            </span>
          </div>
        )}
      </div>
      
      <div className="p-4 space-y-3">
        <div>
          <h4 className="text-[#474747] font-medium line-clamp-2 mb-1 min-h-[3rem]">
            {name}
          </h4>
          <p className="text-sm text-[#9a9a9a] line-clamp-1">
            {description}
          </p>
        </div>
        
        <Rating rating={rating} reviews={reviews} size="sm" />
        
        <div className="flex items-end justify-between">
          <div>
            <div className="text-2xl font-bold text-[#0A9E4B]">
              {price.toLocaleString('vi-VN')}₫
            </div>
            {originalPrice && (
              <div className="text-sm text-[#9a9a9a] line-through">
                {originalPrice.toLocaleString('vi-VN')}₫
              </div>
            )}
          </div>
          
          <Button
            variant="primary"
            size="sm"
            onClick={async (e) => {
              e.stopPropagation();
              if (!inStock || adding) return;
              try {
                setAdding(true);
                const res = await addToCart(id);
                const updatedTotal = Array.isArray(res?.cart)
                  ? res.cart.reduce(
                      (sum: number, item: any) => sum + (item.qty ?? item.quantity ?? 0),
                      0
                    )
                  : undefined;
                window.dispatchEvent(
                  new CustomEvent('cart:updated', { detail: updatedTotal })
                );
                toast.success('Đã thêm vào giỏ hàng');
              } catch (err) {
                // eslint-disable-next-line no-console
                console.error('addToCart error', err);
                toast.error('Không thể thêm vào giỏ, thử lại');
              } finally {
                setAdding(false);
              }
            }}
            disabled={!inStock || adding}
            className="!p-3"
          >
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
