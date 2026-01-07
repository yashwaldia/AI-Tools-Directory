import { Prisma } from '@prisma/client'

// Tool with category relation (most commonly used)
export type ToolWithCategory = Prisma.ToolGetPayload<{
  include: { category: true }
}>

// Tool with reviews
export type ToolWithReviews = Prisma.ToolGetPayload<{
  include: {
    category: true
    reviews: {
      where: { status: 'approved' }
      take: 5
      orderBy: { createdAt: 'desc' }
    }
  }
}>

// Category with tool count
export type CategoryWithCount = Prisma.CategoryGetPayload<{
  include: {
    _count: {
      select: { tools: true }
    }
  }
}>

// Pricing model type
export type PricingModel = 'free' | 'freemium' | 'paid'

// Filter options for tool listing page
export interface ToolFilters {
  category?: string
  pricing?: PricingModel
  minRating?: number
  search?: string
}

// Sort options
export type SortOption = 'rating' | 'reviews' | 'price' | 'recent'

// Component prop types
export interface ToolCardProps {
  tool: ToolWithCategory
  variant?: 'horizontal' | 'vertical'
}

export interface CategoryChipProps {
  category: {
    id: number
    name: string
    slug: string
    icon?: string | null
  }
  active?: boolean
}
