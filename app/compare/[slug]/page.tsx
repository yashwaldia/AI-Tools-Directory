// app/compare/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { prisma } from '@/lib/db'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { RatingStars } from '@/components/tools/RatingStars'
import { ArrowLeft, ExternalLink, Check, X, GitCompare } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import type { Metadata } from 'next'

interface ComparePageProps {
  params: { slug: string }
}

// ============================================================================
// GENERATE SEO METADATA (Dynamic per comparison)
// ============================================================================
export async function generateMetadata({ params }: ComparePageProps): Promise<Metadata> {
  const { slug } = await params
  const slugs = slug.split('-vs-')
  
  if (slugs.length !== 2) {
    return {
      title: 'Comparison Not Found',
    }
  }

  const [tool1, tool2] = await Promise.all([
    prisma.tool.findUnique({
      where: { slug: slugs[0] },
      select: { toolName: true, descriptionShort: true }
    }),
    prisma.tool.findUnique({
      where: { slug: slugs[1] },
      select: { toolName: true, descriptionShort: true }
    })
  ])

  if (!tool1 || !tool2) {
    return {
      title: 'Comparison Not Found',
    }
  }

  const title = `${tool1.toolName} vs ${tool2.toolName} - AI Tools Comparison`
  const description = `Compare ${tool1.toolName} and ${tool2.toolName}. See features, pricing, ratings, and user reviews side-by-side to find the best AI tool for your needs.`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}

