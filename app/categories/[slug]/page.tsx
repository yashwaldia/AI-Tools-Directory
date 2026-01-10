// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { prisma } from '@/lib/db'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ToolGrid } from '@/components/tools/ToolGrid'
import type { Metadata } from 'next'

interface CategoryPageProps {
  params: { slug: string }
}

// Generate metadata
export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  
  const category = await prisma.category.findUnique({
    where: { slug },
    select: { name: true, description: true }
  })

  if (!category) {
    return {
      title: 'Category Not Found',
    }
  }

  return {
    title: `${category.name} AI Tools - Best Tools in ${category.name}`,
    description: category.description || `Explore the best AI tools in ${category.name}. Compare features, pricing, and ratings.`,
    openGraph: {
      title: `${category.name} AI Tools`,
      description: category.description || `Best AI tools in ${category.name}`,
    },
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  
  // Fetch category with tools
  const categoryRaw = await prisma.category.findUnique({
    where: { slug },
    include: {
      tools: {
        where: {
          status: 'active'
        },
        include: {
          category: true
        },
        orderBy: {
          overallRating: 'desc'
        }
      }
    }
  })

  if (!categoryRaw) {
    notFound()
  }

  // Convert Decimal to number for tools
  const category = {
    ...categoryRaw,
    tools: categoryRaw.tools.map(tool => ({
      ...tool,
      currentPriceUsd: tool.currentPriceUsd ? Number(tool.currentPriceUsd) : null,
      overallRating: tool.overallRating ? Number(tool.overallRating) : null,
    }))
  }

  // Get related categories
  const relatedCategories = await prisma.category.findMany({
    where: {
      id: { not: category.id }
    },
    include: {
      _count: {
        select: {
          tools: {
            where: { status: 'active' }
          }
        }
      }
    },
    take: 4,
    orderBy: {
      name: 'asc'
    }
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto max-w-7xl px-4 py-8">
        {/* Back Button */}
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/categories">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Categories
          </Link>
        </Button>

        {/* Category Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            {category.tools.length} Tools
          </div>
          
          <h1 className="mb-4 text-5xl font-bold tracking-tight">
            {category.name} AI Tools
          </h1>
          
          {category.description && (
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              {category.description}
            </p>
          )}
        </div>

        {/* Tools Grid */}
        <section className="mb-12">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">
              All {category.name} Tools
            </h2>
            <span className="text-sm text-muted-foreground">
              Sorted by rating
            </span>
          </div>

          <ToolGrid 
            tools={category.tools}
            emptyMessage={`No tools found in ${category.name} category.`}
          />
        </section>

        {/* Related Categories */}
        {relatedCategories.length > 0 && (
          <section className="border-t pt-12">
            <h2 className="mb-6 text-2xl font-bold">Explore Other Categories</h2>
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {relatedCategories.map((relatedCat) => (
                <Link
                  key={relatedCat.id}
                  href={`/categories/${relatedCat.slug}`}
                  className="group rounded-lg border bg-card p-4 transition-all hover:border-primary hover:shadow-md"
                >
                  <h3 className="mb-2 font-semibold group-hover:text-primary">
                    {relatedCat.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {relatedCat._count.tools} tools available
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
