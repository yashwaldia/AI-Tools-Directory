import { prisma } from '@/lib/db'
import { Hero } from '@/components/sections/Hero'
import { FeaturedTools } from '@/components/sections/FeaturedTools'
import { CategoriesGrid } from '@/components/sections/CategoriesGrid'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default async function HomePage() {
  // Fetch featured tools (top 8 by rating)
  const featuredTools = await prisma.tool.findMany({
    where: {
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

  // Fetch all categories
  const categories = await prisma.category.findMany({
    orderBy: {
      name: 'asc'
    }
  })

  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturedTools tools={featuredTools} />
        <CategoriesGrid categories={categories} />
      </main>
      <Footer />
    </>
  )
}
