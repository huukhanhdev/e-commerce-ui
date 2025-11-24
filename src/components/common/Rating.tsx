import React from 'react';
import { Star } from 'lucide-react';

interface RatingProps {
  rating: number;
  maxRating?: number;
  showNumber?: boolean;
  reviews?: number;
  size?: 'sm' | 'md' | 'lg';
}

export function Rating({ 
  rating, 
  maxRating = 5, 
  showNumber = true, 
  reviews,
  size = 'md' 
}: RatingProps) {
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };
  
  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };
  
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {[...Array(maxRating)].map((_, index) => (
          <Star
            key={index}
            className={`${sizeClasses[size]} ${
              index < Math.floor(rating)
                ? 'fill-[#f59e0b] text-[#f59e0b]'
                : index < rating
                ? 'fill-[#f59e0b]/50 text-[#f59e0b]'
                : 'fill-none text-[#e5e7eb]'
            }`}
          />
        ))}
      </div>
      {showNumber && (
        <span className={`${textSizeClasses[size]} text-[#474747] font-medium`}>
          {rating.toFixed(1)}
        </span>
      )}
      {reviews !== undefined && (
        <span className={`${textSizeClasses[size]} text-[#9a9a9a]`}>
          ({reviews})
        </span>
      )}
    </div>
  );
}
