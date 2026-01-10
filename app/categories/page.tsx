// app/categories/page.tsx
import { prisma } from '@/lib/db'
import Link from 'next/link'
import { Sparkles, ArrowRight, Layers } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Tool Categories - Browse by Category',
  description: 'Explore AI tools organized by category. Find the perfect AI tool for your needs across writing, design, development, and more.',
  openGraph: {
    title: 'AI Tool Categories - Browse by Category',
    description: 'Browse AI tools by category',
  },
}

export default async function CategoriesPage() {
  // Fetch all categories with tool counts
  const categories = await prisma.category.findMany({
    include: {
      _count: {
        select: {
          tools: {
            where: {
              status: 'active'
            }
          }
        }
      }
    },
    orderBy: {
      name: 'asc'
    }
  })

  // Filter out categories with no tools
  const activeCategories = categories.filter(cat => cat._count.tools > 0)

  // Get total tools count
  const totalTools = await prisma.tool.count({
    where: {
      status: 'active'
    }
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section */}
      <section className="border-b bg-background py-16">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Layers className="h-4 w-4" />
            Categories
          </div>
          
          <h1 className="mb-4 text-5xl font-bold tracking-tight">
            Browse AI Tools by Category
          </h1>
          
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
            Explore {totalTools.toLocaleString()} AI tools organized into {activeCategories.length} categories. 
            Find the perfect tool for your specific needs.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-12">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="mb-8">
            <h2 className="mb-2 text-2xl font-bold">All Categories</h2>
            <p className="text-muted-foreground">
              Click any category to see all tools in that category
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {activeCategories.map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="group relative overflow-hidden rounded-lg border bg-card p-6 transition-all hover:border-primary hover:shadow-lg"
              >
                {/* Category Icon/Emoji */}
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 text-2xl">
                  {getCategoryIcon(category.name)}
                </div>

                {/* Category Name */}
                <h3 className="mb-2 text-xl font-bold group-hover:text-primary">
                  {category.name}
                </h3>

                {/* Description */}
                {category.description && (
                  <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">
                    {category.description}
                  </p>
                )}

                {/* Tool Count */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">
                    {category._count.tools} {category._count.tools === 1 ? 'tool' : 'tools'}
                  </span>
                  <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </div>

                {/* Hover Effect Gradient */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="border-t bg-muted/30 py-12">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="mb-8 flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold">Most Popular Categories</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {activeCategories
              .sort((a, b) => b._count.tools - a._count.tools)
              .slice(0, 4)
              .map((category) => (
                <Link
                  key={category.id}
                  href={`/categories/${category.slug}`}
                  className="group rounded-lg border bg-card p-4 text-center transition-all hover:border-primary hover:shadow-md"
                >
                  <div className="mb-2 text-3xl">
                    {getCategoryIcon(category.name)}
                  </div>
                  <h3 className="mb-1 font-semibold group-hover:text-primary">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {category._count.tools} tools
                  </p>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="rounded-lg border bg-card p-8 text-center">
            <h3 className="mb-2 text-2xl font-semibold">
              Can't find what you're looking for?
            </h3>
            <p className="mb-6 text-muted-foreground">
              Browse all tools or use our search to find exactly what you need
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/tools"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                View All Tools
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/compare"
                className="inline-flex items-center gap-2 rounded-lg border bg-background px-6 py-3 font-medium transition-colors hover:bg-muted"
              >
                Compare Tools
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Helper function to get category icon/emoji
function getCategoryIcon(categoryName: string): string {
  const iconMap: Record<string, string> = {
    'Writing': '✍️',
    'Design': '🎨',
    'Development': '💻',
    'Marketing': '📊',
    'Productivity': '⚡',
    'Video': '🎥',
    'Audio': '🎵',
    'Image Generation': '🖼️',
    'Chatbot': '💬',
    'Data Analysis': '📈',
    'SEO': '🔍',
    'Social Media': '📱',
    'Email': '📧',
    'Customer Support': '🎧',
    'Sales': '💼',
    'HR': '👥',
    'Finance': '💰',
    'Education': '📚',
    'Healthcare': '🏥',
    'Legal': '⚖️',
  }
  
  return iconMap[categoryName] || '🤖'
}
