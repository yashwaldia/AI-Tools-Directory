import { Prisma } from '@prisma/client'

// ============================================================================
// PRISMA-BASED TYPES (Enhanced from your existing types)
// ============================================================================


// Tool with category relation (most commonly used)
export type ToolWithCategory = Prisma.ToolGetPayload<{
  include: { category: true }
}>
// ✅ ADD THIS NEW TYPE (Serialized version for Client Components)
export type ToolWithCategorySerialized = Omit<
  ToolWithCategory,
  'currentPriceUsd' | 'overallRating'
> & {
  currentPriceUsd: number | null
  overallRating: number | null
}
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

// ============================================================================
// ENUMS & CONSTANTS
// ============================================================================

// Pricing model type
export type PricingModel = 'free' | 'freemium' | 'paid'

// Tool status
export type ToolStatus = 'active' | 'inactive' | 'archived'

// Review status
export type ReviewStatus = 'pending' | 'approved' | 'rejected'

// Sort options
export type SortOption = 'rating' | 'reviews' | 'price' | 'recent' | 'name'

// ============================================================================
// FILTER & SEARCH TYPES
// ============================================================================

// Filter options for tool listing page
export interface ToolFilters {
  category?: string
  pricing?: PricingModel
  minRating?: number
  search?: string
  status?: ToolStatus
  sortBy?: SortOption
  limit?: number
  offset?: number
}

// Search params type (for URL query strings)
export interface SearchParams {
  [key: string]: string | string[] | undefined
}

// ============================================================================
// COMPONENT PROP TYPES
// ============================================================================

// ToolCard component props
export interface ToolCardProps {
  tool: ToolWithCategory
  variant?: 'horizontal' | 'vertical'
  showCategory?: boolean
  className?: string
}

// CategoryChip component props
export interface CategoryChipProps {
  category: {
    id: number
    name: string
    slug: string
    icon?: string | null
  }
  active?: boolean
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

// RatingStars component props
export interface RatingStarsProps {
  rating: number
  totalReviews?: number
  size?: 'sm' | 'md' | 'lg'
  showNumber?: boolean
  className?: string
}

// SearchBar component props
export interface SearchBarProps {
  placeholder?: string
  defaultValue?: string
  className?: string
  onSearch?: (query: string) => void
}

// ============================================================================
// NAVIGATION TYPES (NEW - For Header/Footer)
// ============================================================================

export interface NavItem {
  label: string
  href: string
  icon?: React.ComponentType<{ className?: string }>
  badge?: string | number
  external?: boolean
}

export interface NavSection {
  title: string
  items: NavItem[]
}

// ============================================================================
// FORM TYPES (NEW - For Submit Tool, Contact, etc.)
// ============================================================================

export interface SubmitToolFormData {
  toolName: string
  websiteUrl: string
  descriptionShort: string
  descriptionLong?: string
  categoryId: number
  pricingModel: PricingModel
  currentPriceUsd?: number
  features?: string[]
  submitterName?: string
  submitterEmail?: string
}

export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

// ============================================================================
// COMPARISON TYPES (NEW - For Compare Page)
// ============================================================================

export interface ComparisonData {
  tool1: ToolWithCategory
  tool2: ToolWithCategory
  differences: {
    pricing: boolean
    features: boolean
    rating: boolean
  }
}

export interface ComparisonTableRow {
  label: string
  tool1Value: string | number | boolean
  tool2Value: string | number | boolean
  highlight?: boolean
}

// ============================================================================
// API RESPONSE TYPES (NEW - For type-safe API calls)
// ============================================================================

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    total: number
    page: number
    pageSize: number
    totalPages: number
  }
}

// ============================================================================
// TOOL LOGO CONFIG (NEW - For dynamic logo loading)
// ============================================================================

export interface ToolLogoConfig {
  toolName: string
  logoUrl: string
  fallbackIcon?: string
  bgColor?: string // For logo background
}

// ============================================================================
// METADATA TYPES (NEW - For SEO)
// ============================================================================

export interface PageMetadata {
  title: string
  description: string
  keywords?: string[]
  ogImage?: string
  canonical?: string
}

export interface ToolMetadata extends PageMetadata {
  tool: ToolWithCategory
  jsonLd?: Record<string, any>
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

// Make all properties of T optional recursively
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

// Extract keys of T that are of type V
export type KeysOfType<T, V> = {
  [K in keyof T]: T[K] extends V ? K : never
}[keyof T]

// Make specific properties required
export type RequireKeys<T, K extends keyof T> = T & Required<Pick<T, K>>

// ============================================================================
// EXPORT ALL PRISMA TYPES (For direct access if needed)
// ============================================================================

export type Tool = Prisma.ToolGetPayload<{}>
export type Category = Prisma.CategoryGetPayload<{}>
export type Review = Prisma.ReviewGetPayload<{}>
export type Comparison = Prisma.ComparisonGetPayload<{}>