// ============================================================================
// MAIN COMPARISON PAGE
// ============================================================================
export default async function ComparePage({ params }: ComparePageProps) {
  const { slug } = await params
  
  // Parse slug (format: tool1-vs-tool2)
  const slugs = slug.split('-vs-')
  
  if (slugs.length !== 2) {
    notFound()
  }

  // Fetch both tools
  const [tool1Raw, tool2Raw] = await Promise.all([
    prisma.tool.findUnique({
      where: { slug: slugs[0] },
      include: { 
        category: true,
        reviews: {
          where: { status: 'approved' },
          take: 3,
          orderBy: { createdAt: 'desc' }
        }
      }
    }),
    prisma.tool.findUnique({
      where: { slug: slugs[1] },
      include: { 
        category: true,
        reviews: {
          where: { status: 'approved' },
          take: 3,
          orderBy: { createdAt: 'desc' }
        }
      }
    })
  ])

  if (!tool1Raw || !tool2Raw) {
    notFound()
  }

  // Convert Decimal to number
  const tool1 = {
    ...tool1Raw,
    currentPriceUsd: tool1Raw.currentPriceUsd ? Number(tool1Raw.currentPriceUsd) : null,
    overallRating: tool1Raw.overallRating ? Number(tool1Raw.overallRating) : null,
  }

  const tool2 = {
    ...tool2Raw,
    currentPriceUsd: tool2Raw.currentPriceUsd ? Number(tool2Raw.currentPriceUsd) : null,
    overallRating: tool2Raw.overallRating ? Number(tool2Raw.overallRating) : null,
  }

  // ✅ Track comparison view (for analytics & popular comparisons)
  try {
    const existingComparison = await prisma.comparison.findFirst({
      where: {
        OR: [
          { tool1Id: tool1.id, tool2Id: tool2.id },
          { tool1Id: tool2.id, tool2Id: tool1.id }
        ]
      }
    })

    if (existingComparison) {
      await prisma.comparison.update({
        where: { id: existingComparison.id },
        data: { viewsCount: { increment: 1 } }
      })
    } else {
      await prisma.comparison.create({
        data: {
          tool1Id: tool1.id,
          tool2Id: tool2.id,
          slug: slug,
          h1Title: `${tool1.toolName} vs ${tool2.toolName}`,
          metaDescription: `Compare ${tool1.toolName} and ${tool2.toolName} features, pricing, and ratings.`,
          viewsCount: 1
        }
      })
    }
  } catch (error) {
    console.error('Failed to track comparison view:', error)
  }

  // ✅ NO <Header /> or <Footer /> - they're in layout.tsx!
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto max-w-7xl px-4 py-8">
        {/* Back Button */}
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/compare">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Compare
          </Link>
        </Button>

        {/* Page Header */}
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <GitCompare className="h-4 w-4" />
            AI Tools Comparison
          </div>
          
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
            {tool1.toolName} vs {tool2.toolName}
          </h1>
          
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Compare features, pricing, ratings, and user reviews to make an informed decision
          </p>
        </div>

        {/* Quick Stats Bar */}
        <div className="mb-8 grid gap-4 rounded-lg border bg-card p-6 md:grid-cols-2">
          <div className="text-center">
            <div className="mb-2 text-3xl font-bold text-primary">
              {tool1.toolName}
            </div>
            <div className="flex items-center justify-center gap-4 text-sm">
              {tool1.overallRating && (
                <span className="flex items-center gap-1">
                  ⭐ {tool1.overallRating.toFixed(1)}
                </span>
              )}
              <span className="capitalize text-muted-foreground">
                {tool1.pricingModel}
              </span>
              {tool1.currentPriceUsd && tool1.currentPriceUsd > 0 && (
                <span className="font-semibold">
                  ${tool1.currentPriceUsd}/mo
                </span>
              )}
            </div>
          </div>

          <div className="text-center">
            <div className="mb-2 text-3xl font-bold text-secondary">
              {tool2.toolName}
            </div>
            <div className="flex items-center justify-center gap-4 text-sm">
              {tool2.overallRating && (
                <span className="flex items-center gap-1">
                  ⭐ {tool2.overallRating.toFixed(1)}
                </span>
              )}
              <span className="capitalize text-muted-foreground">
                {tool2.pricingModel}
              </span>
              {tool2.currentPriceUsd && tool2.currentPriceUsd > 0 && (
                <span className="font-semibold">
                  ${tool2.currentPriceUsd}/mo
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mb-8 overflow-hidden rounded-lg border bg-card">
          <table className="w-full">
            <thead className="border-b bg-muted/50">
              <tr>
                <th className="p-4 text-left font-semibold">Feature</th>
                <th className="p-4 text-center font-semibold text-primary">
                  {tool1.toolName}
                </th>
                <th className="p-4 text-center font-semibold text-secondary">
                  {tool2.toolName}
                </th>
              </tr>
            </thead>
            <tbody>
              {/* Category */}
              <tr className="border-b">
                <td className="p-4 font-medium">Category</td>
                <td className="p-4 text-center">
                  <Badge variant="outline">
                    {tool1.category?.name || 'N/A'}
                  </Badge>
                </td>
                <td className="p-4 text-center">
                  <Badge variant="outline">
                    {tool2.category?.name || 'N/A'}
                  </Badge>
                </td>
              </tr>

              {/* Pricing Model */}
              <tr className="border-b bg-muted/30">
                <td className="p-4 font-medium">Pricing Model</td>
                <td className="p-4 text-center capitalize">
                  {tool1.pricingModel}
                </td>
                <td className="p-4 text-center capitalize">
                  {tool2.pricingModel}
                </td>
              </tr>

              {/* Price */}
              <tr className="border-b">
                <td className="p-4 font-medium">Monthly Price</td>
                <td className="p-4 text-center font-semibold">
                  {tool1.currentPriceUsd && tool1.currentPriceUsd > 0
                    ? formatPrice(tool1.currentPriceUsd)
                    : 'Free'}
                </td>
                <td className="p-4 text-center font-semibold">
                  {tool2.currentPriceUsd && tool2.currentPriceUsd > 0
                    ? formatPrice(tool2.currentPriceUsd)
                    : 'Free'}
                </td>
              </tr>

              {/* Rating */}
              <tr className="border-b bg-muted/30">
                <td className="p-4 font-medium">User Rating</td>
                <td className="p-4">
                  <div className="flex justify-center">
                    {tool1.overallRating ? (
                      <RatingStars
                        rating={tool1.overallRating}
                        totalReviews={tool1.totalReviews || 0}
                      />
                    ) : (
                      <span className="text-muted-foreground">No ratings</span>
                    )}
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex justify-center">
                    {tool2.overallRating ? (
                      <RatingStars
                        rating={tool2.overallRating}
                        totalReviews={tool2.totalReviews || 0}
                      />
                    ) : (
                      <span className="text-muted-foreground">No ratings</span>
                    )}
                  </div>
                </td>
              </tr>

              {/* Total Reviews */}
              <tr className="border-b">
                <td className="p-4 font-medium">Total Reviews</td>
                <td className="p-4 text-center">
                  {tool1.totalReviews?.toLocaleString() || 0}
                </td>
                <td className="p-4 text-center">
                  {tool2.totalReviews?.toLocaleString() || 0}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Side-by-Side Cards */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Tool 1 Card */}
          <Card className="border-primary/20">
            <CardHeader className="border-b bg-primary/5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-xl font-bold text-primary">
                  {tool1.toolName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{tool1.toolName}</h2>
                  {tool1.category && (
                    <Badge variant="secondary" className="mt-1">
                      {tool1.category.name}
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 p-6">
              {/* Description */}
              <div>
                <h3 className="mb-2 font-semibold">Description</h3>
                <p className="text-sm text-muted-foreground">
                  {tool1.descriptionShort}
                </p>
              </div>

              {/* Features */}
              {tool1.features && Array.isArray(tool1.features) && tool1.features.length > 0 && (
                <div>
                  <h3 className="mb-3 font-semibold">Key Features</h3>
                  <ul className="space-y-2">
                    {(tool1.features as string[]).slice(0, 6).map((feature: string, index: number) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Target Audience */}
              {tool1.targetAudience && (
                <div>
                  <h3 className="mb-2 font-semibold">Best For</h3>
                  <p className="text-sm text-muted-foreground">
                    {tool1.targetAudience}
                  </p>
                </div>
              )}

              {/* CTA */}
              <Button asChild className="w-full" size="lg">
                <a
                  href={tool1.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit {tool1.toolName}
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>

              <Button asChild variant="outline" className="w-full">
                <Link href={`/tools/${tool1.slug}`}>
                  View Full Details
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Tool 2 Card */}
          <Card className="border-secondary/20">
            <CardHeader className="border-b bg-secondary/5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10 text-xl font-bold text-secondary">
                  {tool2.toolName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{tool2.toolName}</h2>
                  {tool2.category && (
                    <Badge variant="secondary" className="mt-1">
                      {tool2.category.name}
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 p-6">
              {/* Description */}
              <div>
                <h3 className="mb-2 font-semibold">Description</h3>
                <p className="text-sm text-muted-foreground">
                  {tool2.descriptionShort}
                </p>
              </div>

              {/* Features */}
              {tool2.features && Array.isArray(tool2.features) && tool2.features.length > 0 && (
                <div>
                  <h3 className="mb-3 font-semibold">Key Features</h3>
                  <ul className="space-y-2">
                    {(tool2.features as string[]).slice(0, 6).map((feature: string, index: number) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Target Audience */}
              {tool2.targetAudience && (
                <div>
                  <h3 className="mb-2 font-semibold">Best For</h3>
                  <p className="text-sm text-muted-foreground">
                    {tool2.targetAudience}
                  </p>
                </div>
              )}

              {/* CTA */}
              <Button asChild className="w-full" size="lg">
                <a
                  href={tool2.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit {tool2.toolName}
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>

              <Button asChild variant="outline" className="w-full">
                <Link href={`/tools/${tool2.slug}`}>
                  View Full Details
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Compare More Tools CTA */}
        <div className="mt-12 rounded-lg border bg-muted/30 p-8 text-center">
          <h3 className="mb-2 text-xl font-semibold">
            Want to compare other tools?
          </h3>
          <p className="mb-4 text-muted-foreground">
            Select any two AI tools from our directory
          </p>
          <Button asChild size="lg">
            <Link href="/compare">
              <GitCompare className="mr-2 h-4 w-4" />
              Compare Other Tools
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
