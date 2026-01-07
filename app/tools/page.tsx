import { prisma } from '@/lib/db'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ToolGrid } from '@/components/tools/ToolGrid'
import { SearchBar } from '@/components/tools/SearchBar'

interface ToolsPageProps {
  searchParams: { search?: string; category?: string }
}

export default async function ToolsPage({ searchParams }: ToolsPageProps) {
  const { search, category } = searchParams

  // Build where clause based on filters
  const whereClause: any = {}

  if (search) {
    whereClause.OR = [
      { toolName: { contains: search, mode: 'insensitive' } },
      { descriptionShort: { contains: search, mode: 'insensitive' } }
    ]
  }

  if (category) {
    whereClause.category = {
      slug: category
    }
  }

  // Fetch tools with filters
  const tools = await prisma.tool.findMany({
    where: whereClause,
    include: {
      category: true
    },
    orderBy: {
      overallRating: 'desc'
    },
    take: 50
  })

  // Fetch categories for filter
  const categories = await prisma.category.findMany({
    orderBy: {
      name: 'asc'
    }
  })

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Page Header */}
        <section className="border-b bg-muted/50 py-12">
          <div className="container mx-auto max-w-7xl px-4">
            <h1 className="mb-4 text-4xl font-bold tracking-tight">
              Browse AI Tools
            </h1>
            <p className="mb-8 text-lg text-muted-foreground">
              Discover and compare {tools.length}+ AI tools
            </p>
            
            {/* Search Bar */}
            <SearchBar className="max-w-2xl" />
          </div>
        </section>

        {/* Category Filters */}
        <section className="border-b py-6">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="flex flex-wrap gap-2">
              <a
                href="/tools"
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  !category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-background hover:bg-muted'
                }`}
              >
                All
              </a>
              {categories.map((cat) => (
                <a
                  key={cat.id}
                  href={`/tools?category=${cat.slug}`}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    category === cat.slug
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-background hover:bg-muted'
                  }`}
                >
                  {cat.name}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Tools Grid */}
        <section className="py-12">
          <div className="container mx-auto max-w-7xl px-4">
            <ToolGrid
              tools={tools}
              emptyMessage="No tools found. Try adjusting your filters."
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
