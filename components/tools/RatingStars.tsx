import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface RatingStarsProps {
  rating: number
  totalReviews?: number
  size?: 'sm' | 'md' | 'lg'
  showNumber?: boolean
}

export function RatingStars({ 
  rating, 
  totalReviews, 
  size = 'md',
  showNumber = true 
}: RatingStarsProps) {
  const sizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  }

  const stars = Array.from({ length: 5 }, (_, index) => {
    const starValue = index + 1
    const isFilled = starValue <= Math.round(rating)
    
    return (
      <Star
        key={index}
        className={cn(
          sizeClasses[size],
          isFilled 
            ? 'fill-amber-400 text-amber-400' 
            : 'fill-none text-gray-300'
        )}
      />
    )
  })

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {stars}
      </div>
      {showNumber && (
        <span className="text-sm font-medium">
          {rating.toFixed(1)}
        </span>
      )}
      {totalReviews && totalReviews > 0 && (
        <span className="text-sm text-muted-foreground">
          ({totalReviews})
        </span>
      )}
    </div>
  )
}
