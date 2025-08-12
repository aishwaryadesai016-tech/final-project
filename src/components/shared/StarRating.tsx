'use client';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface StarRatingProps {
  count?: number;
  value: number;
  onValueChange: (rating: number) => void;
  className?: string;
  isInteractive?: boolean;
}

export function StarRating({
  count = 5,
  value,
  onValueChange,
  className,
  isInteractive = true,
}: StarRatingProps) {
  const [hoverValue, setHoverValue] = useState<number | undefined>(undefined);
  const stars = Array.from({ length: count }, (_, i) => i + 1);

  const handleClick = (rating: number) => {
    if (isInteractive) {
      onValueChange(rating);
    }
  };

  const handleMouseEnter = (rating: number) => {
    if (isInteractive) {
      setHoverValue(rating);
    }
  };
  
  const handleMouseLeave = () => {
    if (isInteractive) {
      setHoverValue(undefined);
    }
  };

  return (
    <div className={cn('flex items-center gap-1', className)}>
      {stars.map((star) => (
        <Star
          key={star}
          className={cn(
            'h-5 w-5 transition-colors',
            isInteractive && 'cursor-pointer',
            (hoverValue || value) >= star ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
          )}
          onClick={() => handleClick(star)}
          onMouseEnter={() => handleMouseEnter(star)}
          onMouseLeave={handleMouseLeave}
        />
      ))}
    </div>
  );
}
