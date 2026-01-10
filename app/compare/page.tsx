// app/compare/page.tsx
import { prisma } from '@/lib/db'
import Link from 'next/link'
import { GitCompare, Search, TrendingUp, Sparkles } from 'lucide-react'
import type { Metadata } from 'next'
import { CompareSelector } from '@/components/compare/CompareSelector'

// ============================================================================
// SEO METADATA
// ============================================================================
export const metadata: Metadata = {
  title: 'Compare AI Tools - Side-by-Side Comparison',
  description: 'Compare AI tools side-by-side. Compare features, pricing, ratings, and reviews to find the best AI tool for your needs.',
  openGraph: {
    title: 'Compare AI Tools - Side-by-Side Comparison',
    description: 'Compare features, pricing, and ratings of top AI tools',
  },
}

// ============================================================================
// MAIN COMPARE PAGE (SERVER COMPONENT)
// ============================================================================
export default async function ComparePage() {
  // Fetch top tools for selection (top 20 by rating)
  const topToolsRaw = await prisma.tool.findMany({
    where: {
      status: 'active',
      overallRating: {
        gte: 4.0
      }
    },
    select: {
      id: true,
      toolName: true,
      slug: true,
      logoUrl: true,
      overallRating: true,
      totalReviews: true,
      pricingModel: true,
      currentPriceUsd: true,
      category: {
        select: {
          name: true,
          slug: true,
        }
      }
    },
    orderBy: {
      overallRating: 'desc'
    },
    take: 20
  })

  // Convert Decimal to number
  const topTools = topToolsRaw.map(tool => ({
    ...tool,
    currentPriceUsd: tool.currentPriceUsd ? Number(tool.currentPriceUsd) : null,
    overallRating: tool.overallRating ? Number(tool.overallRating) : null,
  }))

  // Fetch popular comparisons (most viewed)
  const popularComparisonsRaw = await prisma.comparison.findMany({
    where: {
      viewsCount: {
        gte: 1
      }
    },
    include: {
      tool1: {
        select: {
          toolName: true,
          slug: true,
          logoUrl: true,
        }
      },
      tool2: {
        select: {
          toolName: true,
          slug: true,
          logoUrl: true,
        }
      }
    },
    orderBy: {
      viewsCount: 'desc'
    },
    take: 6
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section */}
      <section className="border-b bg-background py-16">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <GitCompare className="h-4 w-4" />
            Compare AI Tools
          </div>
          
          <h1 className="mb-4 text-5xl font-bold tracking-tight">
            Compare AI Tools Side-by-Side
          </h1>
          
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
            Select two AI tools to compare features, pricing, ratings, and user reviews. 
            Click to select, click again to deselect.
          </p>
        </div>
      </section>

      {/* Tool Selection Section - CLIENT COMPONENT */}
      <CompareSelector tools={topTools} />

      {/* Popular Comparisons Section */}
      {popularComparisonsRaw.length > 0 && (
        <section className="border-t bg-muted/30 py-12">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="mb-8 flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold">Popular Comparisons</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {popularComparisonsRaw.map((comparison) => (
                <Link
                  key={comparison.id}
                  href={`/compare/${comparison.slug}`}
                  className="group rounded-lg border bg-card p-6 transition-all hover:border-primary hover:shadow-lg"
                >
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {comparison.tool1.logoUrl && (
                        <div className="h-8 w-8 flex-shrink-0 rounded bg-muted p-1">
                          <img 
                            src={comparison.tool1.logoUrl} 
                            alt={comparison.tool1.toolName}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      )}
                      <span className="truncate text-sm font-semibold">
                        {comparison.tool1.toolName}
                      </span>
                    </div>
                    
                    <span className="text-xs font-medium text-muted-foreground">VS</span>
                    
                    <div className="flex items-center gap-2">
                      {comparison.tool2.logoUrl && (
                        <div className="h-8 w-8 flex-shrink-0 rounded bg-muted p-1">
                          <img 
                            src={comparison.tool2.logoUrl} 
                            alt={comparison.tool2.toolName}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      )}
                      <span className="truncate text-sm font-semibold">
                        {comparison.tool2.toolName}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      {comparison.viewsCount.toLocaleString()} views
                    </span>
                    <span className="text-primary group-hover:underline">
                      View →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Benefits Section */}
      <section className="py-12">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <GitCompare className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Side-by-Side View</h3>
              <p className="text-muted-foreground">
                Compare features, pricing, and ratings in a clear, organized layout
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Real-Time Data</h3>
              <p className="text-muted-foreground">
                Up-to-date pricing, features, and user ratings for accurate comparisons
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">User Reviews</h3>
              <p className="text-muted-foreground">
                Read real user experiences and ratings to make informed decisions
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
