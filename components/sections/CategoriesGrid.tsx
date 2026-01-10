import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowRight, 
  MessageSquare, 
  PenTool, 
  Image as ImageIcon, 
  Video, 
  Code, 
  Music,
  Sparkles,
  Brain,
  Zap
} from 'lucide-react'

interface Category {
  id: number
  name: string
  slug: string
  description: string
  icon: string | null
  _count?: {
    tools: number
  }
}

interface CategoriesGridProps {
  categories: Category[]
  showViewAll?: boolean
  maxItems?: number
}

// Icon mapping for categories
const categoryIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'ai-chat-assistants': MessageSquare,
  'ai-writing-tools': PenTool,
  'ai-image-generation': ImageIcon,
  'ai-video-tools': Video,
  'ai-code-assistants': Code,
  'ai-audio-music': Music,
  'ai-productivity': Zap,
  'ai-research': Brain,
}

// Get icon component based on slug
function getCategoryIcon(category: Category) {
  const IconComponent = categoryIconMap[category.slug]
  if (IconComponent) {
    return <IconComponent className="w-10 h-10" />
  }
  return null
}

export function CategoriesGrid({ 
  categories, 
  showViewAll = true,
  maxItems 
}: CategoriesGridProps) {
  const displayedCategories = maxItems ? categories.slice(0, maxItems) : categories

  return (
    <section className="border-t bg-muted/50 py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Browse by Category
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Explore AI tools organized by use case
          </p>
        </div>

        {/* Categories Grid - COMPLETELY NEW DESIGN */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {displayedCategories.map((category) => (
            <Link 
              key={category.id} 
              href={`/categories/${category.slug}`}
              className="group"
            >
              <Card className="relative overflow-hidden p-6 h-full transition-all duration-300 hover:shadow-xl hover:border-primary/50 hover:-translate-y-1">
                {/* Large Icon at Top */}
                <div className="mb-6 w-16 h-16 rounded-2xl bg-linear-to-br from-primary/20 to-primary/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                  {getCategoryIcon(category)}
                </div>
                
                {/* Category Info */}
                <div className="space-y-3">
                  {/* Name and Count */}
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    {category._count?.tools !== undefined && (
                      <Badge variant="secondary" className="text-xs font-semibold px-2.5 py-0.5">
                        {category._count.tools}
                      </Badge>
                    )}
                  </div>
                  
                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed min-h-10">
                    {category.description}
                  </p>
                  
                  {/* Explore Link */}
                  <div className="flex items-center gap-2 text-sm font-semibold text-primary pt-2 group-hover:gap-3 transition-all">
                    <span>Explore</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        {showViewAll && maxItems && categories.length > maxItems && (
          <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/categories">
                <Sparkles className="mr-2 h-5 w-5" />
                View All {categories.length} Categories
              </Link>
            </Button>
          </div>
        )}

        {/* Empty State */}
        {categories.length === 0 && (
          <div className="rounded-lg border border-dashed p-12 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <Sparkles className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">No categories found</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Categories will appear here once they're added to the database.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}