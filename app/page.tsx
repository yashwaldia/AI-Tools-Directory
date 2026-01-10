import { prisma } from '@/lib/db'
import { Hero } from '@/components/sections/Hero'
import { FeaturedTools } from '@/components/sections/FeaturedTools'
import { CategoriesGrid } from '@/components/sections/CategoriesGrid'


export default async function HomePage() {
  // Fetch featured tools (top 8 by rating)
  const featuredToolsRaw = await prisma.tool.findMany({
    where: {
      status: 'active',
      overallRating: {
        gte: 4.0
      }
    },
    include: {
      category: true
    },
    orderBy: {
      overallRating: 'desc'
    },
    take: 8
  })


  // Convert Decimal fields to numbers (required for Client Components)
  const featuredTools = featuredToolsRaw.map(tool => ({
    ...tool,
    currentPriceUsd: tool.currentPriceUsd ? Number(tool.currentPriceUsd) : null,
    overallRating: tool.overallRating ? Number(tool.overallRating) : null,
  }))


  // Fetch categories with tool count
  const categories = await prisma.category.findMany({
    include: {
      _count: {
        select: { 
          tools: {
            where: { status: 'active' }
          } 
        }
      }
    },
    orderBy: {
      name: 'asc'
    }
  })


  return (
    <>
      <Hero />
      <FeaturedTools tools={featuredTools} />
      <CategoriesGrid categories={categories} showViewAll={true} maxItems={8} />
    </>
  )
}
