import { Star, StarHalf } from 'lucide-react'
import { cn } from '@/lib/utils'

interface RatingStarsProps {
  rating: number
  totalReviews?: number
  size?: 'sm' | 'md' | 'lg'
  showNumber?: boolean
  className?: string
}

export function RatingStars({ 
  rating, 
  totalReviews, 
  size = 'md',
  showNumber = true,
  className
}: RatingStarsProps) {
  // Size classes for different star sizes
  const sizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  }

  // Font size for rating number
  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  }

  // Generate stars with half-star support
  const stars = Array.from({ length: 5 }, (_, index) => {
    const starValue = index + 1
    const difference = rating - (starValue - 1)
    
    // Full star
    if (difference >= 1) {
      return (
        <Star
          key={index}
          className={cn(
            sizeClasses[size],
            'fill-amber-400 text-amber-400 transition-colors'
          )}
          aria-hidden="true"
        />
      )
    }
    
    // Half star
    if (difference > 0 && difference < 1) {
      return (
        <div key={index} className="relative">
          {/* Background empty star */}
          <Star
            className={cn(
              sizeClasses[size],
              'fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700'
            )}
            aria-hidden="true"
          />
          {/* Foreground half star */}
          <div 
            className="absolute inset-0 overflow-hidden" 
            style={{ width: `${difference * 100}%` }}
          >
            <Star
              className={cn(
                sizeClasses[size],
                'fill-amber-400 text-amber-400'
              )}
              aria-hidden="true"
            />
          </div>
        </div>
      )
    }
    
    // Empty star
    return (
      <Star
        key={index}
        className={cn(
          sizeClasses[size],
          'fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700 transition-colors'
        )}
        aria-hidden="true"
      />
    )
  })

  return (
    <div 
      className={cn('flex items-center gap-2', className)}
      role="img"
      aria-label={`Rating: ${rating.toFixed(1)} out of 5 stars${totalReviews ? ` from ${totalReviews} reviews` : ''}`}
    >
      {/* Stars Container */}
      <div className="flex items-center gap-0.5">
        {stars}
      </div>
      
      {/* Rating Number */}
      {showNumber && (
        <span className={cn('font-medium tabular-nums', textSizeClasses[size])}>
          {rating.toFixed(1)}
        </span>
      )}
      
      {/* Review Count */}
      {totalReviews !== undefined && totalReviews > 0 && (
        <span className={cn('text-muted-foreground tabular-nums', textSizeClasses[size])}>
          ({totalReviews.toLocaleString()})
        </span>
      )}
    </div>
  )
}
