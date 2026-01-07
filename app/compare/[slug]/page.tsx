import { notFound } from 'next/navigation'
import Link from 'next/link'
import { prisma } from '@/lib/db'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { RatingStars } from '@/components/tools/RatingStars'
import { ArrowLeft, ExternalLink, Check, X } from 'lucide-react'
import { formatPrice } from '@/lib/utils'

interface ComparePageProps {
  params: { slug: string }
}

export default async function ComparePage({ params }: ComparePageProps) {
  // Next.js 15+ requires awaiting params
  const { slug } = await params
  
  // Parse slug (format: tool1-vs-tool2)
  const slugs = slug.split('-vs-')
  
  if (slugs.length !== 2) {
    notFound()
  }

  // Fetch both tools
  const [tool1, tool2] = await Promise.all([
    prisma.tool.findUnique({
      where: { slug: slugs[0] },
      include: { category: true }
    }),
    prisma.tool.findUnique({
      where: { slug: slugs[1] },
      include: { category: true }
    })
  ])

  if (!tool1 || !tool2) {
    notFound()
  }

  return (
    <>
      <Header />
      <main className="min-h-screen py-12">
        <div className="container mx-auto max-w-7xl px-4">
          {/* Back Button */}
          <Button asChild variant="ghost" className="mb-6">
            <Link href="/tools">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Tools
            </Link>
          </Button>

          {/* Page Header */}
          <div className="mb-8 text-center">
            <h1 className="mb-4 text-4xl font-bold tracking-tight">
              {tool1.toolName} vs {tool2.toolName}
            </h1>
            <p className="text-lg text-muted-foreground">
              Compare features, pricing, and ratings
            </p>
          </div>

          {/* Comparison Grid */}
          <div className="grid gap-8 md:grid-cols-2">
            {/* Tool 1 */}
            <Card>
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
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

                {/* Pricing */}
                <div>
                  <h3 className="mb-2 font-semibold">Pricing</h3>
                  <div className="flex items-baseline gap-2">
                    {tool1.currentPriceUsd && Number(tool1.currentPriceUsd) > 0 ? (
                      <>
                        <span className="text-2xl font-bold">
                          {formatPrice(Number(tool1.currentPriceUsd))}
                        </span>
                        <span className="text-muted-foreground">/month</span>
                      </>
                    ) : (
                      <span className="text-2xl font-bold">Free</span>
                    )}
                  </div>
                  <Badge variant="outline" className="mt-2 capitalize">
                    {tool1.pricingModel}
                  </Badge>
                </div>

                {/* Rating */}
                {tool1.overallRating && (
                  <div>
                    <h3 className="mb-2 font-semibold">Rating</h3>
                    <RatingStars
                      rating={Number(tool1.overallRating)}
                      totalReviews={tool1.totalReviews || 0}
                    />
                  </div>
                )}

                {/* Features */}
                {tool1.features && Array.isArray(tool1.features) && (
                  <div>
                    <h3 className="mb-2 font-semibold">Key Features</h3>
                    <ul className="space-y-2">
                      {(tool1.features as string[]).slice(0, 5).map((feature: string, index: number) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* CTA */}
                <Button asChild className="w-full">
                  <a
                    href={tool1.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit {tool1.toolName}
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Tool 2 */}
            <Card>
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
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

                {/* Pricing */}
                <div>
                  <h3 className="mb-2 font-semibold">Pricing</h3>
                  <div className="flex items-baseline gap-2">
                    {tool2.currentPriceUsd && Number(tool2.currentPriceUsd) > 0 ? (
                      <>
                        <span className="text-2xl font-bold">
                          {formatPrice(Number(tool2.currentPriceUsd))}
                        </span>
                        <span className="text-muted-foreground">/month</span>
                      </>
                    ) : (
                      <span className="text-2xl font-bold">Free</span>
                    )}
                  </div>
                  <Badge variant="outline" className="mt-2 capitalize">
                    {tool2.pricingModel}
                  </Badge>
                </div>

                {/* Rating */}
                {tool2.overallRating && (
                  <div>
                    <h3 className="mb-2 font-semibold">Rating</h3>
                    <RatingStars
                      rating={Number(tool2.overallRating)}
                      totalReviews={tool2.totalReviews || 0}
                    />
                  </div>
                )}

                {/* Features */}
                {tool2.features && Array.isArray(tool2.features) && (
                  <div>
                    <h3 className="mb-2 font-semibold">Key Features</h3>
                    <ul className="space-y-2">
                      {(tool2.features as string[]).slice(0, 5).map((feature: string, index: number) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* CTA */}
                <Button asChild className="w-full">
                  <a
                    href={tool2.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit {tool2.toolName}
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
