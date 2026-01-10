import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { prisma } from '@/lib/db'
// import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { RatingStars } from '@/components/tools/RatingStars'
import { ExternalLink, ArrowLeft } from 'lucide-react'
import { formatPrice, formatRelativeTime } from '@/lib/utils'


interface ToolDetailPageProps {
  params: { slug: string }
}


// Generate metadata for SEO
export async function generateMetadata({ params }: ToolDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  
  const tool = await prisma.tool.findUnique({
    where: { slug },
    select: {
      toolName: true,
      descriptionShort: true,
      metaDescription: true,
      category: { select: { name: true } }
    }
  })


  if (!tool) {
    return {
      title: 'Tool Not Found',
      description: 'The requested AI tool could not be found.'
    }
  }


  return {
    title: `${tool.toolName} - AI Tool Review & Pricing | AI Tools Directory`,
    description: tool.metaDescription || tool.descriptionShort,
    keywords: [tool.toolName, 'AI tool', tool.category?.name || '', 'review', 'pricing', 'comparison'],
    openGraph: {
      title: `${tool.toolName} - AI Tool Review & Pricing`,
      description: tool.descriptionShort,
      type: 'website',
      siteName: 'AI Tools Directory',
    },
    twitter: {
      card: 'summary_large_image',
      title: tool.toolName,
      description: tool.descriptionShort,
    }
  }
}


export default async function ToolDetailPage({ params }: ToolDetailPageProps) {
  const { slug } = await params


  // Fetch tool with category and reviews
  const toolRaw = await prisma.tool.findUnique({
    where: { slug },
    include: {
      category: true,
      reviews: {
        where: { status: 'approved' },
        orderBy: { createdAt: 'desc' },
        take: 5
      }
    }
  })


  if (!toolRaw) {
    notFound()
  }

  // Convert Decimal fields to numbers
  const tool = {
    ...toolRaw,
    currentPriceUsd: toolRaw.currentPriceUsd ? Number(toolRaw.currentPriceUsd) : null,
    overallRating: toolRaw.overallRating ? Number(toolRaw.overallRating) : null,
    reviews: toolRaw.reviews.map(review => ({
      ...review,
      rating: Number(review.rating)
    }))
  }


  // Prepare structured data for SEO
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.toolName,
    description: tool.descriptionShort,
    applicationCategory: 'AI Tools',
    url: tool.websiteUrl,
    offers: {
      '@type': 'Offer',
      price: tool.currentPriceUsd || 0,
      priceCurrency: tool.priceCurrency || 'USD',
      availability: 'https://schema.org/InStock',
    },
    ...(tool.overallRating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: tool.overallRating,
        reviewCount: tool.totalReviews || 0,
        bestRating: 5,
        worstRating: 1,
      }
    })
  }


  return (
    <>
      {/* <Header /> */}
      
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />


      <main className="min-h-screen py-12">
        <div className="container mx-auto max-w-7xl px-4">
          {/* Back Button */}
          <Button asChild variant="ghost" className="mb-6">
            <Link href="/tools">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Tools
            </Link>
          </Button>


          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Tool Header */}
              <div className="mb-8">
                <div className="mb-4 flex items-start gap-4">
                  {/* Tool Logo */}
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-2xl font-bold text-primary">
                    {tool.toolName.charAt(0).toUpperCase()}
                  </div>
                  
                  <div className="flex-1">
                    <h1 className="mb-2 text-4xl font-bold tracking-tight">
                      {tool.toolName}
                    </h1>
                    <p className="text-lg text-muted-foreground">
                      {tool.descriptionShort}
                    </p>
                  </div>
                </div>


                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-4">
                  {tool.overallRating && (
                    <RatingStars
                      rating={tool.overallRating}
                      totalReviews={tool.totalReviews || 0}
                    />
                  )}
                  {tool.category && (
                    <Badge variant="secondary">{tool.category.name}</Badge>
                  )}
                  <Badge variant="outline" className="capitalize">
                    {tool.pricingModel}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    Updated {formatRelativeTime(tool.updatedAt)}
                  </span>
                </div>
              </div>


              {/* Description */}
              {tool.descriptionLong && (
                <Card className="mb-8">
                  <CardContent className="prose prose-sm max-w-none p-6 dark:prose-invert">
                    <h2 className="text-2xl font-bold">Overview</h2>
                    <p className="whitespace-pre-wrap">{tool.descriptionLong}</p>
                  </CardContent>
                </Card>
              )}


              {/* Features */}
              {tool.features && Array.isArray(tool.features) && tool.features.length > 0 && (
                <Card className="mb-8">
                  <CardContent className="p-6">
                    <h2 className="mb-4 text-2xl font-bold">Key Features</h2>
                    <ul className="space-y-2">
                      {(tool.features as string[]).map((feature: string, index: number) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}


              {/* Reviews */}
              {tool.reviews.length > 0 && (
                <Card>
                  <CardContent className="p-6">
                    <h2 className="mb-4 text-2xl font-bold">User Reviews</h2>
                    <div className="space-y-4">
                      {tool.reviews.map((review) => (
                        <div key={review.id} className="border-b pb-4 last:border-0 last:pb-0">
                          <div className="mb-2 flex items-center gap-2">
                            <RatingStars
                              rating={review.rating}
                              showNumber={false}
                              size="sm"
                            />
                            <span className="text-sm text-muted-foreground">
                              {formatRelativeTime(review.createdAt)}
                            </span>
                          </div>
                          <p className="text-sm">{review.reviewText}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>


            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  {/* Pricing */}
                  <div className="mb-6">
                    <h3 className="mb-2 text-sm font-medium text-muted-foreground">
                      Pricing
                    </h3>
                    {tool.currentPriceUsd && tool.currentPriceUsd > 0 ? (
                      <div className="text-3xl font-bold">
                        {formatPrice(tool.currentPriceUsd)}
                        <span className="text-base font-normal text-muted-foreground">
                          /month
                        </span>
                      </div>
                    ) : (
                      <div className="text-3xl font-bold">Free</div>
                    )}
                  </div>


                  {/* CTA Buttons */}
                  <div className="space-y-3">
                    <Button asChild className="w-full" size="lg">
                      <a
                        href={tool.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit Website
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                    <Button asChild variant="outline" className="w-full">
                      <Link href={`/compare?tool1=${tool.slug}`}>
                        Compare with Others
                      </Link>
                    </Button>
                  </div>


                  {/* Additional Info */}
                  <div className="mt-6 space-y-4 border-t pt-6 text-sm">
                    <div>
                      <span className="text-muted-foreground">Category:</span>
                      <span className="ml-2 font-medium">
                        {tool.category?.name || 'N/A'}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Model:</span>
                      <span className="ml-2 font-medium capitalize">
                        {tool.pricingModel}
                      </span>
                    </div>
                    {tool.totalReviews && tool.totalReviews > 0 && (
                      <div>
                        <span className="text-muted-foreground">Reviews:</span>
                        <span className="ml-2 font-medium">
                          {tool.totalReviews}
                        </span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
